export const useBooksData = async () => {
  const data = await fetch('/books.json');
  const library = data.json();
  return library;
};
