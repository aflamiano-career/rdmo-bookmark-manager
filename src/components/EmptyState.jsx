export default function EmptyState({ search, showArchived }) {
  return (
    <div className="empty-state">
      <div className="empty-state__icon">📭</div>
      <p className="empty-state__title">No bookmarks found</p>
      <p className="empty-state__message">
        {search
          ? "Try a different search term"
          : showArchived
          ? "No archived bookmarks yet"
          : "Add your first bookmark to get started"}
      </p>
    </div>
  );
}
