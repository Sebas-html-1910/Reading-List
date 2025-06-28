import type { BookE } from "../interfaces/BookE";

export const saveInLocalStorage = (readingList: BookE[]) =>
  window.localStorage.setItem('reading-list', JSON.stringify(readingList));
