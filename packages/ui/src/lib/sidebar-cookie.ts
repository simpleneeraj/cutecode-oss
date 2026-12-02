export const sidebarCookie = {
  name: "sidebar_state",
  maxAgeSeconds: 60 * 60 * 24 * 7,
};

export function readSidebarOpen(cookieValue: string | undefined) {
  return cookieValue !== "false";
}

export function writeSidebarCookie(open: boolean) {
  document.cookie = `${sidebarCookie.name}=${open}; path=/; max-age=${sidebarCookie.maxAgeSeconds}; samesite=lax`;
}
