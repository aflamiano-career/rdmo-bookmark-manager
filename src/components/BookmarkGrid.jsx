import BookmarkCard from "./BookmarkCard.jsx";

export default function BookmarkGrid({ bookmarks, dark, isMobile, onPin, onArchive, onEdit, onCopy, onVisit }) {
  return (
    <div className={`bookmark-grid${isMobile ? " bookmark-grid--mobile" : ""}`}>
      {bookmarks.map((b, i) => (
        <BookmarkCard
          key={b.id}
          bookmark={b}
          dark={dark}
          index={i}
          onPin={() => onPin(b.id)}
          onArchive={() => onArchive(b.id)}
          onEdit={() => onEdit(b)}
          onCopy={() => onCopy(b.url)}
          onVisit={() => onVisit(b.id)}
        />
      ))}
    </div>
  );
}
