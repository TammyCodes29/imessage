import assert from "node:assert/strict";
import test from "node:test";
import { formatConversationTime } from "../src/lib/utils.js";

test("formats a conversation timestamp from today as a time", () => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 9, 5);
  const expected = today.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

  assert.equal(formatConversationTime(today), expected);
});

test("labels a conversation from yesterday", () => {
  const now = new Date();
  const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1, 12);

  assert.equal(formatConversationTime(yesterday), "Yesterday");
});

test("includes the year for conversations from a previous year", () => {
  const now = new Date();
  const previousYear = new Date(now.getFullYear() - 1, 0, 15, 12);
  const expected = previousYear.toLocaleDateString([], {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  assert.equal(formatConversationTime(previousYear), expected);
});

test("returns an empty label for an invalid conversation timestamp", () => {
  assert.equal(formatConversationTime("not a date"), "");
});
