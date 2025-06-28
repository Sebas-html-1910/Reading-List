import type { BookE } from "./BookE";
export interface ReadingListParams {
  readingList: BookE[];
  removeChild?: (index: number) => void;
}
