import type { ReadingListParams } from '../interfaces/ReadingListParams';
import { BookImg } from './BookImg';

export function ReadingList({ readingList, removeChild }: ReadingListParams) {
  if (readingList.length <= 0)
    return (
      <span className="sm:text-md text-xs text-center">
        No hay libros disponibles en la Lista de Lectura.
      </span>
    );

  return (
    <>
      {readingList.map((bookE, index: number) => {
        return (
          <div
            className="flex flex-wrap justify-center items-center gap-2 p-1  relative"
            key={bookE.book.ISBN}
          >
            <button
              className="bg-red-500 text-white absolute -top-1 -right-1 px-2 rounded-full z-20 hover:scale-95 hover:opacity-90 hover:cursor-pointer transition-transform flex justify-center items-center"
              onClick={() => {
                if (removeChild) removeChild(index);
              }}
            >
              X
            </button>
            <BookImg
              index={index}
              cover={bookE.book.cover}
              title={bookE.book.title}
              imgSize={{ w: 'sm:w-30 w-20', h: 'sm:h-50 h-30' }}
            />
          </div>
        );
      })}
    </>
  );
}
