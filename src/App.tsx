import { useEffect, useState, type ReactNode } from 'react';
import { useBooksData } from './hooks/useBooksData';
import type { BookE } from './interfaces/BookE';
import { BookImg } from './components/BookImg';
import { ReadingList } from './components/ReadingList';
import { getFiltredBooks } from './services/getFiltredBooks';
import { removeToList } from './services/removeToList';
import { saveInLocalStorage } from './services/saveInLocalStorage';
import { onStorage } from './services/onStorage';

export default function App(): ReactNode {
  const [booksList, setBooksList] = useState<BookE[] | null>(null);
  const [genderFilter, setGenderFilter] = useState('Todas');
  const [readingList, setReadingList] = useState<BookE[]>(() => {
    const readingList = window.localStorage.getItem('reading-list');
    return readingList ? JSON.parse(readingList) : [];
  });

  {
    /* Get API data */
  }
  useEffect(() => {
    async function getBooksData() {
      const data = await useBooksData();
      const books = data.library;
      setBooksList(books);
    }
    getBooksData();
  }, []);
  {
    /*Get Filtred Books List*/
  }
  const filteredBooksList = booksList?.filter(bookE =>
    getFiltredBooks(bookE, genderFilter, readingList)
  );

  {
    /*Add Book to Reading List*/
  }
  const addBookToReadingList = (bookE: BookE) => {
    if (readingList.some(item => item.book.ISBN === bookE.book.ISBN)) {
      return;
    }
    setReadingList([...readingList, bookE]);
  };

  {
    /*Remove Book to Reading List*/
  }

  const removeBookToReadingList = (index: number) => {
    setReadingList(
      readingList.filter((_, i: number) => removeToList(i, index))
    );
  };

  {
    /*Save Data in Local Storage*/
  }

  useEffect(() => {
    saveInLocalStorage(readingList);
  }, [filteredBooksList, readingList]);

  useEffect(() => {
    window.addEventListener('storage', e => {
      setReadingList(onStorage(e));
    });
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  return (
    <main className="bg-gray-200 w-full min-h-dvh flex justify-strart items-center flex-col">
      <article className="bg-gray-300 w-full h-40 flex justify-evenly items-center ">
        <section>
          <h2 className="sm:text-2xl text-sm text-center">
            {filteredBooksList?.length} Libros Disponibles
          </h2>
          <p className="sm:text-2xl text-sm text-center">
            {readingList.length} En la Lisa de Lectura
          </p>
        </section>

        <form className="7/12 flex justify-center items-center gap-3 flex-col">
          <span className="sm:text-2xl text-sm text-center">
            Filtrart por genero
          </span>
          <select
            className="border border-gray-400 rounded-lg w-fit p-1 sm:text-lg text-xs"
            onChange={e => setGenderFilter(e.target.value)}
          >
            <option value="Todas">Todas</option>
            <option value="Fantasía">Fantasía</option>
            <option value="Ciencia ficción">Ciencia ficción</option>
            <option value="Terror">Terror</option>
            <option value="Zombies">Zombies</option>
          </select>
        </form>
      </article>

      <article className="w-full min-h-full flex justify-center items-start my-5 ">
        <section className="w-6/12 min-h-ful flex flex-wrap justify-center items-start gap-2 my-5">
          {filteredBooksList?.map((bookE, index: number): ReactNode => {
            const isInReadingList = readingList.some(
              item => item.book.ISBN === bookE.book.ISBN
            );
            return (
              <BookImg
                index={index}
                cover={bookE.book.cover}
                title={bookE.book.title}
                imgSize={{ w: 'sm:w-40 w-30', h: 'sm:h-65 h-50' }}
                key={bookE.book.ISBN}
                onClick={() => addBookToReadingList(filteredBooksList[index])}
                isOnReadingList={isInReadingList}
              />
            );
          })}
        </section>

        <section className="w-5/12 flex flex-col justify-center items-center gap-0.5 my-5 bg-sky-900 p-0.5 rounded-lg text-white ">
          <h2 className="sm:text-xl text-xs font-semibold">Lista de Lectura</h2>
          <div className="flex flex-wrap justify-center items-center gap-2 p-1">
            <ReadingList
              readingList={readingList}
              removeChild={removeBookToReadingList}
            />
          </div>
        </section>
      </article>
    </main>
  );
}
