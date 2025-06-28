import type { BookE } from "../interfaces/BookE";

export const getFiltredBooks = (bookE: BookE, gender: string, readingList: BookE[]) => {
  if (gender !== 'Todas' && bookE.book.genre !== gender) {
    return false;
  }
  return !readingList.some(item => item.book.ISBN === bookE.book.ISBN);
};
