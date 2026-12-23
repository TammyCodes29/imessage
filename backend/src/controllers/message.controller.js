import User from '../models/user.model.js';
import Message from '../models/message.model.js'; 
import { uploadChatMedia, hasImageKitConfig } from '../lib/imagekit.js';
import { getReceiverSocketId, io } from '../lib/socket.js';

export async function getUsersForSidebar(req, res){
    try{
        const loggedInUserId = req.user._id;

        const filteredUsers = await User.find({ _id: { $ne: loggedInUserId } }).select("-clerkId")

        res.status(200).json(filteredUsers);
    } catch (error) {
        console.error("Error in getUsersForSidebar:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
}


export async function getConversationsForSidebar(req, res) {
  try {
    const loggedInUserId = req.user._id;

    const conversations = await Message.aggregate([
      // 1. Keep only the messages I sent or received.
      { $match: { $or: [{ senderId: loggedInUserId }, { receiverId: loggedInUserId }] } },
      // 2. Sort newest first so each conversation can retain its latest message.
      { $sort: { createdAt: -1, _id: -1 } },
      // 3. Collapse into one row per chat partner.
      {
        $group: {
          _id: { $cond: [{ $eq: ["$senderId", loggedInUserId] }, "$receiverId", "$senderId"] },
          lastMessage: { $first: "$$ROOT" },
        },
      },
      // 4. Put the most recently active conversation at the top.
      { $sort: { "lastMessage.createdAt": -1 } },
      // 5. Look up each partner's user profile.
      { $lookup: { from: "users", localField: "_id", foreignField: "_id", as: "user" } },
      { $unwind: "$user" },
      // 6. Preserve the existing user fields and add the preview data needed by the sidebar.
      {
        $addFields: {
          "user.lastMessage": {
            text: "$lastMessage.text",
            image: "$lastMessage.image",
            video: "$lastMessage.video",
            createdAt: "$lastMessage.createdAt",
          },
        },
      },
      { $replaceRoot: { newRoot: "$user" } },
      { $project: { clerkId: 0 } },
    ]);

    res.status(200).json(conversations);
  } catch (error) {
    console.error("Error in getConversationsForSidebar:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
}
export async function getMessages(req, res) {
    try {
        const { id: userToChatWithId } = req.params;
        const myId = req.user._id;

        const messages = await Message.find({
            $or: [
                { senderId: myId, receiverId: userToChatWithId },
                { senderId: userToChatWithId, receiverId: myId }
            ]
        }).sort({ createdAt: 1 });

        res.status(200).json(messages);
    } catch (error) {
        console.error("Error in getMessages:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
}

export async function sendMessage(req, res) {
  try {
    const { text } = req.body;
    const { id: receiverId } = req.params;
    const senderId = req.user._id;

    let imageUrl;
    let videoUrl;

    if (req.file) {
      if (!hasImageKitConfig()) {
        return res.status(500).json({ message: "Media upload is not configured" });
      }

      const url = await uploadChatMedia(req.file);
      if (req.file.mimetype.startsWith("video/")) videoUrl = url;
      else imageUrl = url;
    }

    const newMessage = new Message({
      senderId,
      receiverId,
      text,
      image: imageUrl,
      video: videoUrl,
    });

    await newMessage.save();

    const receiverSocketId = getReceiverSocketId(receiverId);
    //only send the message in realtime if the user is online
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("newMessage", newMessage);
    }


    res.status(201).json(newMessage);
  } catch (error) {
    console.error("Error in sendMessage:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
}