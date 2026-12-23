import { Avatar } from "@heroui/react";
import { formatConversationTime } from "../../lib/utils";
import { AvatarWithOnlineIndicator } from "./AvatarWithOnlineIndicator";

export function ConversationRow({ user, selected, onSelect, preview, lastMessageAt }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`group flex w-full items-center gap-3 border-b border-border px-3 py-3 text-left transition-colors hover:bg-surface/70 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent ${
        selected ? "bg-accent-soft hover:bg-accent-soft" : ""
      }`}
    >
      <AvatarWithOnlineIndicator isOnline={Boolean(user.isOnline)}>
        <Avatar className="size-11 shrink-0">
          <Avatar.Image alt={user.name} src={user.avatarUrl} />
          <Avatar.Fallback className="text-sm font-medium">{user.initials}</Avatar.Fallback>
        </Avatar>
      </AvatarWithOnlineIndicator>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-[14px] font-semibold">{user.name}</p>
          {lastMessageAt ? (
            <time
              className="shrink-0 text-[10px] tabular-nums text-muted"
              dateTime={lastMessageAt}
            >
              {formatConversationTime(lastMessageAt)}
            </time>
          ) : null}
        </div>
        <p className={`mt-0.5 truncate text-xs ${preview ? "text-muted" : "text-muted/75"}`}>
          {preview || (user.isOnline ? "Active now" : "Start a conversation")}
        </p>
      </div>
    </button>
  );
}