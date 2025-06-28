export function BookImg({
  index,
  cover,
  title,
  imgSize,
  onClick,
  isOnReadingList,
}: {
  index: number;
  cover: string;
  title: string;
  imgSize: { w: string; h: string };
  onClick?: () => void;
  isOnReadingList?: boolean;
}): React.ReactNode {
  return (
    <div key={index} className="p-1 grid place-content-center">
      <img
        src={cover}
        alt={title}
        className={`${imgSize.w} ${imgSize.h} object-center shadow-[0px_1px_10px_0px_#444] rounded-lg hover:scale-95 hover:opacity-90 hover:cursor-pointer transition-transform ${isOnReadingList ? 'opacity-70' : null}`}
        onClick={onClick}
      />
    </div>
  );
}
