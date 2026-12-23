import { LoaderCircleIcon, MessageCircleIcon } from "lucide-react";
import { useChatStore } from "../../store/useChatStore";
import useScrollToBottom from "../../hooks/useScrollToBottom";
import { MessageBubble } from "./MessageBubble";
import { NoConversationPlaceholder } from "./NoConversationPlaceholder";
import { useSelectedConversation } from "../../hooks/useSelectedConversation";

function getDateLabel(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  const now = new Date();
  if (date.toDateString() === now.toDateString()) return "Today";

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (date.toDateString() === yesterday.toDateString()) return "Yesterday";

  return date.toLocaleDateString([], {
    weekday: "long",
    month: "long",
    day: "numeric",
    ...(date.getFullYear() !== now.getFullYear() ? { year: "numeric" } : {}),
  });
}

export function MessageList() {
  const { activeConversation, activeConversationId } = useSelectedConversation();
  const isMessagesLoading = useChatStore((state) => state.isMessagesLoading);

  const lastMessageId = activeConversation?.messages.at(-1)?.id;
  const messagesScrollRef = useScrollToBottom(activeConversationId, lastMessageId);

  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      {activeConversation ? (
        isMessagesLoading ? (
          <div
            className="flex flex-1 flex-col justify-end gap-3 overflow-hidden px-3 py-5 sm:px-5"
            role="status"
          >
            <span className="sr-only">Loading messages</span>
            <LoaderCircleIcon className="mx-auto mb-2 size-5 animate-spin text-accent" aria-hidden />
            <div className="h-10 w-2/3 max-w-72 animate-pulse rounded-2xl bg-surface" />
            <div className="ml-auto h-10 w-1/2 max-w-60 animate-pulse rounded-2xl bg-accent-soft" />
            <div className="h-10 w-3/5 max-w-64 animate-pulse rounded-2xl bg-surface" />
          </div>
        ) : activeConversation.messages.length ? (
          <div
            ref={messagesScrollRef}
            role="log"
            aria-label={`Messages with ${activeConversation.peer.name}`}
            aria-live="polite"
            className="flex flex-1 flex-col gap-1 overflow-y-auto overscroll-contain px-2 py-3 sm:px-3 sm:py-4"
          >
            {activeConversation.messages.map((message, index) => {
              const dateLabel = getDateLabel(message.createdAt);
              const previousDateLabel = index
                ? getDateLabel(activeConversation.messages[index - 1].createdAt)
                : null;

              return (
                <div key={message.id} className="contents">
                  {dateLabel && dateLabel !== previousDateLabel ? (
                    <p className="my-3 text-center text-[11px] font-medium text-muted">
                      {dateLabel}
                    </p>
                  ) : null}
                  <MessageBubble message={message} />
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <div className="flex size-14 items-center justify-center rounded-full bg-accent-soft">
              <MessageCircleIcon className="size-7 text-accent" strokeWidth={1.5} aria-hidden />
            </div>
            <div>
              <p className="font-semibold">Say hello to {activeConversation.peer.name}</p>
              <p className="mt-1 text-sm text-muted">Your conversation starts here.</p>
            </div>
          </div>
        )
      ) : (
        <NoConversationPlaceholder />
      )}
    </div>
  );
}