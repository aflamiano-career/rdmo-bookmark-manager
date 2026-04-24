import { IconSearch, IconClose, IconSun, IconMoon, IconPlus, IconMenu } from "../icons/index.jsx";
import SortDropdown from "./SortDropdown.jsx";

function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <span className="search-bar__icon"><IconSearch /></span>
      <input
        className="search-bar__input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search bookmarks…"
      />
      {value && (
        <button className="search-bar__clear" onClick={() => onChange("")}>
          <IconClose />
        </button>
      )}
    </div>
  );
}

export default function Header({ search, onSearch, sortBy, onSort, dark, onToggleTheme, onAdd, isMobile, onMenuClick }) {
  return (
    <header className={`header${isMobile ? " header--mobile" : ""}`}>
      {isMobile && (
        <button className="header__menu-btn" onClick={onMenuClick}>
          <IconMenu />
        </button>
      )}

      <SearchBar value={search} onChange={onSearch} />

      <div className="header__actions">
        <SortDropdown value={sortBy} onChange={onSort} />

        <button className="header__theme-btn" onClick={onToggleTheme}>
          {dark ? <IconSun /> : <IconMoon />}
        </button>

        <button className="header__add-btn" onClick={onAdd}>
          <IconPlus />
          {!isMobile && "Add Bookmark"}
        </button>
      </div>
    </header>
  );
}
