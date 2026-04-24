import { getTagColor } from "../utils/index.js";
import { IconBookmark, IconArchive, IconClose } from "../icons/index.jsx";

function SidebarContent({ allTags, selectedTags, onToggleTag, onReset, showArchived, onToggleArchived, tagCounts, archivedCount, dark, mobile, onClose }) {
  return (
    <div className="sidebar__inner">
      <div className="sidebar__brand">
        <span className="sidebar__brand-icon"><IconBookmark /></span>
        <span className="sidebar__brand-title">Bookmarks</span>
        {mobile && (
          <button className="sidebar__close-btn" onClick={onClose}>
            <IconClose />
          </button>
        )}
      </div>

      <div className="sidebar__body">
        <button
          className={`sidebar__archive-btn${showArchived ? " sidebar__archive-btn--active" : ""}`}
          onClick={onToggleArchived}
        >
          <IconArchive />
          <span>Archived</span>
          <span className="sidebar__archive-count">{archivedCount}</span>
        </button>

        <div className="sidebar__tags-header">
          <span className="sidebar__tags-label">Tags</span>
          {selectedTags.length > 0 && (
            <button className="sidebar__reset-btn" onClick={onReset}>Reset</button>
          )}
        </div>

        <div className="sidebar__tag-list">
          {allTags.map((tag) => {
            const selected = selectedTags.includes(tag);
            const c = getTagColor(tag, dark);
            return (
              <button
                key={tag}
                className={`sidebar__tag-btn${selected ? " sidebar__tag-btn--selected" : ""}`}
                style={selected ? { background: c.bg, color: c.solid } : {}}
                onClick={() => onToggleTag(tag)}
              >
                <span className="sidebar__tag-dot" style={{ background: c.solid }} />
                <span className="sidebar__tag-name">{tag}</span>
                <span className="sidebar__tag-count">{tagCounts[tag] || 0}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function Sidebar(props) {
  if (props.mobile) {
    if (!props.open) return null;
    return (
      <div className="sidebar__overlay" onClick={props.onClose}>
        <div className="sidebar__drawer" onClick={(e) => e.stopPropagation()}>
          <SidebarContent {...props} />
        </div>
      </div>
    );
  }

  return (
    <div className="sidebar">
      <SidebarContent {...props} />
    </div>
  );
}
