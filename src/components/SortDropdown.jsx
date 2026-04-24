import { useState, useEffect, useRef } from "react";
import { SORT_OPTIONS } from "../data/constants.js";
import { IconChevron, IconCheck } from "../icons/index.jsx";

export default function SortDropdown({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const current = SORT_OPTIONS.find((o) => o.value === value);

  return (
    <div ref={ref} className="sort-dropdown">
      <button className="sort-dropdown__trigger" onClick={() => setOpen(!open)}>
        {current.label}
        <span className={`sort-dropdown__chevron${open ? " sort-dropdown__chevron--open" : ""}`}>
          <IconChevron />
        </span>
      </button>

      {open && (
        <div className="sort-dropdown__menu">
          {SORT_OPTIONS.map((o) => (
            <button
              key={o.value}
              className={`sort-dropdown__option${o.value === value ? " sort-dropdown__option--active" : ""}`}
              onClick={() => { onChange(o.value); setOpen(false); }}
            >
              {o.label}
              {o.value === value && (
                <span className="sort-dropdown__check"><IconCheck /></span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
