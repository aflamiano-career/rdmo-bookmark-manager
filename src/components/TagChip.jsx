import { getTagColor } from "../utils/index.js";

export default function TagChip({ tag, dark, size = "sm", removable, onClick }) {
  const c = getTagColor(tag, dark);

  return (
    <span
      className={`tag-chip tag-chip--${size}${onClick ? " tag-chip--clickable" : ""}`}
      style={{ background: c.bg, color: c.solid }}
      onClick={onClick}
    >
      {tag}
      {removable && " ×"}
    </span>
  );
}
