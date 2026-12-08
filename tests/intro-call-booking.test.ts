import { describe, expect, it } from "vitest";
import { introCallBookingUrl } from "../shared/intro-call-booking";

// Synthetic identifiers for offline tests. No requests are sent to Google.
const id = "OfflineTestOnly";
const calendar = "https://calendar.google.com";

describe("optional intro-call booking link", () => {
  it.each([
    undefined, "", "   ", "invalid", "/calendar", "https://calendar.app.google/",
    `${calendar}/calendar/u/0/r`, `${calendar}/calendar/embed?src=private`,
    `${calendar}/calendar/ical/team/private/basic.ics`, `${calendar}/calendar/appointments/schedules/`,
    `http://calendar.app.google/${id}`, `https://calendar.app.google.example.org/${id}`,
    `https://calendar.app.google@other.example/${id}`, `https://user@calendar.app.google/${id}`,
    `https://calendar.app.google:1234/${id}`,
  ])("hides booking for missing or unrelated input %s", (value) => {
    expect(introCallBookingUrl(value)).toBeUndefined();
  });

  it.each([
    `https://calendar.app.google/${id}`,
    `${calendar}/calendar/appointments/schedules/${id}`,
    `${calendar}/calendar/u/0/appointments/schedules/${id}?gv=true`,
  ])("retains the supplied booking destination %s", (value) => {
    expect(introCallBookingUrl(`  ${value}  `)).toBe(value);
  });
});
