import contentful from "./contentful";
import markdown from "./markdown";
import type { Source } from "./types";

export type * from "./types";
export const sources: Source<any>[] = [contentful, markdown];
