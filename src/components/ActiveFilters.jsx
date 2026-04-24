import { IconArchive } from "../icons/index.jsx";
import TagChip from "./TagChip.jsx";

export default function ActiveFilters({ selectedTags, showArchived, dark, onToggleTag, onClearAll }) {
  if (selectedTags.length === 0 && !showArchived) return null;

  return (
    <div className="active-filters">
      {showArchived && (
        <span className="active-filters__archived-badge">
          <IconArchive /> Archived View
        </span>
      )}

      {selectedTags.map((t) => (
        <TagChip key={t} tag={t} dark={dark} size="md" removable onClick={() => onToggleTag(t)} />
      ))}

      <button className="active-filters__clear-btn" onClick={onClearAll}>
        Clear all
      </button>
    </div>
  );
}
