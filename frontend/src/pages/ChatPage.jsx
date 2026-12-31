import { useWallpaper } from "../context/wallpaper";
import { useChatStore } from "../store/useChatStore";
import { useSelectedConversation } from "../hooks/useSelectedConversation";
import { useEffect } from "react";
import ChatSidebar from "../components/chat/ChatSidebar";
import { ChatHeader } from "../components/chat/ChatHeader";
import { MessageList } from "../components/chat/MessageList";
import { ChatComposer } from "../components/chat/ChatComposer";

function ChatPage() {
  const { frameStyle } = useWallpaper();

  const getConversations = useChatStore((state) => state.getConversations);
  const getMessages = useChatStore((state) => state.getMessages);
  const getUsers = useChatStore((state) => state.getUsers);
  const subscribeToMessages = useChatStore((state) => state.subscribeToMessages);
  const unsubscribeFromMessages = useChatStore((state) => state.unsubscribeFromMessages);

  const { activeConversation, activeConversationId, isLargeScreen } = useSelectedConversation();

  useEffect(() => {
    getUsers();
    getConversations();
  }, [getConversations, getUsers]);

  useEffect(() => {
    if (!activeConversationId) return;

    getMessages(activeConversationId);
    subscribeToMessages(activeConversationId);

    // cleanup
    return () => unsubscribeFromMessages();
  }, [getMessages, activeConversationId, subscribeToMessages, unsubscribeFromMessages]);

  return (
    <main
      className="relative isolate flex h-dvh flex-col overflow-hidden p-2 sm:p-3 md:p-8"
      style={frameStyle}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black/10 dark:bg-[#080A11]/65"
      />
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 overflow-hidden rounded-2xl border border-border bg-white/95 text-foreground shadow-2xl shadow-black/20 dark:border-white/10 dark:bg-[#0B0D13]/95 dark:shadow-black/40">
        <ChatSidebar />

        <div
          aria-label={
            activeConversation ? `Conversation with ${activeConversation.peer.name}` : "Conversation area"
          }
          className={`flex-1 flex-col overflow-hidden bg-white/70 dark:bg-[#0B0D13]/70 ${
            !isLargeScreen && !activeConversationId ? "hidden lg:flex" : "flex"
          }`}
          role="region"
        >
          <ChatHeader />
          <MessageList />

          {activeConversation ? <ChatComposer /> : null}
        </div>
      </div>
    </main>
  );
}
export default ChatPage;