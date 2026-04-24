import { useState, useEffect } from "react";
import { SEED_BOOKMARKS } from "./data/index.js";
import {
  collectTags,
  countByTag,
  filterAndSort,
  extractDomain,
} from "./utils/index.js";
import {
  Sidebar,
  Header,
  ActiveFilters,
  EmptyState,
  BookmarkGrid,
  Modal,
  BookmarkForm,
  Toast,
} from "./components/index.js";

import "./styles/global.css";

export default function App() {
  const [dark, setDark] = useState(false);
  const [bookmarks, setBookmarks] = useState(SEED_BOOKMARKS);
  const [search, setSearch] = useState("");
  const [selectedTags, setSelectedTags] = useState([]);
  const [showArchived, setShowArchived] = useState(false);
  const [sortBy, setSortBy] = useState("dateAdded");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBookmark, setEditingBookmark] = useState(null);
  const [toast, setToast] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      dark ? "dark" : "light",
    );
  }, [dark]);

  const allTags = collectTags(bookmarks);
  const tagCounts = countByTag(bookmarks);
  const archivedCount = bookmarks.filter((b) => b.archived).length;
  const filtered = filterAndSort(bookmarks, {
    search,
    selectedTags,
    showArchived,
    sortBy,
  });

  const showToast = (msg) => setToast(msg);

  const toggleTag = (tag) => {
    setSelectedTags((ts) =>
      ts.includes(tag) ? ts.filter((t) => t !== tag) : [...ts, tag],
    );
  };

  const togglePin = (id) => {
    setBookmarks((bs) =>
      bs.map((b) => (b.id === id ? { ...b, pinned: !b.pinned } : b)),
    );
    showToast("Bookmark updated");
  };

  const toggleArchive = (id) => {
    setBookmarks((bs) =>
      bs.map((b) =>
        b.id === id ? { ...b, archived: !b.archived, pinned: false } : b,
      ),
    );
    showToast("Bookmark updated");
  };

  const copyUrl = (url) => {
    navigator.clipboard
      ?.writeText(url)
      .then(() => showToast("URL copied to clipboard"));
  };

  const visitBookmark = (id) => {
    setBookmarks((bs) =>
      bs.map((b) =>
        b.id === id
          ? {
              ...b,
              viewCount: b.viewCount + 1,
              lastVisited: new Date().toISOString(),
            }
          : b,
      ),
    );
    const bm = bookmarks.find((b) => b.id === id);
    if (bm) window.open(bm.url, "_blank", "noopener");
  };

  const saveBookmark = (data) => {
    if (data.id) {
      setBookmarks((bs) =>
        bs.map((b) => (b.id === data.id ? { ...b, ...data } : b)),
      );
      showToast("Bookmark updated");
    } else {
      setBookmarks((bs) => [
        {
          ...data,
          id: Date.now(),
          favicon: `https://www.google.com/s2/favicons?domain=${extractDomain(data.url)}&sz=64`,
          viewCount: 0,
          lastVisited: new Date().toISOString(),
          dateAdded: new Date().toISOString(),
          pinned: false,
          archived: false,
        },
        ...bs,
      ]);
      showToast("Bookmark added");
    }
    setModalOpen(false);
    setEditingBookmark(null);
  };

  const openAdd = () => {
    setEditingBookmark(null);
    setModalOpen(true);
  };

  const openEdit = (b) => {
    setEditingBookmark(b);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingBookmark(null);
  };

  return (
    <>
      <div className="app">
        <Sidebar
          allTags={allTags}
          selectedTags={selectedTags}
          onToggleTag={toggleTag}
          onReset={() => setSelectedTags([])}
          showArchived={showArchived}
          onToggleArchived={() => {
            setShowArchived((s) => !s);
            setSelectedTags([]);
          }}
          tagCounts={tagCounts}
          archivedCount={archivedCount}
          dark={dark}
          mobile={isMobile}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <div className="app__content">
          <Header
            search={search}
            onSearch={setSearch}
            sortBy={sortBy}
            onSort={setSortBy}
            dark={dark}
            onToggleTheme={() => setDark((d) => !d)}
            onAdd={openAdd}
            isMobile={isMobile}
            onMenuClick={() => setSidebarOpen(true)}
          />

          <main className={`app__main${isMobile ? " app__main--mobile" : ""}`}>
            <ActiveFilters
              selectedTags={selectedTags}
              showArchived={showArchived}
              dark={dark}
              onToggleTag={toggleTag}
              onClearAll={() => {
                setSelectedTags([]);
                setShowArchived(false);
              }}
            />

            <p className="app__count">
              {filtered.length} bookmark{filtered.length !== 1 ? "s" : ""}
            </p>

            {filtered.length === 0 ? (
              <EmptyState search={search} showArchived={showArchived} />
            ) : (
              <BookmarkGrid
                bookmarks={filtered}
                dark={dark}
                isMobile={isMobile}
                onPin={togglePin}
                onArchive={toggleArchive}
                onEdit={openEdit}
                onCopy={copyUrl}
                onVisit={visitBookmark}
              />
            )}
          </main>
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={closeModal}
        title={editingBookmark ? "Edit Bookmark" : "Add Bookmark"}
      >
        <BookmarkForm
          bookmark={editingBookmark}
          onSave={saveBookmark}
          onClose={closeModal}
          allTags={allTags}
          dark={dark}
        />
      </Modal>

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </>
  );
}
