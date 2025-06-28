import type { BookE } from '../interfaces/BookE';
import { ReadingList } from './ReadingList';
import { render, screen, fireEvent } from '@testing-library/react';
import { useState } from 'react';

const empityRd: [] = [];
const rd: BookE[] | [] = [
  {
    book: {
      title: 'El Señor de los Anillos',
      genre: 'Fantasía',
      cover:
        'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1566425108i/33.jpg',
      ISBN: '978-0618640157',
    },
  },
];

// Componente wrapper para simular el estado real
function ReadingListWrapper({ initialBooks }: { initialBooks: BookE[] }) {
  const [books, setBooks] = useState<BookE[]>(initialBooks);

  const removeChild = (index: number) => {
    setBooks(prevBooks => prevBooks.filter((_, i) => i !== index));
  };

  return <ReadingList readingList={books} removeChild={removeChild} />;
}

describe('Reading-List', () => {
  test('Should render a message when there are not books in the list', () => {
    render(<ReadingList readingList={empityRd} />);
    expect(
      screen.getByText('No hay libros disponibles en la Lista de Lectura.')
    );
  });
  test('Should show book cover when there is one BookE in the list', () => {
    render(<ReadingList readingList={rd} />);
    const bookImage = screen.getByAltText(rd[0].book.title);
    expect(bookImage).toBeTruthy();
    expect(bookImage.getAttribute('src')).toBe(rd[0].book.cover);
  });
  test('Should quit book when button X is touched', () => {
    render(<ReadingListWrapper initialBooks={rd} />);

    // Verificar que el libro está inicialmente en la lista
    expect(screen.getByAltText(rd[0].book.title)).toBeTruthy();

    // Encontrar y hacer clic en el botón X
    const xButton = screen.getByText(/X/i);
    fireEvent.click(xButton);

    // Verificar que el libro ya no está en la lista
    expect(screen.queryByAltText(rd[0].book.title)).toBeNull();
  });
});
