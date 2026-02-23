// SECTION: Footer relative "last updated" time

// Set this to the actual last updated timestamp of the page
// (year-month-dayThour:minute:second in local time or UTC)
const LAST_UPDATED_ISO = "2026-02-10T10:30:00";

function formatRelativeTime(from, to) {
  const diffMs = to - from;
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSeconds < 60) return "just now";
  if (diffMinutes < 60)
    return `${diffMinutes} minute${diffMinutes === 1 ? "" : "s"} ago`;
  if (diffHours < 24)
    return `${diffHours} hour${diffHours === 1 ? "" : "s"} ago`;
  if (diffDays < 30)
    return `${diffDays} day${diffDays === 1 ? "" : "s"} ago`;

  const diffMonths = Math.floor(diffDays / 30);
  if (diffMonths < 12) {
    return `${diffMonths} month${diffMonths === 1 ? "" : "s"} ago`;
  }

  const diffYears = Math.floor(diffMonths / 12);
  return `${diffYears} year${diffYears === 1 ? "" : "s"} ago`;
}

function updateFooterMeta() {
  const yearSpan = document.getElementById("year");
  const lastUpdatedEl = document.getElementById("last-updated");

  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  if (lastUpdatedEl) {
    const lastUpdatedDate = new Date(LAST_UPDATED_ISO);
    const now = new Date();
    const relative = formatRelativeTime(lastUpdatedDate, now);
    lastUpdatedEl.textContent = `Last updated ${relative}`;
  }
}

// Update on load and every minute to keep it fresh
updateFooterMeta();
setInterval(updateFooterMeta, 60 * 1000);
