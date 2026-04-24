import { formatDate, timeAgo, extractDomain } from "../utils/index.js";
import {
  IconPin, IconArchive, IconUnarchive, IconEdit,
  IconCopy, IconExternal, IconGlobe, IconEye, IconCalendar,
} from "../icons/index.jsx";
import TagChip from "./TagChip.jsx";

export default function BookmarkCard({ bookmark, dark, onPin, onArchive, onEdit, onCopy, onVisit, index }) {
  const actions = [
    { icon: <IconPin filled={bookmark.pinned} />, title: bookmark.pinned ? "Unpin" : "Pin", onClick: onPin, accent: bookmark.pinned },
    { icon: bookmark.archived ? <IconUnarchive /> : <IconArchive />, title: bookmark.archived ? "Unarchive" : "Archive", onClick: onArchive },
    { icon: <IconEdit />, title: "Edit", onClick: onEdit },
    { icon: <IconCopy />, title: "Copy URL", onClick: onCopy },
    { icon: <IconExternal />, title: "Visit", onClick: onVisit },
  ];

  return (
    <div
      className="bookmark-card"
      style={{ animationDelay: `${index * 0.04}s`, animation: `cardIn .35s ease ${index * 0.04}s both` }}
    >
      <div className="bookmark-card__actions">
        {actions.map((a, i) => (
          <button
            key={i}
            title={a.title}
            className={`bookmark-card__action-btn${a.accent ? " bookmark-card__action-btn--accent" : ""}`}
            onClick={a.onClick}
          >
            {a.icon}
          </button>
        ))}
      </div>

      <div className="bookmark-card__header">
        <div className="bookmark-card__favicon-wrap">
          <img
            src={bookmark.favicon}
            alt=""
            className="bookmark-card__favicon"
            onError={(e) => {
              e.target.style.display = "none";
              e.target.parentElement.innerHTML = '<span style="font-size:18px">🔖</span>';
            }}
          />
        </div>
        <div className="bookmark-card__info">
          <h3 className="bookmark-card__title">
            {bookmark.pinned && <span className="bookmark-card__pin-icon">📌</span>}
            {bookmark.title}
          </h3>
          <span className="bookmark-card__domain">
            <IconGlobe /> {extractDomain(bookmark.url)}
          </span>
        </div>
      </div>

      {bookmark.description && (
        <p className="bookmark-card__description">{bookmark.description}</p>
      )}

      {bookmark.tags.length > 0 && (
        <div className="bookmark-card__tags">
          {bookmark.tags.map((t) => (
            <TagChip key={t} tag={t} dark={dark} />
          ))}
        </div>
      )}

      <div className="bookmark-card__meta">
        <span className="bookmark-card__meta-stat"><IconEye /> {bookmark.viewCount}</span>
        <span className="bookmark-card__meta-stat"><IconCalendar /> {timeAgo(bookmark.lastVisited)}</span>
        <span className="bookmark-card__meta-date">Added {formatDate(bookmark.dateAdded)}</span>
      </div>
    </div>
  );
}
