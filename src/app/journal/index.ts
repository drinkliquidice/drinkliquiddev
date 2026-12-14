import type { ComponentType } from "react";
import type { JournalEntry } from "./types";

export type { JournalEntry, JournalBlock } from "./types";
export { default as JournalCard } from "./JournalCard";

export const posts: JournalEntry[] = [
];

export const journalPages: Record<string, ComponentType> = {
};
