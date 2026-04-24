import { TAG_PALETTE } from "../data/constants.js";

export function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function timeAgo(iso) {
  const mins = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return formatDate(iso);
}

export function extractDomain(url) {
  try {
    return new URL(url).hostname.replace("www.", "");
  } catch {
    return url;
  }
}

export function getTagColor(tag, dark) {
  const p = TAG_PALETTE[tag] || { l: "#64748b", d: "#94a3b8" };
  const base = dark ? p.d : p.l;
  return { solid: base, bg: base + "1a" };
}

export function collectTags(bookmarks) {
  const s = new Set();
  bookmarks.forEach((b) => b.tags.forEach((t) => s.add(t)));
  return [...s].sort();
}

export function countByTag(bookmarks) {
  const m = {};
  bookmarks
    .filter((b) => !b.archived)
    .forEach((b) =>
      b.tags.forEach((t) => {
        m[t] = (m[t] || 0) + 1;
      })
    );
  return m;
}

export function filterAndSort(bookmarks, { search, selectedTags, showArchived, sortBy }) {
  let result = bookmarks.filter((b) => b.archived === showArchived);

  if (search.trim()) {
    const q = search.toLowerCase();
    result = result.filter((b) => b.title.toLowerCase().includes(q));
  }

  if (selectedTags.length > 0) {
    result = result.filter((b) => selectedTags.some((t) => b.tags.includes(t)));
  }

  result.sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    if (sortBy === "dateAdded") return new Date(b.dateAdded) - new Date(a.dateAdded);
    if (sortBy === "lastVisited") return new Date(b.lastVisited) - new Date(a.lastVisited);
    return b.viewCount - a.viewCount;
  });

  return result;
}
