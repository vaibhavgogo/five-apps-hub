export const TODAY = "2026-12-21";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export function fmtDate(iso) {
  const [, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}`;
}
export const fmtMoney = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

export const CLIENTS = [
  { id: "aurora", name: "Aurora Studio", contact: "Meera Kapoor", callAt: "10:30 AM" },
  { id: "northwind", name: "Northwind Foods", contact: "Dan Reyes", callAt: "3:00 PM" },
  { id: "kite", name: "Kite & Co", contact: "Sana Iqbal", callAt: "Thu 11:00 AM" },
];

// Messages, oldest first. The last one from the client is what the call page leads with.
export const MESSAGES = [
  { id: "m1", clientId: "aurora", from: "us", author: "You", at: "2026-12-18T11:05", text: "Final cut v2 is on the review link. Could you confirm the music licence status?" },
  { id: "m2", clientId: "aurora", from: "client", author: "Meera Kapoor", at: "2026-12-19T09:30", text: "Looks great. I'll chase legal on the licence." },
  { id: "m3", clientId: "aurora", from: "client", author: "Meera Kapoor", at: "2026-12-20T17:42", text: "Can we push the final cut to Wednesday? Legal still hasn't signed off on the music licence, and we'd rather not publish without it." },
  { id: "m4", clientId: "northwind", from: "us", author: "You", at: "2026-12-19T15:10", text: "Episode 3 rough cut will be with you Thursday." },
  { id: "m5", clientId: "kite", from: "client", author: "Sana Iqbal", at: "2026-12-17T12:20", text: "Moodboard direction B feels closer. Sending notes soon." },
];

// Every item has: id, clientId, title, status, tone, waitingOn ("client" | "us" | null), due, extra.
const PROJECTS = [
  { id: "p1", clientId: "aurora", title: "Final cut v2", status: "In review", tone: "info", waitingOn: "client", due: "2026-12-22", extra: "Campaign film" },
  { id: "p2", clientId: "aurora", title: "Colour grade", status: "In progress", tone: "info", waitingOn: "us", due: "2026-12-23", extra: "Campaign film" },
  { id: "p3", clientId: "aurora", title: "Music licence sign-off", status: "Blocked", tone: "danger", waitingOn: "client", due: "2026-12-18", extra: "Campaign film" },
  { id: "p4", clientId: "aurora", title: "Social cutdowns", status: "To do", tone: "neutral", waitingOn: "us", due: "2026-12-30", extra: "Social" },
  { id: "p5", clientId: "northwind", title: "Recipe series ep. 3", status: "In progress", tone: "info", waitingOn: "us", due: "2026-12-24", extra: "Series" },
  { id: "p6", clientId: "kite", title: "Brand refresh moodboard", status: "In review", tone: "info", waitingOn: "client", due: "2026-12-19", extra: "Brand" },
];

const INVOICES = [
  { id: "f1", clientId: "aurora", title: "Invoice #1042", status: "Overdue", tone: "danger", waitingOn: "client", due: "2026-12-12", extra: fmtMoney(480000) },
  { id: "f2", clientId: "aurora", title: "Invoice #1048", status: "Sent", tone: "info", waitingOn: "client", due: "2026-12-30", extra: fmtMoney(320000) },
  { id: "f3", clientId: "aurora", title: "Invoice #1038", status: "Paid", tone: "success", waitingOn: null, due: "2026-11-30", extra: fmtMoney(250000) },
  { id: "f4", clientId: "northwind", title: "Invoice #1045", status: "Draft", tone: "neutral", waitingOn: "us", due: "2026-12-28", extra: fmtMoney(120000) },
];

const OPENINGS = [
  { id: "h1", clientId: "aurora", title: "Freelance editor for campaign", status: "Interviewing", tone: "info", waitingOn: "us", due: "2026-12-23", extra: "3 candidates" },
  { id: "h2", clientId: "aurora", title: "Colourist trial review", status: "Trial review", tone: "info", waitingOn: "us", due: "2026-12-22", extra: "2 trials" },
];

const DEALS = [
  { id: "s1", clientId: "aurora", title: "2027 retainer renewal", status: "Proposal sent", tone: "warning", waitingOn: "client", due: "2026-12-28", extra: fmtMoney(1800000) },
  { id: "s2", clientId: "aurora", title: "Add-on: social package", status: "Quote needed", tone: "neutral", waitingOn: "us", due: "2026-12-23", extra: fmtMoney(350000) },
  { id: "s3", clientId: "northwind", title: "Spring campaign", status: "Negotiation", tone: "info", waitingOn: "us", due: "2027-01-05", extra: fmtMoney(900000) },
];

const stamp = (module, list) => list.map((i) => ({ module, ...i }));

export const ALL_ITEMS = [
  ...stamp("projects", PROJECTS),
  ...stamp("finance", INVOICES),
  ...stamp("hiring", OPENINGS),
  ...stamp("sales", DEALS),
];

export const clientById = (id) => CLIENTS.find((c) => c.id === id);
export const byDue = (a, b) => a.due.localeCompare(b.due);
export const isOverdue = (item) => item.waitingOn != null && item.due < TODAY;
export function fmtDateTime(iso) {
  const [date, time] = iso.split("T");
  const [h, min] = time.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  return `${fmtDate(date)}, ${((h + 11) % 12) + 1}:${String(min).padStart(2, "0")} ${ampm}`;
}

// Whole days from TODAY to a date. Negative means it is in the past.
export function daysUntil(iso) {
  const [ay, am, ad] = TODAY.split("-").map(Number);
  const [by, bm, bd] = iso.split("-").map(Number);
  return Math.round((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 86400000);
}
