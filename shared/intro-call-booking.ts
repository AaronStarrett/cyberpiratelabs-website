const defaultIntroCallBookingUrl = "https://calendar.app.google/6RQGjf22yYQLbMUUA";

/** Google supplies either a single booking page or a short link to it. */
export function introCallBookingUrl(value = defaultIntroCallBookingUrl): string | undefined {
  if (!value.trim()) return undefined;

  let url: URL;
  try {
    url = new URL(value.trim());
  } catch {
    return undefined;
  }

  if (url.protocol !== "https:" || url.port || url.username || url.password) return undefined;

  if (url.hostname === "calendar.app.google" && /^\/[A-Za-z0-9_-]+\/?$/.test(url.pathname)) {
    return url.href;
  }
  if (url.hostname === "calendar.google.com" &&
      /^\/calendar\/(?:u\/\d+\/)?appointments\/schedules\/[A-Za-z0-9_-]+\/?$/.test(url.pathname)) {
    return url.href;
  }
  return undefined;
}
