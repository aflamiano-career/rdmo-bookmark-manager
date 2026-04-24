import { useState } from "react";
import { getTagColor } from "../utils/index.js";
import TagChip from "./TagChip.jsx";

function FormField({ label, children }) {
  return (
    <div className="form-field">
      <label className="form-field__label">{label}</label>
      {children}
    </div>
  );
}

export default function BookmarkForm({ bookmark, onSave, onClose, allTags, dark }) {
  const [title, setTitle] = useState(bookmark?.title || "");
  const [url, setUrl] = useState(bookmark?.url || "");
  const [description, setDescription] = useState(bookmark?.description || "");
  const [tags, setTags] = useState(bookmark?.tags || []);
  const [newTag, setNewTag] = useState("");

  const valid = title.trim() && url.trim();

  const addTag = (t) => {
    const clean = t.trim();
    if (clean && !tags.includes(clean)) {
      setTags([...tags, clean]);
      setNewTag("");
    }
  };

  const handleSubmit = () => {
    if (!valid) return;
    onSave({
      ...bookmark,
      title: title.trim(),
      url: url.trim(),
      description: description.trim(),
      tags,
    });
  };

  const unusedTags = allTags.filter((t) => !tags.includes(t));

  return (
    <div>
      <FormField label="Title *">
        <input
          className="form-field__input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. React Documentation"
        />
      </FormField>

      <FormField label="URL *">
        <input
          className="form-field__input"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com"
        />
      </FormField>

      <FormField label="Description">
        <textarea
          className="form-field__textarea"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Brief description…"
        />
      </FormField>

      <FormField label="Tags">
        <div className="form-field__tag-list">
          {tags.map((t) => (
            <TagChip
              key={t}
              tag={t}
              dark={dark}
              size="md"
              removable
              onClick={() => setTags(tags.filter((x) => x !== t))}
            />
          ))}
        </div>

        <div className="form-field__tag-input-row">
          <input
            className="form-field__input"
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            placeholder="Add a tag…"
            onKeyDown={(e) => {
              if (e.key === "Enter") { e.preventDefault(); addTag(newTag); }
            }}
          />
          <button className="form-field__add-tag-btn" onClick={() => addTag(newTag)}>
            Add
          </button>
        </div>

        {unusedTags.length > 0 && (
          <div className="form-field__suggested-tags">
            {unusedTags.map((t) => {
              const c = getTagColor(t, dark);
              return (
                <button
                  key={t}
                  className="form-field__suggested-tag"
                  style={{ background: c.bg, color: c.solid }}
                  onClick={() => addTag(t)}
                >
                  + {t}
                </button>
              );
            })}
          </div>
        )}
      </FormField>

      <div className="bookmark-form__actions">
        <button className="bookmark-form__cancel-btn" onClick={onClose}>Cancel</button>
        <button
          className="bookmark-form__submit-btn"
          onClick={handleSubmit}
          disabled={!valid}
        >
          {bookmark ? "Save Changes" : "Add Bookmark"}
        </button>
      </div>
    </div>
  );
}
