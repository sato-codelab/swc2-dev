(async function () {
"use strict";
const modules = Object.create(null);
modules.config = (() => {
const APP = Object.freeze({
  name: 'つかうぶん',
  locale: 'ja-JP',
  timeZone: 'Asia/Tokyo',
  currency: 'JPY',
  storageName: 'kurashi-note-ledger-v1',
  schema: 4,
  firstYear: 1900,
  lastYear: 2099,
  maxAmount: 999_999_999,
  maxTransactions: 30_000,
  maxPurchaseGoals: 100,
  maxPurchaseAdjustments: 100,
  maxFileBytes: 16 * 1024 * 1024,
  sourcePage: null,
});

const PALETTE = {
  forest: { label: '深緑', solid: '#25634d', tint: '#e7f1ea' },
  sage: { label: '若草', solid: '#6f946f', tint: '#eaf2e6' },
  amber: { label: '山吹', solid: '#c18135', tint: '#fbefdb' },
  clay: { label: '朱色', solid: '#c16a54', tint: '#f9e9e2' },
  blue: { label: '藍色', solid: '#557b9e', tint: '#e9f0f7' },
  plum: { label: '藤色', solid: '#826b9f', tint: '#efeaf7' },
  aqua: { label: '青緑', solid: '#4e8986', tint: '#e5f1ef' },
  slate: { label: '灰色', solid: '#68746f', tint: '#edf0ed' },
};

const ACCENTS = {
  forest: { label: 'フォレスト', solid: '#1f654d', dark: '#154b3a', soft: '#e8f2eb' },
  ocean: { label: 'オーシャン', solid: '#216479', dark: '#194c5d', soft: '#e5f2f6' },
  violet: { label: 'アメジスト', solid: '#65518c', dark: '#49376d', soft: '#f0ebf7' },
};

const CATEGORIES = [
  { id: 'food', name: '食費', type: 'expense', icon: 'utensils', color: 'sage' },
  { id: 'housing', name: '住居費', type: 'expense', icon: 'house', color: 'forest' },
  { id: 'utility', name: '光熱・通信', type: 'expense', icon: 'bolt', color: 'amber' },
  { id: 'daily', name: '日用品', type: 'expense', icon: 'basket', color: 'clay' },
  { id: 'fun', name: '趣味・交際', type: 'expense', icon: 'sparkles', color: 'plum' },
  { id: 'transport', name: '交通費', type: 'expense', icon: 'train', color: 'blue' },
  { id: 'health', name: '医療・健康', type: 'expense', icon: 'heart', color: 'aqua' },
  { id: 'other', name: 'その他の支出', type: 'expense', icon: 'tag', color: 'slate' },
  { id: 'salary', name: '給与', type: 'income', icon: 'briefcase', color: 'forest' },
  { id: 'side', name: '副収入', type: 'income', icon: 'sparkles', color: 'amber' },
  { id: 'other-income', name: 'その他の収入', type: 'income', icon: 'tag', color: 'blue' },
];

const ACCOUNT_TYPES = {
  bank: { label: '銀行口座', icon: 'bank', color: 'forest' },
  cash: { label: '現金', icon: 'wallet', color: 'amber' },
  card: { label: 'クレジットカード', icon: 'card', color: 'plum' },
  ewallet: { label: '電子マネー', icon: 'phone', color: 'blue' },
  other: { label: 'その他', icon: 'coins', color: 'slate' },
};

const ACCOUNTS = [
  { id: 'bank', name: 'メイン口座', type: 'bank', opening: 0, color: 'forest' },
  { id: 'cash', name: '現金', type: 'cash', opening: 0, color: 'amber' },
  { id: 'card', name: 'クレジットカード', type: 'card', opening: 0, color: 'plum' },
];

const KINDS = { expense: '支出', income: '収入', transfer: '振替', refund: '返金' };
const FREQUENCIES = { monthly: '毎月', weekly: '毎週', yearly: '毎年' };
const CATEGORY_ICONS = ['tag', 'utensils', 'house', 'bolt', 'basket', 'sparkles', 'train', 'heart', 'briefcase', 'graduation', 'coffee', 'gift', 'phone', 'leaf', 'pet', 'coins'];

const NAVIGATION = [
  { id: 'dashboard', name: 'ホーム', icon: 'dashboard' },
  { id: 'shifts', name: 'バイト', icon: 'calendar' },
  { id: 'spending', name: '支出', icon: 'wallet' },
  { id: 'cards', name: 'カード', icon: 'card' },
  { id: 'purchase', name: '欲しいもの', icon: 'gift' },
  { id: 'ledger', name: '家計簿', icon: 'list' },
  { id: 'transactions', name: '取引一覧', icon: 'list' },
  { id: 'budgets', name: '予算管理', icon: 'target' },
  { id: 'reports', name: 'レポート', icon: 'chart' },
  { id: 'accounts', name: '口座管理', icon: 'wallet' },
  { id: 'recurring', name: '定期取引', icon: 'repeat' },
  { id: 'settings', name: '設定', icon: 'settings' },
];

return { APP, PALETTE, ACCENTS, CATEGORIES, ACCOUNT_TYPES, ACCOUNTS, KINDS, FREQUENCIES, CATEGORY_ICONS, NAVIGATION };
})();
modules.icons = (() => {
const symbols = {
  dashboard: '<rect x="3" y="3" width="7" height="7" rx="1.3"/><rect x="14" y="3" width="7" height="7" rx="1.3"/><rect x="3" y="14" width="7" height="7" rx="1.3"/><rect x="14" y="14" width="7" height="7" rx="1.3"/>',
  list: '<path d="M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>',
  chart: '<path d="M3 3v17h18M8 16v-5m5 5V7m5 9V4"/>',
  wallet: '<path d="M20 7V5a2 2 0 0 0-2-2H6a3 3 0 0 0 0 6h14a1 1 0 0 1 1 1v9a2 2 0 0 1-2 2H6a3 3 0 0 1-3-3V6m18 7h-5a2 2 0 0 0 0 4h5"/>',
  repeat: '<path d="m17 2 4 4-4 4m4-4H7a4 4 0 0 0-4 4v1m4 11-4-4 4-4m-4 4h14a4 4 0 0 0 4-4v-1"/>',
  settings: '<path d="m10 3-.6 2.3-2 .9-2.1-.9-2 3.4 1.7 1.6v2.4l-1.7 1.6 2 3.4 2.1-.9 2 .9.6 2.3h4l.6-2.3 2-.9 2.1.9 2-3.4-1.7-1.6v-2.4l1.7-1.6-2-3.4-2.1.9-2-.9L14 3z"/><circle cx="12" cy="11.5" r="3"/>',
  shield: '<path d="M12 2.7c2.3 1.7 5 2.7 8 3v5.6c0 4.5-3 7.7-8 10-5-2.3-8-5.5-8-10V5.7c3-.3 5.7-1.3 8-3Z"/><path d="m8.5 12 2.2 2.2 4.8-4.8"/>',
  eye: '<path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.6"/>',
  'eye-off': '<path d="m3 3 18 18M10 6.2a11 11 0 0 1 2-.2c6.4 0 10 6 10 6a16 16 0 0 1-3.1 3.4M6.2 7.7A16 16 0 0 0 2 12s3.6 6 10 6a10 10 0 0 0 4.1-.9M10 10a2.8 2.8 0 0 0 4 4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2"/>',
  left: '<path d="m14.5 6-6 6 6 6"/>',
  right: '<path d="m9.5 6 6 6-6 6"/>',
  up: '<path d="m6 14.5 6-6 6 6"/>',
  down: '<path d="m6 9.5 6 6 6-6"/>',
  'arrow-in': '<path d="m18 6-12 12m0-8v8h8"/>',
  'arrow-out': '<path d="M6 18 18 6m-8 0h8v8"/>',
  transfer: '<path d="M3 8h17m-4-4 4 4-4 4m5 4H4m4-4-4 4 4 4"/>',
  equal: '<path d="M5 9h14M5 15h14"/>',
  utensils: '<path d="M4 3v5a3 3 0 0 0 6 0V3M7 3v18m13 0V3c-3 1.4-5 4.6-5 8v3h5"/>',
  house: '<path d="m2.5 10.5 9.5-8 9.5 8M5 9v11h14V9m-9 11v-6h4v6"/>',
  bolt: '<path d="m13.5 2.5-9 11H11l-.5 8 9-11H13l.5-8Z"/>',
  basket: '<path d="m8 4-4 7m12-7 4 7M3 11h18l-1.8 8a2 2 0 0 1-2 1.5H6.8a2 2 0 0 1-2-1.5L3 11Zm6 4 .5 2.5m5.5-2.5-.5 2.5"/>',
  sparkles: '<path d="M9 3c.6 4.3 1.7 5.4 6 6-4.3.6-5.4 1.7-6 6-.6-4.3-1.7-5.4-6-6 4.3-.6 5.4-1.7 6-6Zm9 10v8m-4-4h8m-3-14v4m-2-2h4"/>',
  train: '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14m-7-8v8m-4 6-3 4m11-4 3 4M8.5 14h.1m6.8 0h.1"/>',
  heart: '<path d="M12 20.4 4.5 13A5.4 5.4 0 0 1 12 5.2a5.4 5.4 0 0 1 7.5 7.8L12 20.4Z"/>',
  tag: '<path d="M3 3h7.5a2 2 0 0 1 1.4.6l8.5 8.5a2 2 0 0 1 0 2.8l-5.5 5.5a2 2 0 0 1-2.8 0l-8.5-8.5a2 2 0 0 1-.6-1.4V3Z"/><circle cx="7.8" cy="7.8" r="1.1"/>',
  briefcase: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18m-9-1v3"/>',
  bank: '<path d="m3 8 9-5 9 5H3Zm1 11h16m-17 2h18M6 11v5m6-5v5m6-5v5"/>',
  card: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M3 10h18M6 15h4"/>',
  phone: '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M11 5.5h2m-2 13h2"/>',
  coins: '<ellipse cx="9" cy="6" rx="6" ry="3"/><path d="M3 6v8c0 1.7 2.7 3 6 3m6-11v3M3 10c0 1.7 2.7 3 6 3"/><circle cx="16" cy="15.5" r="5.5"/>',
  graduation: '<path d="m2 9 10-5 10 5-10 5-10-5Zm4 2v5a9 9 0 0 0 12 0v-5m4-2v7"/>',
  coffee: '<path d="M4 8h12v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Zm12 0h2a3 3 0 0 1 0 6h-2M3 21h18M8 3v2m4-2v2"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8m-7-4v12m0-12H8a2.5 2.5 0 1 1 2.5-2.5L12 8Zm0 0h4a2.5 2.5 0 1 0-2.5-2.5L12 8Z"/>',
  leaf: '<path d="M4 20c2.6-4.1 5.8-7.4 10.5-10M6 17C2.8 7.7 11 5 20 4c.3 9-3.7 16.5-14 13Z"/>',
  pet: '<ellipse cx="5" cy="9" rx="1.8" ry="2.4" transform="rotate(-26 5 9)"/><ellipse cx="9.5" cy="5.8" rx="1.8" ry="2.4" transform="rotate(-12 9.5 5.8)"/><ellipse cx="14.5" cy="5.8" rx="1.8" ry="2.4" transform="rotate(12 14.5 5.8)"/><ellipse cx="19" cy="9" rx="1.8" ry="2.4" transform="rotate(26 19 9)"/><path d="M12 12c-2.3 0-3 2-5 3.8-2.8 2.5-.6 5.4 2.4 4.3a6.8 6.8 0 0 1 5.2 0c3 1.1 5.2-1.8 2.4-4.3-2-1.8-2.7-3.8-5-3.8Z"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v3"/>',
  flask: '<path d="M8 3h8m-6 0v6l-5.8 9a2 2 0 0 0 1.7 3h12.2a2 2 0 0 0 1.7-3L14 9V3M7 14h10"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.2 15.2 4.8 4.8"/>',
  filter: '<path d="M3 5h18l-7 8v5l-4 2v-7L3 5Z"/>',
  more: '<circle cx="5" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.5" fill="currentColor" stroke="none"/>',
  edit: '<path d="m14.5 5.5 4 4m-15 11 1-5 12-12a2.8 2.8 0 1 1 4 4l-12 12-5 1Z"/>',
  duplicate: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 4H6a2 2 0 0 0-2 2v10"/>',
  trash: '<path d="M3.5 6h17m-11-3h5m-9 3 1 13a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2l1-13M10 10v6m4-6v6"/>',
  download: '<path d="M12 3v12m-4-4 4 4 4-4M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
  upload: '<path d="M12 15V3m-4 4 4-4 4 4M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
  check: '<path d="m4.5 12.5 5 5 10-11"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="7.8" r="1" fill="currentColor" stroke="none"/>',
  archive: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9m-9 4h4"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  key: '<path d="M14.2 12.8a5.3 5.3 0 1 0-3-3L3.5 17.5v3h3l2-2v-2h2l3.7-3.7Z"/><circle cx="16.5" cy="7.5" r="1" fill="currentColor" stroke="none"/>',
  file: '<path d="M6 2.5h8l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20V2.5Zm8 0V7h4m-9 5h6m-6 4h6"/>',
  palette: '<path d="M21 11.1A9 9 0 1 0 12 21a2 2 0 0 0 1.4-3.4 1.8 1.8 0 0 1 1.3-3.1h2.8a3.5 3.5 0 0 0 3.5-3.4Z"/><path d="M7.5 12h.1M10 7.5h.1m5 0h.1m3 3.5h.1" stroke-width="2.5"/>',
  'pie-chart': '<path d="M11 3a9 9 0 1 0 10 10H11V3Zm4 0v6h6a8 8 0 0 0-6-6Z"/>',
  inbox: '<path d="M3 13l3.2-8h11.6l3.2 8v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0h5l1.4 3h5.2l1.4-3h5"/>',
  moon: '<path d="M19.7 15.2A8.8 8.8 0 0 1 9 4.3a8.8 8.8 0 1 0 10.7 10.9Z"/>',
};

function icon(name, size = 20) {
  const symbol = Object.hasOwn(symbols, name) ? symbols[name] : symbols.tag;
  return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${symbol}</svg>`;
}

return { icon };
})();
modules.ledger = (() => {
const { APP, ACCENTS, ACCOUNTS, ACCOUNT_TYPES, CATEGORIES, CATEGORY_ICONS, FREQUENCIES, KINDS, PALETTE } = modules.config;

const DAY = 86_400_000;
const ID = /^[a-zA-Z0-9_-]{1,72}$/;
const ISO = /^(\d{4})-(\d{2})-(\d{2})$/;
const MONTH = /^(\d{4})-(0[1-9]|1[0-2])$/;
const PLAN_AMOUNTS = ['income', 'fixed', 'living', 'saving', 'available'];
const own = (dict, key) => typeof key === 'string' && Object.hasOwn(dict, key);
const list = (value, limit) => Array.isArray(value) && value.length <= limit;
const goodText = (value, max, required = false) => typeof value === 'string' && value.length <= max && (!required || value.trim().length > 0);
const goodId = value => typeof value === 'string' && ID.test(value);
const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const goodAmount = (amount, min = 1) => Number.isSafeInteger(amount) && amount >= min && amount <= APP.maxAmount;
const isoTime = date => Date.parse(date + 'T00:00:00Z');

function todayISO(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en', {
    timeZone: APP.timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(now);
  const get = part => parts.find(item => item.type === part).value;
  return `${get('year')}-${get('month')}-${get('day')}`;
}

function validDate(value) {
  if (typeof value !== 'string' || !ISO.test(value)) return false;
  const year = Number(value.slice(0, 4));
  const time = isoTime(value);
  return year >= APP.firstYear && year <= APP.lastYear && Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value;
}

function validMonth(value) {
  return typeof value === 'string' && MONTH.test(value) && validDate(value + '-01');
}

function shiftMonth(month, delta) {
  const [year, number] = month.split('-').map(Number);
  return new Date(Date.UTC(year, number - 1 + delta, 1)).toISOString().slice(0, 7);
}

function monthEnd(month) {
  return new Date(isoTime(shiftMonth(month, 1) + '-01') - DAY).toISOString().slice(0, 10);
}

function recentMonths(month, count) {
  return Array.from({ length: count }, (_, index) => shiftMonth(month, index + 1 - count));
}

function inputAmount(input, signed = false) {
  const value = String(input).normalize('NFKC').trim().replace(/^¥/, '').replaceAll('−', '-');
  if (!/^-?(?:\d{1,9}|\d{1,3}(?:,\d{3}){1,2})$/.test(value)) return null;
  const amount = Number(value.replaceAll(',', ''));
  return goodAmount(amount, signed ? -APP.maxAmount : 1) ? amount : null;
}

function parseTags(input) {
  return [...new Set(input.split(/[,、，]/u).map(tag => tag.trim()).filter(Boolean))];
}

const timeMinutes = time => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
const goodTime = time => typeof time === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(time);
const integerBetween = (value, min, max) => Number.isInteger(value) && value >= min && value <= max;

function newStudentPlan() {
  return {
    job: null, shifts: [], bills: [],
    quick: [
      { id: 'quick-drink', name: '飲み物', amount: 150 },
      { id: 'quick-lunch', name: '昼ごはん', amount: 500 },
      { id: 'quick-travel', name: '交通費', amount: 300 },
    ],
  };
}

function shiftHours(shift) {
  const start = timeMinutes(shift.start);
  const endTime = timeMinutes(shift.end);
  const end = endTime < start ? endTime + 1440 : endTime;
  let breakStart = shift.breakStart ? timeMinutes(shift.breakStart) : start;
  if (breakStart < start) breakStart += 1440;
  return { start, end, breakStart, breakEnd: breakStart + shift.breakMinutes };
}

function validShift(shift) {
  if (!validDate(shift.date) || !goodTime(shift.start) || !goodTime(shift.end) || shift.start === shift.end
    || !integerBetween(shift.breakMinutes, 0, 1438) || (shift.breakMinutes > 0 && !goodTime(shift.breakStart))) return false;
  const { start, end, breakStart, breakEnd } = shiftHours(shift);
  return breakStart >= start && breakEnd <= end && end - start > shift.breakMinutes;
}

function shiftPay(shift, job) {
  const { start, end, breakStart, breakEnd } = shiftHours(shift);
  const nightOverlap = (a, b) => [[0, 300], [1320, 1740], [2760, 2880]]
    .reduce((minutes, [left, right]) => minutes + Math.max(0, Math.min(b, right) - Math.max(a, left)), 0);
  const minutes = end - start - shift.breakMinutes;
  const night = nightOverlap(start, end) - nightOverlap(breakStart, breakEnd);
  const rate = job.nightRate ?? job.rate * 1.25;
  return { minutes, night, amount: Math.round(((minutes - night) * job.rate + night * rate) / 60) };
}

function payrollDate(date, job) {
  const workMonth = date.slice(0, 7);
  const cutoff = Math.min(job.cutoff, Number(monthEnd(workMonth).slice(8)));
  const cycle = Number(date.slice(8)) > cutoff ? shiftMonth(workMonth, 1) : workMonth;
  const closeDay = Math.min(job.cutoff, Number(monthEnd(cycle).slice(8)));
  const payDay = Math.min(job.payDay, Number(monthEnd(cycle).slice(8)));
  const payMonth = job.nextMonth || payDay < closeDay ? shiftMonth(cycle, 1) : cycle;
  return payMonth + '-' + String(Math.min(job.payDay, Number(monthEnd(payMonth).slice(8)))).padStart(2, '0');
}

function paydays(student) {
  if (!student.job) return [];
  const work = new Map();
  for (const shift of student.shifts) {
    const date = payrollDate(shift.date, student.job);
    const row = work.get(date) ?? { date, amount: 0, minutes: 0, count: 0 };
    const pay = shiftPay(shift, student.job);
    row.amount += pay.amount;
    row.minutes += pay.minutes;
    row.count++;
    work.set(date, row);
  }
  return [...work.values()].sort((a, b) => a.date.localeCompare(b.date));
}

function validateStudent(raw, invalid) {
  if (!isRecord(raw)) invalid('バイトや支払いのデータを読み込めません。');
  const job = raw.job;
  if (job !== null && (!isRecord(job) || !goodText(job.name, 36, true) || !integerBetween(job.rate, 1, 99999)
    || (job.nightRate !== null && !integerBetween(job.nightRate, 1, 99999)) || !integerBetween(job.cutoff, 1, 31)
    || !integerBetween(job.payDay, 1, 31) || typeof job.nextMonth !== 'boolean')) invalid('バイトの設定を確認してください。');
  function readRows(rows, max, check, fields, message) {
    if (!list(rows, max)) invalid(message);
    const ids = new Set();
    return rows.map(row => {
      if (!isRecord(row) || !goodId(row.id) || ids.has(row.id) || !check(row)) invalid(message);
      ids.add(row.id);
      return { id: row.id, ...Object.fromEntries(fields.map(field => [field, row[field]])) };
    });
  }
  const shifts = readRows(raw.shifts, 5000, row => typeof row.breakStart === 'string'
    && (row.breakMinutes > 0 || row.breakStart === '') && validShift(row),
  ['date', 'start', 'end', 'breakStart', 'breakMinutes'], 'シフトの日付・時間・休憩を確認してください。');
  if (!job && shifts.length) invalid('先にバイトの時給と給料日を設定してください。');
  const blocks = shifts.map(row => {
    const day = isoTime(row.date) / 60000;
    const { start, end } = shiftHours(row);
    return { start: day + start, end: day + end };
  }).sort((a, b) => a.start - b.start);
  if (blocks.some((row, index) => index > 0 && blocks[index - 1].end > row.start)) invalid('重なっているシフトがあります。');
  const bills = readRows(raw.bills, 3000, row => goodText(row.name, 36, true) && validDate(row.date)
    && goodAmount(row.amount) && typeof row.paid === 'boolean', ['name', 'date', 'amount', 'paid'], 'カードの支払い内容を確認してください。');
  const quick = readRows(raw.quick, 6, row => goodText(row.name, 24, true) && goodAmount(row.amount),
    ['name', 'amount'], 'クイック追加の名前と金額を確認してください。');
  return { job: job && { name: job.name, rate: job.rate, nightRate: job.nightRate, cutoff: job.cutoff, payDay: job.payDay, nextMonth: job.nextMonth }, shifts, bills, quick };
}

function newLedger() {
  return {
    version: APP.schema,
    title: APP.name,
    preferences: { accent: 'forest', startView: 'dashboard' },
    categories: CATEGORIES.map(item => ({ ...item, archived: false })),
    accounts: ACCOUNTS.map(item => ({ ...item, archived: false })),
    transactions: [],
    budgets: [],
    purchasePlan: null,
    purchaseGoals: [],
    purchaseAdjustments: [],
    student: newStudentPlan(),
    rules: [],
    skipped: [],
  };
}

function validateLedger(raw) {
  if (!isRecord(raw) || ![1, 2, 3, APP.schema].includes(raw.version)) throw new Error('対応していない家計簿データの形式です。');
  const invalid = message => { throw new Error(message); };
  if (!goodText(raw.title, 32, true) || !isRecord(raw.preferences) || !own(ACCENTS, raw.preferences.accent)
    || !['dashboard', 'transactions', 'purchase', 'shifts', 'spending', 'cards', 'ledger'].includes(raw.preferences.startView)) {
    invalid('家計簿の設定を読み込めません。');
  }
  if (!list(raw.categories, 250) || !list(raw.accounts, 100) || !list(raw.transactions, APP.maxTransactions)
    || !list(raw.budgets, 30_000) || !list(raw.rules, 300) || !list(raw.skipped, 30_000)) {
    invalid('家計簿データの構成または件数に問題があります。');
  }

  function names(items, check, fields, message) {
    const ids = new Set();
    const seenNames = new Set();
    return items.map(item => {
      if (!isRecord(item) || !goodId(item.id) || ids.has(item.id) || !goodText(item.name, 48, true)
        || typeof item.archived !== 'boolean' || !own(PALETTE, item.color) || !check(item)) invalid(message);
      const scope = fields.includes('icon') ? item.type + '/' : '';
      const normalizedName = scope + item.name.normalize('NFKC').toLowerCase();
      if (seenNames.has(normalizedName)) invalid(message);
      seenNames.add(normalizedName);
      ids.add(item.id);
      return Object.fromEntries(fields.map(field => [field, item[field]]));
    });
  }
  const categories = names(raw.categories, item => ['expense', 'income'].includes(item.type) && CATEGORY_ICONS.includes(item.icon),
    ['id', 'name', 'archived', 'type', 'color', 'icon'], 'カテゴリの形式に問題があります。');
  const accounts = names(raw.accounts, item => own(ACCOUNT_TYPES, item.type) && goodAmount(item.opening, -APP.maxAmount),
    ['id', 'name', 'archived', 'type', 'color', 'opening'], '口座の形式に問題があります。');
  const categoryMap = new Map(categories.map(item => [item.id, item]));
  const accountIds = new Set(accounts.map(item => item.id));
  const keyValid = key => typeof key === 'string' && goodId(key.split('/')[0]) && key.split('/').length === 2 && validDate(key.split('/')[1]);
  function movement(row) {
    if (!isRecord(row) || !goodId(row.id) || !own(KINDS, row.kind) || !goodAmount(row.amount)
      || !accountIds.has(row.account) || !goodText(row.title, 80) || !goodText(row.note, 500)
      || !list(row.tags, 12) || !row.tags.every(tag => goodText(tag, 24, true))) return false;
    if (row.kind === 'transfer') return accountIds.has(row.to) && row.to !== row.account && row.category === '';
    return row.to === '' && categoryMap.get(row.category)?.type === (row.kind === 'income' ? 'income' : 'expense');
  }
  function movementFields(row) {
    return {
      id: row.id, kind: row.kind, amount: row.amount, title: row.title, note: row.note,
      account: row.account, to: row.to, category: row.category, tags: [...new Set(row.tags)],
    };
  }

  const transactionIds = new Set();
  const recordedKeys = new Set();
  const transactions = raw.transactions.map(row => {
    if (!movement(row) || !validDate(row.date) || transactionIds.has(row.id)
      || (row.scheduledKey !== '' && (!keyValid(row.scheduledKey) || recordedKeys.has(row.scheduledKey)))) {
      invalid('取引データの形式に問題があります。');
    }
    transactionIds.add(row.id);
    if (row.scheduledKey) recordedKeys.add(row.scheduledKey);
    return { ...movementFields(row), date: row.date, scheduledKey: row.scheduledKey };
  });
  const budgetKeys = new Set();
  const budgets = raw.budgets.map(row => {
    if (!isRecord(row) || !validMonth(row.month) || !goodAmount(row.amount)
      || (row.category !== '' && categoryMap.get(row.category)?.type !== 'expense')
      || budgetKeys.has(row.month + '/' + row.category)) invalid('予算の形式に問題があります。');
    budgetKeys.add(row.month + '/' + row.category);
    return { month: row.month, category: row.category, amount: row.amount };
  });
  let purchasePlan = null;
  let purchaseGoals = [];
  if (raw.version >= 2) {
    if (raw.purchasePlan !== null) {
      const plan = raw.purchasePlan;
      if (!isRecord(plan) || !validMonth(plan.baseMonth) || !PLAN_AMOUNTS.every(key => goodAmount(plan[key], 0))) {
        invalid('購入予算の形式に問題があります。');
      }
      if (raw.version === APP.schema && typeof plan.linkStudent !== 'boolean') invalid('購入予算の設定を確認してください。');
      purchasePlan = { baseMonth: plan.baseMonth, ...Object.fromEntries(PLAN_AMOUNTS.map(key => [key, plan[key]])),
        linkStudent: raw.version === APP.schema && plan.linkStudent };
    }
    if (!list(raw.purchaseGoals, APP.maxPurchaseGoals)) invalid('購入目標の件数または形式に問題があります。');
    const goalIds = new Set();
    purchaseGoals = raw.purchaseGoals.map(row => {
      if (!isRecord(row) || !goodId(row.id) || goalIds.has(row.id) || !goodText(row.name, 48, true) || !goodAmount(row.amount)) {
        invalid('購入目標の形式に問題があります。');
      }
      goalIds.add(row.id);
      return { id: row.id, name: row.name, amount: row.amount };
    });
  }
  const adjustmentIds = new Set();
  const savedAdjustments = raw.version >= 3 ? raw.purchaseAdjustments : [];
  if (!list(savedAdjustments, APP.maxPurchaseAdjustments)) invalid('仮収支の件数または形式に問題があります。');
  const purchaseAdjustments = savedAdjustments.map(row => {
    if (!isRecord(row) || !goodId(row.id) || adjustmentIds.has(row.id) || !goodText(row.name, 48, true)
      || !validMonth(row.month) || !['income', 'expense'].includes(row.kind) || !goodAmount(row.amount)) {
      invalid('仮収支の形式に問題があります。');
    }
    adjustmentIds.add(row.id);
    return { id: row.id, name: row.name, month: row.month, kind: row.kind, amount: row.amount };
  });
  const ruleIds = new Set();
  const rules = raw.rules.map(row => {
    if (!movement(row) || !goodText(row.title, 80, true) || !validDate(row.start) || !own(FREQUENCIES, row.frequency)
      || (row.end !== '' && (!validDate(row.end) || row.end < row.start))
      || typeof row.paused !== 'boolean' || ruleIds.has(row.id)) invalid('定期取引の形式に問題があります。');
    ruleIds.add(row.id);
    return { ...movementFields(row), start: row.start, end: row.end, paused: row.paused, frequency: row.frequency };
  });
  const skipped = new Set();
  for (const key of raw.skipped) {
    if (!keyValid(key) || skipped.has(key) || recordedKeys.has(key)) invalid('定期取引の記録状態に問題があります。');
    skipped.add(key);
  }
  return {
    version: APP.schema, title: raw.title,
    preferences: { accent: raw.preferences.accent, startView: raw.preferences.startView },
    categories, accounts, transactions, budgets, purchasePlan, purchaseGoals, purchaseAdjustments,
    student: raw.version === APP.schema ? validateStudent(raw.student, invalid) : newStudentPlan(), rules, skipped: [...skipped],
  };
}

function maps(ledger) {
  return {
    categories: new Map(ledger.categories.map(item => [item.id, item])),
    accounts: new Map(ledger.accounts.map(item => [item.id, item])),
  };
}

function monthTotals(transactions, month) {
  let income = 0;
  let grossExpense = 0;
  let refunds = 0;
  const byCategory = new Map();
  for (const row of transactions) {
    if (!row.date.startsWith(month) || row.kind === 'transfer') continue;
    if (row.kind === 'income') {
      income += row.amount;
      continue;
    }
    const refund = row.kind === 'refund';
    if (refund) refunds += row.amount;
    else grossExpense += row.amount;
    byCategory.set(row.category, (byCategory.get(row.category) || 0) + (refund ? -row.amount : row.amount));
  }
  const expense = grossExpense - refunds;
  return { income, expense, net: income - expense, grossExpense, refunds, byCategory };
}

function balances(ledger, upTo) {
  const values = new Map(ledger.accounts.map(account => [account.id, account.opening]));
  for (const row of ledger.transactions) {
    if (row.date > upTo) continue;
    const direction = row.kind === 'income' || row.kind === 'refund' ? 1 : -1;
    values.set(row.account, values.get(row.account) + direction * row.amount);
    if (row.kind === 'transfer') values.set(row.to, values.get(row.to) + row.amount);
  }
  return values;
}

function budgetStatus(ledger, month, totals) {
  const items = ledger.budgets.filter(row => row.month === month);
  const explicit = items.find(row => row.category === '');
  const categories = items.filter(row => row.category !== '').map(row => ({
    ...row, used: totals.byCategory.get(row.category) ?? 0,
  }));
  const amount = explicit?.amount ?? categories.reduce((sum, row) => sum + row.amount, 0);
  return { amount, used: totals.expense, explicit: explicit?.amount ?? null, categories };
}

function purchaseForecast(ledger, month, adjustments = [], today = month + '-01') {
  const plan = ledger.purchasePlan;
  const monthly = plan ? plan.income - plan.fixed - plan.living - plan.saving : 0;
  const stale = Boolean(plan && plan.baseMonth !== month);
  const status = !plan ? 'unset' : stale ? 'stale' : monthly > 0 ? 'out-of-range' : 'shortfall';
  const goals = ledger.purchaseGoals.map(goal => ({ ...goal, month: null, status }));
  if (!plan || stale || !goals.length) return { monthly, stale, goals };

  if (!list(adjustments, APP.maxPurchaseAdjustments)) throw new Error('仮の収支の件数を確認してください。');
  const monthIndex = value => Number(value.slice(0, 4)) * 12 + Number(value.slice(5)) - 1;
  const startMonth = monthIndex(month);
  const deposits = new Map();
  let lastAdjustmentMonth = startMonth;
  function addFlow(value, change) {
    const index = monthIndex(value);
    deposits.set(index, (deposits.get(index) ?? 0) + change);
    lastAdjustmentMonth = Math.max(lastAdjustmentMonth, index);
  }
  for (const row of adjustments) {
    if (!isRecord(row) || !validMonth(row.month) || row.month < month || !goodAmount(row.amount)
      || (row.kind !== 'income' && row.kind !== 'expense')) continue;
    addFlow(row.month, row.kind === 'income' ? row.amount : -row.amount);
  }
  if (plan.linkStudent) {
    for (const pay of paydays(ledger.student)) {
      const payMonth = pay.date.slice(0, 7);
      if (pay.date > today && payMonth >= month && validMonth(payMonth)) addFlow(payMonth, pay.amount);
    }
    for (const bill of ledger.student.bills) {
      if (!bill.paid) addFlow(bill.date.startsWith(month) || bill.date < today ? month : bill.date.slice(0, 7), -bill.amount);
    }
  }

  const finalMonth = monthly > 0 ? (APP.lastYear + 1) * 12 - 1 : lastAdjustmentMonth;
  const monthlyDeposit = plan.linkStudent ? monthly : Math.max(0, monthly);
  let available = plan.available;
  let nextGoal = 0;
  for (let index = startMonth; index <= finalMonth && nextGoal < goals.length; index++) {
    // The opening amount already includes this month's budget.
    if (index > startMonth) available += monthlyDeposit;
    available += deposits.get(index) ?? 0;
    if (available < goals[nextGoal].amount) continue;
    const purchaseMonth = shiftMonth(month, index - startMonth);
    while (nextGoal < goals.length && available >= goals[nextGoal].amount) {
      const goal = goals[nextGoal++];
      available -= goal.amount;
      goal.month = purchaseMonth;
      goal.status = 'scheduled';
    }
  }
  return { monthly, stale, goals };
}

function dueDates(rule, month) {
  const first = month + '-01';
  const last = monthEnd(month);
  if (rule.start > last || (rule.end && rule.end < first)) return [];
  const candidates = [];
  if (rule.frequency === 'weekly') {
    const offset = Math.max(0, Math.ceil((isoTime(first) - isoTime(rule.start)) / (7 * DAY)));
    for (let time = isoTime(rule.start) + offset * 7 * DAY; time <= isoTime(last); time += 7 * DAY) {
      candidates.push(new Date(time).toISOString().slice(0, 10));
    }
  } else if (rule.frequency === 'monthly' || rule.start.slice(5, 7) === month.slice(5, 7)) {
    const day = Math.min(Number(rule.start.slice(8)), Number(last.slice(8)));
    candidates.push(month + '-' + String(day).padStart(2, '0'));
  }
  return candidates.filter(date => date >= rule.start && (!rule.end || date <= rule.end));
}

function scheduledRows(ledger, month, today) {
  const recorded = new Set(ledger.transactions.map(row => row.scheduledKey).filter(Boolean));
  const skipped = new Set(ledger.skipped);
  const refs = maps(ledger);
  return ledger.rules.flatMap(rule => dueDates(rule, month).map(date => {
    const key = rule.id + '/' + date;
    const inactive = refs.accounts.get(rule.account)?.archived || refs.accounts.get(rule.to)?.archived || refs.categories.get(rule.category)?.archived;
    let status = 'due';
    if (recorded.has(key)) status = 'recorded';
    else if (skipped.has(key)) status = 'skipped';
    else if (rule.paused || inactive) status = 'paused';
    else if (date > today) status = 'upcoming';
    return { key, rule, date, status };
  })).sort((a, b) => a.date.localeCompare(b.date) || a.rule.title.localeCompare(b.rule.title, APP.locale));
}

function transactionFromSchedule(item, id) {
  const { kind, amount, title, note, account, to, category, tags } = item.rule;
  return { id, kind, amount, title, note, account, to, category, tags, date: item.date, scheduledKey: item.key };
}

return { todayISO, validDate, validMonth, shiftMonth, monthEnd, recentMonths, inputAmount, parseTags, newLedger, validateLedger, maps, monthTotals, balances, budgetStatus, purchaseForecast, dueDates, scheduledRows, transactionFromSchedule, shiftHours, validShift, shiftPay, payrollDate, paydays };
})();
modules.sample = (() => {
const { newLedger, shiftMonth, monthEnd } = modules.ledger;

function sampleLedger(today) {
  const data = newLedger();
  const current = today.slice(0, 7);
  const day = Number(today.slice(8));
  const bank = data.accounts.find(row => row.id === 'bank' && row.type === 'bank');
  const cash = data.accounts.find(row => row.id === 'cash' && row.type === 'cash');
  const card = data.accounts.find(row => row.id === 'card' && row.type === 'card');
  const expected = { food: 'expense', housing: 'expense', utility: 'expense', daily: 'expense',
    fun: 'expense', transport: 'expense', health: 'expense', other: 'expense', salary: 'income', side: 'income' };
  if (!bank || !cash || !card || !Object.entries(expected).every(([id, type]) =>
    data.categories.some(row => row.id === id && row.type === type))) return data;
  cash.opening = 15_000;
  let counter = 0;
  function add(month, date, kind, category, title, amount, account = 'card', to = '') {
    const max = month === current ? day : Number(monthEnd(month).slice(8));
    const clamped = Math.max(1, Math.min(date, max));
    data.transactions.push({
      id: 'sample-' + String(++counter).padStart(3, '0'), date: month + '-' + String(clamped).padStart(2, '0'),
      kind, category, title, amount, account, to, note: '', tags: [], scheduledKey: '',
    });
  }
  const past = [
    [59_400, 43_800], [62_000, 40_600], [77_800, 54_300], [68_000, 50_500], [75_000, 57_200],
  ];
  for (const [index, [income, expense]] of past.entries()) {
    const month = shiftMonth(current, index - past.length);
    add(month, 15, 'income', 'salary', 'バイト代', income, 'bank');
    add(month, 1, 'expense', 'housing', '家に入れる生活費', 18_000, 'bank');
    add(month, 12, 'expense', 'food', '学食・外食', 12_000 + index * 400);
    add(month, 15, 'expense', 'utility', 'スマホ代', 3_600, 'bank');
    add(month, 22, 'expense', 'daily', '生活用品', 3_000);
    add(month, 27, 'expense', 'fun', '趣味・交際費', expense - 36_600 - index * 400);
    add(month, 28, 'transfer', '', 'カード引き落とし', 13_000, 'bank', 'card');
  }
  add(current, 1, 'expense', 'housing', '家に入れる生活費', 18_000, 'bank');
  add(current, 3, 'expense', 'food', '学食まとめ', 2_340, 'cash');
  add(current, 4, 'expense', 'transport', '通学定期', 5_710);
  add(current, 7, 'expense', 'daily', 'ドラッグストア', 1_760);
  add(current, 9, 'expense', 'utility', 'スマホ代', 3_600, 'bank');
  add(current, 12, 'expense', 'fun', 'サークルの食事会', 3_380);
  add(current, 15, 'income', 'salary', 'バイト代', 64_000, 'bank');
  add(current, Math.max(1, day - 6), 'expense', 'transport', '交通系ICチャージ', 1_500, 'cash');
  add(current, Math.max(1, day - 4), 'expense', 'fun', '授業の参考書', 2_820);
  add(current, Math.max(1, day - 1), 'expense', 'food', '昼ごはん', 780, 'cash');

  // Set the starting balance so the illustrative final balance is consistent with every movement.
  const net = data.transactions.reduce((sum, row) => sum + (row.kind === 'income' ? row.amount : row.kind === 'expense' ? -row.amount : 0), 0);
  bank.opening = 150_000 - data.accounts.filter(row => row.id !== bank.id).reduce((sum, row) => sum + row.opening, 0) - net;
  const budgetAmounts = { food: 15_000, housing: 18_000, utility: 4_000, daily: 4_000, fun: 10_000, transport: 8_000, health: 3_000, other: 5_000 };
  data.budgets = [shiftMonth(current, -1), current].flatMap(month =>
    Object.entries(budgetAmounts).map(([category, amount]) => ({ month, category, amount })));
  data.purchasePlan = { baseMonth: current, income: 80_000, fixed: 26_000, living: 29_000, saving: 8_000, available: 18_000, linkStudent: false };
  data.purchaseGoals = [
    { id: 'sample-goal-trip', name: '温泉旅行', amount: 50_000 },
    { id: 'sample-goal-headphones', name: 'ワイヤレスイヤホン', amount: 18_000 },
  ];
  data.rules = [
    { id: 'sample-rule-rent', kind: 'expense', amount: 18_000, title: '家に入れる生活費', note: '', account: 'bank', to: '', category: 'housing', tags: [], start: shiftMonth(current, -5) + '-01', end: '', frequency: 'monthly', paused: false },
  ];
  const rent = data.transactions.find(row => row.date.startsWith(current) && row.category === 'housing');
  rent.scheduledKey = 'sample-rule-rent/' + current + '-01';
  const dateAfter = days => new Date(Date.parse(today + 'T00:00:00Z') + days * 86_400_000).toISOString().slice(0, 10);
  data.student.job = { name: '駅前カフェ', rate: 1200, nightRate: null, cutoff: 31, payDay: 15, nextMonth: true };
  data.student.shifts = [-6, -4, -2, 1, 3, 5, 8].map((offset, index) => ({
    id: 'sample-shift-' + index, date: dateAfter(offset), start: index % 3 === 0 ? '18:00' : '17:00',
    end: index % 3 === 0 ? '23:30' : '21:00', breakStart: index % 3 === 0 ? '20:30' : '',
    breakMinutes: index % 3 === 0 ? 30 : 0,
  }));
  data.student.bills = [
    { id: 'sample-bill-main', name: 'メインカード', date: dateAfter(9), amount: 12_480, paid: false },
    { id: 'sample-bill-sub', name: 'サブカード', date: dateAfter(14), amount: 4_260, paid: false },
  ];
  return data;
}

return { sampleLedger };
})();
modules.csv = (() => {
const { APP, KINDS } = modules.config;
const { inputAmount, parseTags, validDate } = modules.ledger;

const HEADERS = ['日付', '種別', '金額', 'カテゴリ', '口座', '振替先', '内容', 'メモ', 'タグ'];
const ALIASES = {
  date: ['日付', '取引日', 'date'],
  kind: ['種別', '取引種別', 'type', 'kind'],
  amount: ['金額', 'amount'],
  category: ['カテゴリ', 'カテゴリー', 'category'],
  account: ['口座', 'account'],
  to: ['振替先', 'to', 'destination'],
  title: ['内容', '摘要', 'title', 'payee'],
  note: ['メモ', 'note', 'memo'],
  tags: ['タグ', 'tags'],
};
const RISKY_CELL = /^(?:\s*[=+@\-＝＋＠－]|[\t\r\n])/u;
const clean = text => text.trim();
const quoted = value => '"' + value.replaceAll('"', '""') + '"';

function safeCell(value) {
  if (typeof value === 'number') return String(value);
  return quoted(RISKY_CELL.test(value) || value.startsWith("'") ? "'" + value : value);
}

function readCell(value, fromNativeFile) {
  if (fromNativeFile && value.startsWith("'") && (value[1] === "'" || RISKY_CELL.test(value.slice(1)))) return value.slice(1);
  return value;
}

function exportCsv(rows, refs) {
  const body = rows.map(row => [
    row.date, KINDS[row.kind], row.amount, refs.categories.get(row.category)?.name ?? '',
    refs.accounts.get(row.account)?.name ?? '', refs.accounts.get(row.to)?.name ?? '',
    row.title, row.note, row.tags.join(','),
  ].map(safeCell).join(','));
  return '\uFEFF' + [HEADERS.join(','), ...body].join('\r\n') + '\r\n';
}

function readCsv(text) {
  const content = text.replace(/^\uFEFF/u, '');
  const output = [];
  let fields = [];
  let field = '';
  let state = 'start';
  let line = 1;
  let rowLine = 1;
  function finishField() {
    fields.push(field);
    if (fields.length > 64) throw new Error(`${rowLine}行目の列数が多すぎます。`);
    field = '';
    state = 'start';
  }
  function finishRow() {
    finishField();
    if (fields.some(value => value.trim())) output.push({ fields, line: rowLine });
    if (output.length > APP.maxTransactions + 1) throw new Error('CSVの取引件数が上限を超えています。');
    fields = [];
  }
  for (let index = 0; index < content.length; index++) {
    const character = content[index];
    if (state === 'quoted') {
      if (character === '"' && content[index + 1] === '"') {
        field += '"';
        index++;
      } else if (character === '"') state = 'closed';
      else {
        field += character;
        if (character === '\n' || (character === '\r' && content[index + 1] !== '\n')) line++;
      }
    } else if (character === ',') finishField();
    else if (character === '\n' || character === '\r') {
      finishRow();
      if (character === '\r' && content[index + 1] === '\n') index++;
      rowLine = ++line;
    } else if (state === 'start' && character === '"') state = 'quoted';
    else {
      if (character === '"' || state === 'closed') throw new Error(`${line}行目の引用符の形式を確認してください。`);
      field += character;
      state = 'text';
    }
    if (field.length > 8_192) throw new Error(`${rowLine}行目に長すぎるセルがあります。`);
  }
  if (state === 'quoted') throw new Error(`${rowLine}行目の引用符が閉じられていません。`);
  if (fields.length || field || state === 'closed') finishRow();
  return output;
}

function normalizeDate(value) {
  const parts = value.normalize('NFKC').match(/^(\d{4})[\/.-](\d{1,2})[\/.-](\d{1,2})$/u);
  return parts ? [parts[1], parts[2].padStart(2, '0'), parts[3].padStart(2, '0')].join('-') : value;
}

function identity(row) {
  return JSON.stringify([row.date, row.kind, row.amount, row.category, row.account, row.to, row.title, row.note, [...row.tags].sort()]);
}

function previewCsv(content, ledger) {
  const parsed = readCsv(content);
  if (parsed.length < 2) throw new Error('ヘッダーと1件以上の取引を含むCSVを選んでください。');
  const header = parsed[0].fields.map(value => clean(value).toLowerCase());
  const fromNativeFile = HEADERS.every((label, index) => header[index] === label);
  const columns = Object.fromEntries(Object.entries(ALIASES).map(([key, labels]) => [key, header.findIndex(value => labels.includes(value))]));
  if (['date', 'kind', 'amount', 'account'].some(key => columns[key] === -1)) {
    throw new Error('CSVには日付、種別、金額、口座の列が必要です。空のCSVテンプレートも利用できます。');
  }
  const kindLookup = new Map(Object.entries(KINDS).flatMap(([key, value]) => [[key, key], [value, key]]));
  const accountLookup = new Map(ledger.accounts.map(row => [row.name, row]));
  const categoryLookup = new Map(ledger.categories.map(row => [row.type + '/' + row.name, row]));
  const seen = new Set(ledger.transactions.map(identity));
  const rows = [];
  const errors = [];
  let duplicates = 0;
  for (const row of parsed.slice(1)) {
    const get = key => clean(readCell(row.fields[columns[key]] ?? '', fromNativeFile));
    const date = normalizeDate(get('date'));
    const kind = kindLookup.get(get('kind').toLowerCase());
    const amount = inputAmount(get('amount'));
    const account = accountLookup.get(get('account'));
    const to = kind === 'transfer' ? accountLookup.get(get('to')) : null;
    const category = kind !== 'transfer' ? categoryLookup.get((kind === 'income' ? 'income' : 'expense') + '/' + get('category')) : null;
    const title = get('title');
    const note = readCell(row.fields[columns.note] ?? '', fromNativeFile);
    const tags = parseTags(get('tags'));
    let issue = '';
    if (row.fields.length !== header.length) issue = 'ヘッダーと列数が一致しません。';
    else if (!validDate(date)) issue = '日付が無効です。';
    else if (!kind) issue = '種別を支出・収入・振替・返金のいずれかに指定してください。';
    else if (amount === null) issue = '金額には1円以上の整数を指定してください。';
    else if (!account) issue = '登録済みの口座名を指定してください。';
    else if (kind === 'transfer' && (!to || to.id === account.id)) issue = '別の登録済み口座を振替先に指定してください。';
    else if (kind !== 'transfer' && !category) issue = '種別に対応する登録済みカテゴリを指定してください。';
    else if (title.length > 80 || note.length > 500 || tags.length > 12 || tags.some(tag => tag.length > 24)) issue = '内容・メモ・タグの長さを確認してください。';
    if (issue) {
      errors.push(`${row.line}行目 — ${issue}`);
      continue;
    }
    const entry = { date, kind, amount, category: category?.id ?? '', account: account.id, to: to?.id ?? '', title, note, tags, scheduledKey: '' };
    const fingerprint = identity(entry);
    if (seen.has(fingerprint)) duplicates++;
    else {
      rows.push(entry);
      seen.add(fingerprint);
    }
  }
  return { rows, duplicates, errors, count: parsed.length - 1 };
}

function csvTemplate() {
  return '\uFEFF' + HEADERS.join(',') + '\r\n';
}

return { exportCsv, readCsv, previewCsv, csvTemplate };
})();
modules.vault = (() => {
const { APP } = modules.config;
const { validateLedger } = modules.ledger;

const ROUNDS = 600_000;
const FORMAT = 'kurashi-note-encrypted';
const encoder = new TextEncoder();
const decoder = new TextDecoder('utf-8', { fatal: true });
const MAX_PAYLOAD = Math.floor((APP.maxFileBytes - 1_024) * 3 / 4);
const random = size => globalThis.crypto.getRandomValues(new Uint8Array(size));
const storageError = () => new Error('このブラウザーに保存できませんでした。ストレージの利用設定と空き容量を確認してください。');

class RevisionConflict extends Error {
  constructor() {
    super('別のタブで家計簿が更新されました。この変更は未保存です。ページを開き直してから、再度お試しください。');
  }
}

function requireCrypto() {
  if (!globalThis.crypto?.subtle) throw new Error('このブラウザーでは暗号化を利用できません。最新版の Chrome または Edge でHTMLファイルを開くか、HTTPS / localhost で開いてください。');
}

function encodeBytes(bytes) {
  let string = '';
  for (let index = 0; index < bytes.length; index += 16_384) {
    string += String.fromCharCode(...bytes.subarray(index, index + 16_384));
  }
  return btoa(string);
}

function decodeBytes(value, expectedLength) {
  if (typeof value !== 'string' || value.length > APP.maxFileBytes) throw new Error('暗号化データの形式に問題があります。');
  let binary;
  try {
    binary = atob(value);
  } catch {
    throw new Error('暗号化データの形式に問題があります。');
  }
  if (expectedLength !== undefined && binary.length !== expectedLength) throw new Error('暗号化データの形式に問題があります。');
  return Uint8Array.from(binary, character => character.charCodeAt(0));
}

function checkPassphrase(passphrase) {
  const length = [...passphrase].length;
  if (length < 12 || length > 256 || !passphrase.trim()) throw new Error('パスフレーズは12〜256文字で入力してください。');
}

async function deriveKey(passphrase, salt = null) {
  requireCrypto();
  checkPassphrase(passphrase);
  const saltBytes = salt ? decodeBytes(salt, 16) : random(16);
  const passwordBytes = encoder.encode(passphrase);
  try {
    const base = await crypto.subtle.importKey('raw', passwordBytes, 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt: saltBytes, iterations: ROUNDS, hash: 'SHA-256' },
      base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt'],
    );
    return { key, salt: encodeBytes(saltBytes) };
  } finally {
    passwordBytes.fill(0);
  }
}

function aad(purpose, rev, version) {
  return encoder.encode(FORMAT + '/' + version + '/' + purpose + '/' + rev);
}

async function makeDeviceKey() {
  requireCrypto();
  const key = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  return { key, device: true };
}

async function sealLedger(ledger, material, purpose = 'vault') {
  if (material.device && purpose !== 'vault') throw new Error('バックアップ用のパスフレーズを設定してください。');
  const plaintext = encoder.encode(JSON.stringify(ledger));
  if (plaintext.length > MAX_PAYLOAD) throw new Error('保存サイズの上限に達しました。エクスポートで記録を保管してください。');
  const iv = random(12);
  const rev = crypto.randomUUID();
  const version = material.device ? 2 : 1;
  try {
    const ciphertext = await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv, additionalData: aad(purpose, rev, version), tagLength: 128 },
      material.key, plaintext,
    );
    const credentials = material.device ? { key: material.key } : { salt: material.salt };
    return { format: FORMAT, version, purpose, rev, ...credentials, iv: encodeBytes(iv), data: encodeBytes(new Uint8Array(ciphertext)) };
  } finally {
    plaintext.fill(0);
  }
}

async function unlockLedger(envelope, passphrase, purpose = 'vault') {
  const device = envelope?.version === 2 && purpose === 'vault' && passphrase === null;
  if (!envelope || envelope.format !== FORMAT || (!device && envelope.version !== 1) || envelope.purpose !== purpose
    || typeof envelope.rev !== 'string' || !/^[a-f0-9-]{36}$/.test(envelope.rev)) {
    throw new Error('対応していない暗号化データの形式です。');
  }
  const iv = decodeBytes(envelope.iv, 12);
  if (!device) decodeBytes(envelope.salt, 16);
  const payload = decodeBytes(envelope.data);
  if (payload.length <= 16 || payload.length > MAX_PAYLOAD + 16) throw new Error('暗号化データのサイズに問題があります。');
  const material = device ? { key: envelope.key, device: true } : await deriveKey(passphrase, envelope.salt);
  let plaintext;
  try {
    plaintext = new Uint8Array(await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv, additionalData: aad(purpose, envelope.rev, envelope.version), tagLength: 128 },
      material.key, payload,
    ));
  } catch {
    throw new Error(device ? 'このブラウザーの保存データを開けません。' : 'パスフレーズを確認してください。ファイルが破損している場合も復号できません。');
  }
  try {
    const raw = JSON.parse(decoder.decode(plaintext));
    return { ledger: validateLedger(raw), material };
  } finally {
    plaintext.fill(0);
  }
}

function openStorage() {
  return new Promise((resolve, reject) => {
    if (!globalThis.indexedDB) {
      reject(storageError());
      return;
    }
    const request = indexedDB.open(APP.storageName, 1);
    request.onupgradeneeded = () => request.result.createObjectStore('ledger');
    request.onerror = () => reject(storageError());
    request.onblocked = () => reject(new Error('保存領域を開けません。家計簿を開いている他のタブを閉じてください。'));
    request.onsuccess = () => {
      request.result.onversionchange = () => request.result.close();
      resolve(request.result);
    };
  });
}

async function loadVault() {
  const database = await openStorage();
  try {
    return await new Promise((resolve, reject) => {
      const request = database.transaction('ledger', 'readonly').objectStore('ledger').get('vault');
      request.onsuccess = () => resolve(request.result ?? null);
      request.onerror = () => reject(storageError());
    });
  } finally {
    database.close();
  }
}

async function replaceVault(expectedRev, envelope) {
  const database = await openStorage();
  try {
    await new Promise((resolve, reject) => {
      const transaction = database.transaction('ledger', 'readwrite', { durability: 'strict' });
      const store = transaction.objectStore('ledger');
      const request = store.get('vault');
      let rejected;
      request.onsuccess = () => {
        if ((request.result?.rev ?? null) !== expectedRev) {
          rejected = new RevisionConflict();
          transaction.abort();
        } else if (envelope === null) {
          store.delete('vault');
        } else {
          try {
            store.put(envelope, 'vault');
          } catch {
            rejected = storageError();
            transaction.abort();
          }
        }
      };
      transaction.oncomplete = () => resolve();
      transaction.onabort = () => reject(rejected ?? storageError());
    });
  } finally {
    database.close();
  }
}

return { RevisionConflict, checkPassphrase, deriveKey, makeDeviceKey, sealLedger, unlockLedger, loadVault, replaceVault };
})();
modules.views = (() => {
const { APP, ACCENTS, ACCOUNT_TYPES, FREQUENCIES, KINDS, NAVIGATION, PALETTE } = modules.config;
const { icon } = modules.icons;
const { balances, budgetStatus, maps, monthEnd, monthTotals, purchaseForecast, recentMonths, scheduledRows, shiftMonth, validMonth,
  shiftPay, paydays } = modules.ledger;

const escape = value => String(value ?? '').replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);
const e = escape;
const yen = new Intl.NumberFormat(APP.locale, { style: 'currency', currency: APP.currency, maximumFractionDigits: 0 });
const todayFormat = new Intl.DateTimeFormat(APP.locale, { timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' });
const amount = (value, state, signed = false) => state.mask ? '••••••' : (signed && value > 0 ? '+' : '') + yen.format(value).replace('￥', '¥').replace('-', '−');
const monthLabel = value => Number(value.slice(0, 4)) + '年' + Number(value.slice(5)) + '月';
const shortDate = value => Number(value.slice(5, 7)) + '月' + Number(value.slice(8)) + '日';
const dateLabel = value => todayFormat.format(new Date(value + 'T00:00:00Z')).replace('(', '（').replace(')', '）');
const button = (label, action, glyph = '', extra = '', css = '') => `<button class="btn ${css}" type="button" data-action="${action}" ${extra}>${glyph ? icon(glyph) : ''}${e(label)}</button>`;
const iconButton = (label, action, glyph, extra = '', css = '') => `<button class="icon-btn ${css}" type="button" data-action="${action}" aria-label="${e(label)}" title="${e(label)}" ${extra}>${icon(glyph, 18)}</button>`;
const escValue = (key, value) => `data-${key}="${e(value)}"`;
const notice = (text, css = '', glyph = 'info') => `<div class="notice ${css}">${icon(glyph, 16)}<span>${e(text)}</span></div>`;
const recordIcon = (glyph, color) => `<span class="record-icon" data-tone="${e(color)}">${icon(glyph, 17)}</span>`;
const routeLink = (text, route) => `<a href="#${route}" class="text-link">${e(text)}</a>`;
const badge = (label, style = '') => `<span class="badge ${style}">${e(label)}</span>`;

function hydrate(root) {
  const css = root.style;
  const accent = root.dataset.accent;
  if (accent && Object.hasOwn(ACCENTS, accent)) {
    const value = ACCENTS[accent];
    css.setProperty('--accent', value.solid);
    css.setProperty('--accent-dark', value.dark);
    css.setProperty('--accent-soft', value.soft);
  }
  for (const element of root.querySelectorAll('[data-tone]')) {
    if (!Object.hasOwn(PALETTE, element.dataset.tone)) continue;
    const tone = PALETTE[element.dataset.tone];
    element.style.setProperty('--swatch', tone.solid);
    element.style.setProperty('--tint', tone.tint);
  }
  for (const element of root.querySelectorAll('[data-pct]')) element.style.top = Number(element.dataset.pct) + '%';
  for (const element of root.querySelectorAll('[data-bar-height]')) {
    element.style.height = Number(element.dataset.barHeight) + '%';
    element.style.bottom = Number(element.dataset.barBottom) + '%';
  }
  for (const element of root.querySelectorAll('[data-columns]')) element.style.setProperty('--bars', Number(element.dataset.columns));
  for (const element of root.querySelectorAll('[data-meter]')) element.style.width = Math.max(0, Math.min(Number(element.dataset.meter), 100)) + '%';
  for (const element of root.querySelectorAll('[data-ring]')) {
    const pieces = element.dataset.ring.split(';').filter(Boolean).map(part => part.split(':'));
    if (!pieces.length) continue;
    let last = 0;
    const stops = [];
    for (const [tone, pct] of pieces) {
      const next = Number(pct);
      if (!Object.hasOwn(PALETTE, tone) || !Number.isFinite(next)) continue;
      const gap = Math.min(.45, (next - last) * .17);
      stops.push(PALETTE[tone].solid + ' ' + last + '% ' + (next - gap) + '%', '#ffffff ' + (next - gap) + '% ' + next + '%');
      last = next;
    }
    if (stops.length) element.style.setProperty('--ring', 'conic-gradient(from -90deg, ' + stops.join(',') + ')');
  }
}

function empty(glyph, title, description = '', controls = '', small = false) {
  return `<div class="empty ${small ? 'compact' : ''}"><span class="empty-icon">${icon(glyph, 22)}</span><h3>${e(title)}</h3>
    ${description ? `<p>${e(description)}</p>` : ''}${controls}</div>`;
}

function renderShell(state) {
  const title = state.mode === 'live' ? state.ledger.title : APP.name;
  const current = NAVIGATION.find(item => item.id === state.view) ?? NAVIGATION[0];
  const brand = css => `<a class="brand ${css}" href="#dashboard" aria-label="${e(title)} ホーム"><span class="brand-mark">${icon('leaf', 23)}</span><span class="brand-text">${e(title)}</span></a>`;
  const navLink = (item, css = 'nav-item', label = item.name) =>
    `<a class="${css}" href="#${item.id}" ${current.id === item.id && state.mode !== 'locked' ? 'aria-current="page"' : ''}>${icon(item.icon, css === 'nav-item' ? 18 : 19)}<span>${e(label)}</span></a>`;
  const menu = NAVIGATION.slice(0, 5);
  const manage = NAVIGATION.filter(item => ['ledger', 'settings'].includes(item.id));
  document.querySelector('#sidebar').innerHTML = `${brand('')}<nav class="side-navigation" aria-label="メインメニュー">
    <div class="nav-links">${menu.map(item => navLink(item)).join('')}</div>
    <hr class="side-separator"><div class="nav-links">${manage.map(item => navLink(item)).join('')}</div>
    </nav><div class="side-bottom"><button class="privacy-card" type="button" data-action="privacy-info">${icon('shield', 19)}
      <span><strong>このブラウザーに保存</strong><small>${state.protected ? 'パスフレーズあり' : '端末内で暗号化'}</small></span></button></div>`;
  const mask = state.mask ? '金額を表示' : '金額を隠す';
  document.querySelector('#topbar').innerHTML = `<div class="breadcrumb">
    <span class="crumb-home">${e(title)}</span>${icon('right', 14)}<strong>${state.mode === 'locked' ? 'ロック中' : current.name}</strong></div>
    ${brand('top-mobile-brand')}
    <div class="top-actions">
      ${state.mode === 'demo' ? `<button class="chip-btn sample-btn" type="button" data-action="demo-info">${icon('flask', 14)}サンプル表示</button>` : ''}
      ${state.mode === 'live' && state.protected ? iconButton('データをロック', 'lock', 'lock') : ''}
      ${state.mode === 'locked' || state.mode === 'loading' ? '' : iconButton(mask, 'mask', state.mask ? 'eye-off' : 'eye', `aria-pressed="${state.mask}"`, 'privacy-toggle')}
      ${state.mode === 'locked' || state.mode === 'loading' ? '' : button('支出を追加', 'batch-spending', 'plus', '', 'primary')}
    </div>`;
  const bottomLabels = { dashboard: 'ホーム', shifts: 'バイト', spending: '支出', cards: 'カード', purchase: '目標' };
  const mobileMore = NAVIGATION.filter(item => ['ledger', 'settings'].includes(item.id));
  document.querySelector('#bottom-nav').innerHTML = NAVIGATION.filter(item => Object.hasOwn(bottomLabels, item.id))
    .map(item => navLink(item, 'bottom-item', bottomLabels[item.id])).join('')
    + `<button type="button" class="bottom-item ${!Object.hasOwn(bottomLabels, current.id) ? 'active' : ''}" data-action="mobile-menu" aria-haspopup="dialog">${icon('more', 20)}<span>その他</span></button>`;
  document.querySelector('#mobile-menu').innerHTML = `<div class="inline space-between"><strong>メニュー</strong>${iconButton('閉じる', 'close-menu', 'close', '', 'clear tiny')}</div>
    <nav aria-label="その他のメニュー" class="nav-links">${mobileMore.map(item => navLink(item)).join('')}</nav>
    <div class="inline wrap section-gap">${button(mask, 'mask', state.mask ? 'eye-off' : 'eye', '', 'compact')}
    ${button('保存とプライバシー', 'privacy-info', 'shield', '', 'compact')}</div>`;
  document.title = (state.mode === 'locked' ? 'ロック中' : current.name) + ' | ' + title;
}

function period(state) {
  return `<div class="period" aria-label="表示月">
    ${iconButton('前の月', 'previous-month', 'left', validMonth(shiftMonth(state.month, -1)) ? '' : 'disabled', 'clear')}
    <button type="button" class="period-label" data-action="month-dialog" aria-label="表示月を変更 ${monthLabel(state.month)}">${icon('calendar', 16)}${monthLabel(state.month)}</button>
    ${iconButton('次の月', 'next-month', 'right', validMonth(shiftMonth(state.month, 1)) ? '' : 'disabled', 'clear')}
  </div>`;
}

function heading(title, subtitle, actions = '') {
  return `<div class="page-heading"><div><h1>${e(title)}</h1>${subtitle ? `<p>${e(subtitle)}</p>` : ''}</div>
    ${actions ? `<div class="heading-actions">${actions}</div>` : ''}</div>`;
}

function tile(title, value, glyph, type, foot) {
  return `<article class="kpi ${type}"><div class="kpi-top"><span class="tile-icon ${type}">${icon(glyph, 18)}</span>
    <h2>${title}</h2></div><strong class="numeric kpi-value" title="${e(value)}">${value}</strong><div class="kpi-foot">${foot}</div></article>`;
}

function delta(now, prior, state, preferLower = false) {
  if (state.mask || prior === 0) return state.mask ? '金額を非表示中' : '前月比 —';
  const change = (now - prior) * 100 / Math.abs(prior);
  const display = new Intl.NumberFormat(APP.locale, { maximumFractionDigits: 1 }).format(Math.abs(change));
  const style = change === 0 ? 'neutral' : ((change < 0) === preferLower ? '' : 'unfavorable');
  return `<span>前月比</span><span class="delta ${style}">${change > 0 ? '+' : change < 0 ? '−' : ''}${display}%</span>`;
}

function axisMark(number) {
  if (!number) return '0';
  const abs = Math.abs(number);
  const formatted = abs >= 1e12 ? abs / 1e12 + '兆' : abs >= 1e8 ? abs / 1e8 + '億' : abs >= 1e4 ? abs / 1e4 + '万' : String(abs);
  return (number < 0 ? '−' : '') + formatted;
}

function plot(state, count) {
  if (state.mask) return `<div class="chart-masked">${icon('eye-off', 24)}金額を非表示にしています</div>`;
  const months = recentMonths(state.month, count).map(month => ({ month, ...monthTotals(state.ledger.transactions, month) }));
  const maximum = Math.max(1000, ...months.map(row => Math.max(row.income, row.expense)));
  const minimum = Math.min(0, ...months.map(row => row.expense));
  const rough = (maximum - minimum) / 4;
  const unit = 10 ** Math.floor(Math.log10(rough));
  const step = [1, 2, 2.5, 5, 10].find(factor => unit * factor >= rough) * unit;
  const low = Math.floor(minimum / step) * step;
  const high = Math.ceil(maximum / step) * step;
  const scale = high - low;
  const marks = Array.from({ length: Math.round(scale / step) + 1 }, (_, index) => high - index * step);
  function bars(row, type) {
    const value = row[type];
    return `<i class="bar ${type} ${value < 0 ? 'negative-bar' : ''}" data-bar-height="${Math.abs(value) / scale * 100}" data-bar-bottom="${(Math.min(0, value) - low) / scale * 100}"></i>`;
  }
  return `<div class="chart-scroller">
    <div class="chart-axis" aria-hidden="true">${marks.map(value => `<span data-pct="${(high - value) / scale * 100}">${axisMark(value)}</span>`).join('')}</div>
    <div class="chart-bars">
      <div class="chart-grid-lines" aria-hidden="true">${marks.map(value => `<i class="grid-line ${value === 0 ? 'zero' : ''}" data-pct="${(high - value) / scale * 100}"></i>`).join('')}</div>
      <div class="bar-groups ${count > 6 ? 'many' : ''}" data-columns="${count}">
        ${months.map(row => {
          const description = monthLabel(row.month) + '　収入 ' + amount(row.income, state) + '　支出 ' + amount(row.expense, state);
          return `<button type="button" class="bar-group ${row.month === state.month ? 'selected' : ''}" data-action="chart-month" data-month="${row.month}" aria-label="${e(description)}" title="${e(description)}" aria-pressed="${row.month === state.month}" ${validMonth(row.month) ? '' : 'disabled'}><span class="bar-area" aria-hidden="true">${bars(row, 'income')}${bars(row, 'expense')}</span><span class="bar-label">${Number(row.month.slice(5))}月</span></button>`;
        }).join('')}
      </div>
    </div>
  </div>${minimum < 0 ? '<p class="chart-note">返金が支出を上回った月の支出はマイナスで表示します。</p>' : ''}`;
}

const legend = '<div class="chart-legend" aria-hidden="true"><span class="legend-item"><i class="dot income"></i>収入</span><span class="legend-item"><i class="dot expense"></i>支出</span></div>';

function chartPanel(state, count, report = false) {
  return `<section class="panel chart-panel ${report ? 'report-chart' : ''}" aria-labelledby="trend-heading"><div class="panel-head">
    <div><h2 id="trend-heading">収支の推移</h2><p>直近${count}か月の収入と支出</p></div>${legend}</div>${plot(state, count)}</section>`;
}

function sortedExpenses(totals, refs) {
  return [...totals.byCategory].map(([id, used]) => ({ id, used, ...refs.categories.get(id) }))
    .sort((a, b) => b.used - a.used || a.name.localeCompare(b.name, APP.locale));
}

function donutPanel(state, totals, refs) {
  if (state.mask) return `<section class="panel chart-panel"><div class="panel-head"><div><h2>支出の内訳</h2><p>カテゴリ別の支出額</p></div></div>
    <div class="chart-masked">${icon('eye-off', 24)}金額を非表示にしています</div></section>`;
  const positive = sortedExpenses(totals, refs).filter(item => item.used > 0);
  const series = positive.slice(0, 4);
  if (positive.length > 4) series.push({ name: 'その他', color: 'slate', used: positive.slice(4).reduce((sum, row) => sum + row.used, 0) });
  const full = series.reduce((sum, row) => sum + row.used, 0);
  let percentage = 0;
  const stops = series.map(row => {
    percentage += row.used * 100 / full;
    return row.color + ':' + Math.min(100, percentage).toFixed(4);
  }).join(';');
  return `<section class="panel chart-panel" aria-labelledby="donut-heading"><div class="panel-head">
    <div><h2 id="donut-heading">支出の内訳</h2><p>カテゴリ別の支出額</p></div>${routeLink('詳細', 'reports')}</div>
    ${series.length ? `<div class="donut-layout"><div class="donut" data-ring="${stops}"><div class="donut-hole">
    <small>支出合計</small><strong class="numeric" title="${e(amount(totals.expense, state))}">${amount(totals.expense, state)}</strong>
    </div></div><ul class="donut-list">${series.map(row => `<li><i class="dot" data-tone="${row.color}"></i><span class="cat-name" title="${e(row.name)}">${e(row.name)}</span><strong class="numeric">${amount(row.used, state)}</strong></li>`).join('')}</ul></div>`
    : empty('pie-chart', '表示できる支出はありません', '支出を記録すると内訳が表示されます。', '', true)}
    ${!state.mask && positive.length && [...totals.byCategory.values()].some(value => value < 0) ? '<p class="chart-note">割合は支出がプラスのカテゴリで集計しています。</p>' : ''}
    </section>`;
}

function rowInfo(row, refs) {
  const category = refs.categories.get(row.category);
  const account = refs.accounts.get(row.account);
  return {
    category: category?.name ?? KINDS[row.kind],
    account: [account?.name, row.to ? refs.accounts.get(row.to)?.name : ''].filter(Boolean).join(' → '),
    title: row.title || category?.name || KINDS[row.kind],
    color: category?.color ?? 'blue',
    glyph: category?.icon ?? 'transfer',
  };
}

const displayMovement = (row, state) => amount(row.kind === 'expense' ? -row.amount : row.amount, state, ['income', 'refund'].includes(row.kind));
const movementStyle = row => ['income', 'refund'].includes(row.kind) ? 'positive' : '';

function compactRecord(row, state, refs, action = 'open-tx') {
  const info = rowInfo(row, refs);
  return `<button class="record" type="button" data-action="${action}" data-id="${e(row.id)}">
    ${recordIcon(info.glyph, info.color)}<span><strong>${e(info.title)}</strong>
    <small>${txDate(row, state)} · ${e(info.category)} · ${e(info.account)}</small></span>
    <span class="numeric ${movementStyle(row)}">${displayMovement(row, state)}</span></button>`;
}

const txDate = (row, state) => state.view === 'transactions' && state.filters.scope === 'all' ? row.date : shortDate(row.date);
const recent = (a, b) => b.date.localeCompare(a.date);
function meter(used, limit, color = '', mask = false, label = '予算の消化率') {
  const pct = limit > 0 ? Math.round(used * 100 / limit) : 0;
  return `<span class="meter ${!mask && pct > 100 ? 'over' : ''}" data-tone="${e(color)}" ${mask ? 'aria-hidden="true"' : `role="meter" aria-label="${e(label)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.min(100, Math.max(0, pct))}" aria-valuetext="${pct}%"`}><i data-meter="${mask ? 0 : pct}"></i></span>`;
}

function budgetSummary(totals, state) {
  const pct = Math.round(totals.used * 100 / totals.amount);
  const remaining = totals.amount - totals.used;
  return `<div class="budget-total"><strong class="numeric">${amount(totals.used, state)}</strong>
    <small> / <span class="numeric">${amount(totals.amount, state)}</span></small></div>
    <div class="budget-sub"><small>${state.mask ? '金額を非表示中' : (remaining >= 0 ? '残り ' : '超過 ') + amount(Math.abs(remaining), state)}</small>
    ${state.mask ? '' : `<small class="${pct > 100 ? 'danger-text' : ''}">消化率 <strong class="numeric">${pct}%</strong></small>`}</div>
    ${meter(totals.used, totals.amount, '', state.mask)}`;
}

function dashBudget(state, budget, refs) {
  const priorities = ['food', 'housing', 'utility'];
  const sampleOrder = (a, b) => {
    const priority = key => priorities.includes(key) ? priorities.indexOf(key) : 10;
    return priority(a.category) - priority(b.category);
  };
  return `<section class="panel"><div class="panel-head"><div><h2>${state.month === state.today.slice(0, 7) ? '今月の予算' : Number(state.month.slice(5)) + '月の予算'}</h2></div>${routeLink('予算管理', 'budgets')}</div>
    ${budget.amount ? budgetSummary(budget, state) + `<div class="budget-mini">${[...budget.categories].sort(sampleOrder).slice(0, 3).map(item => {
      const category = refs.categories.get(item.category);
      return `<div class="row"><span class="inline"><i class="dot" data-tone="${category.color}"></i><span>${e(category.name)}</span></span>
        <small class="numeric">${amount(item.used, state)} / ${amount(item.amount, state)}</small>${meter(item.used, item.amount, category.color, state.mask)}</div>`;
    }).join('')}</div>` : empty('target', '予算は未設定です', '月の予算を設定して、使える残額を確認しましょう。', button('予算を設定', 'new-budget', 'plus', '', 'soft compact'), true)}
    </section>`;
}

function purchaseTiming(goal, month) {
  switch (goal.status) {
    case 'scheduled': return goal.month === month ? '今月購入可能' : monthLabel(goal.month);
    case 'unset': return '購入予算の設定待ち';
    case 'stale': return '購入資金の更新待ち';
    case 'shortfall': return '資金不足で未定';
    case 'out-of-range': return (APP.lastYear + 1) + '年以降';
    default: return '未定';
  }
}

function dashPurchase(state) {
  const month = state.today.slice(0, 7);
  const { goals } = purchaseForecast(state.ledger, month, state.ledger.purchaseAdjustments, state.today);
  const first = goals[0];
  const summary = first && !state.mask
    ? first.name + ' ／ ' + purchaseTiming(first, month)
    : '毎月の予算から、欲しいものを買える月を確認できます。';
  return `<section class="panel purchase-banner" aria-labelledby="dashboard-purchase-title">
    ${recordIcon('gift', 'forest')}<div class="purchase-banner-copy">
      <h2 id="dashboard-purchase-title">購入計画</h2><p>${e(summary)}</p></div>
    <a href="#purchase" class="btn soft compact">購入計画を開く${icon('right', 15)}</a>
  </section>`;
}

function dashboard(state) {
  const { ledger, month, today } = state;
  const refs = maps(ledger);
  const totals = monthTotals(ledger.transactions, month);
  const comparison = monthTotals(ledger.transactions, shiftMonth(month, -1));
  const isCurrent = month === today.slice(0, 7);
  const balanceMap = balances(ledger, isCurrent ? today : monthEnd(month));
  const totalBalance = [...balanceMap.values()].reduce((sum, value) => sum + value, 0);
  const rows = ledger.transactions.filter(row => row.date.startsWith(month)).sort(recent).slice(0, 4);
  return `${heading('家計簿', dateLabel(today), period(state))}
    <nav class="ledger-shortcuts" aria-label="家計簿の機能">${[['取引一覧', 'transactions'], ['予算管理', 'budgets'], ['口座管理', 'accounts'], ['定期取引', 'recurring'], ['レポート', 'reports']].map(([label, path]) => `<a class="btn compact" href="#${path}">${label}</a>`).join('')}</nav>
    ${dashPurchase(state)}
    <div class="kpi-grid">
      ${tile(isCurrent ? '総残高' : '月末の総残高', amount(totalBalance, state), 'wallet', 'balance', '全 ' + ledger.accounts.length + ' 口座の合計')}
      ${tile(isCurrent ? '今月の収入' : '収入', amount(totals.income, state), 'arrow-in', 'in', delta(totals.income, comparison.income, state))}
      ${tile(isCurrent ? '今月の支出' : '支出', amount(totals.expense, state), 'arrow-out', 'out', delta(totals.expense, comparison.expense, state, true))}
      ${tile(isCurrent ? '今月の収支' : '収支', amount(totals.net, state, true), 'equal', 'net', delta(totals.net, comparison.net, state))}
    </div>
    <div class="dashboard-grid">
      ${chartPanel(state, 6)}
      ${donutPanel(state, totals, refs)}
      <section class="panel"><div class="panel-head"><div><h2>最近の取引</h2></div>${routeLink('取引一覧', 'transactions')}</div>
      ${rows.length ? `<div class="records">${rows.map(row => compactRecord(row, state, refs)).join('')}</div>`
      : empty('list', 'この月の取引はありません', '支出や収入を追加すると、ここに表示されます。', button('取引を追加', 'new-tx', 'plus', '', 'soft compact'), true)}
      </section>
      ${dashBudget(state, budgetStatus(ledger, month, totals), refs)}
    </div>`;
}

const plannerLink = (text, page, style = '') => `<a class="btn ${style}" href="#${page}">${e(text)}</a>`;
const timeLabel = minutes => Math.floor(minutes / 60) + '時間' + (minutes % 60 ? minutes % 60 + '分' : '');
const shiftRange = row => row.start + '〜' + (row.end < row.start ? '翌' : '') + row.end;
const billOrder = (a, b) => a.date.localeCompare(b.date);

function quickSpending(state) {
  return `<section class="panel planner-quick" aria-labelledby="quick-title">
    <div class="panel-head"><div><h2 id="quick-title">クイック追加</h2><p>押すと今日の支出に追加されます。</p></div>
      ${button('編集', 'edit-quick', 'edit', '', 'compact')}</div>
    ${state.ledger.student.quick.length ? `<div class="quick-grid">${state.ledger.student.quick.map(row =>
      `<button type="button" class="quick-preset" data-action="use-quick" ${escValue('id', row.id)} ${state.mask ? 'disabled' : ''}>
      <span>${e(row.name)}</span><strong class="numeric">${amount(row.amount, state)}</strong>${icon('plus', 17)}</button>`).join('')}</div>`
      : '<p class="small muted">よく使う支出を登録できます。</p>'}
  </section>`;
}

function studentHome(state) {
  const { student } = state.ledger;
  const month = state.today.slice(0, 7);
  const pay = paydays(student).find(row => row.date >= state.today);
  const upcoming = student.shifts.filter(row => row.date >= state.today).sort(billOrder).slice(0, 4);
  const spent = monthTotals(state.ledger.transactions, month).expense;
  const pending = student.bills.filter(row => !row.paid).sort(billOrder);
  const nextBill = pending[0];
  const goal = purchaseForecast(state.ledger, month, state.ledger.purchaseAdjustments, state.today).goals[0];
  return `<div class="student-home">
    ${heading('今月の予定', dateLabel(state.today), state.mode === 'demo'
      ? button(state.hasVault ? '自分のデータを開く' : 'このブラウザーで始める', 'personal', 'plus', '', 'primary') : '')}
    <section class="pay-spread" aria-labelledby="pay-hero-title">
      <div class="pay-cover"><div class="pay-cover-heading">${icon('calendar', 20)}<h2 id="pay-hero-title">次の給料日</h2></div>
        ${pay ? `<p class="pay-date">${dateLabel(pay.date)}</p><strong class="pay-total numeric">${amount(pay.amount, state)}</strong>
          <p class="pay-note">登録済みシフト ${pay.count}回分の見込み</p>`
          : `<p class="pay-date">${student.job ? 'シフトを入れよう' : 'まずは時給と給料日'}</p>
            <p class="pay-note">シフトを登録すると、給料日ごとの見込みが分かります。</p>`}
        ${student.job ? '' : button('バイトを設定', 'edit-job', 'plus', '', 'pay-link')}</div>
      <div class="pay-week"><div class="panel-head"><h2>これからのシフト</h2>${plannerLink('カレンダー', 'shifts', 'compact')}</div>
        ${upcoming.length ? `<ul class="planner-list" role="list">${upcoming.map(row =>
          `<li><span>${dateLabel(row.date)}</span><strong>${shiftRange(row)}</strong></li>`).join('')}</ul>`
          : '<p class="small muted">今後のシフトはここに表示されます。</p>'}</div>
    </section>
    ${quickSpending(state)}
    <section class="panel planner-overview" aria-label="支出、カード、欲しいもの">
      <a href="#spending"><span>${icon('wallet', 20)} 今月使った額</span><strong class="numeric">${amount(spent, state)}</strong><small>支出の記録</small></a>
      <a href="#cards"><span>${icon('card', 20)} 次のカード支払い</span><strong class="numeric">${nextBill ? amount(nextBill.amount, state) : '予定なし'}</strong><small>${nextBill ? dateLabel(nextBill.date) + (nextBill.date < state.today ? ' 支払日を超過' : '') : '明細の合計を記録'}</small></a>
      <a href="#purchase"><span>${icon('gift', 20)} 欲しいもの</span><strong>${goal && !state.mask ? e(goal.name) : '購入計画'}</strong><small>${goal && !state.mask ? purchaseTiming(goal, month) : '買える時期を確認'}</small></a>
    </section>
    </div>`;
}

function shiftsView(state) {
  const { job, shifts } = state.ledger.student;
  const month = state.month;
  const selected = state.shiftDay?.startsWith(month) ? state.shiftDay : state.today.startsWith(month) ? state.today : month + '-01';
  const startWeek = new Date(month + '-01T00:00:00Z').getUTCDay();
  const days = Number(monthEnd(month).slice(8));
  const byDate = new Map();
  for (const row of shifts) {
    if (!row.date.startsWith(month)) continue;
    const list = byDate.get(row.date) ?? [];
    list.push(row);
    byDate.set(row.date, list);
  }
  const dayRows = (byDate.get(selected) ?? []).sort((a, b) => a.start.localeCompare(b.start));
  const schedule = `<div class="shift-calendar" aria-label="シフトカレンダー">
    ${['日', '月', '火', '水', '木', '金', '土'].map(day => `<span class="calendar-weekday">${day}</span>`).join('')}
    ${'<span aria-hidden="true"></span>'.repeat(startWeek)}
    ${Array.from({ length: days }, (_, index) => {
      const date = month + '-' + String(index + 1).padStart(2, '0');
      const rows = byDate.get(date) ?? [];
      const row = rows.reduce((first, item) => !first || item.start < first.start ? item : first, null);
      return `<button type="button" class="calendar-day ${row ? 'has-shift' : ''}" data-action="select-shift-date" data-date="${date}"
        aria-pressed="${date === selected}" ${date === state.today ? 'aria-current="date"' : ''}
        aria-label="${dateLabel(date)}${row ? ' シフト' + rows.length + '件' : ''}">
        <span>${index + 1}</span>${row ? `<small>${row.start}${rows.length > 1 ? '+' : ''}</small>` : ''}</button>`;
    }).join('')}</div>`;
  const payroll = paydays(state.ledger.student);
  const paydayRows = payroll.filter(row => row.date.startsWith(month));
  const next = payroll.find(row => row.date >= state.today);
  return `${heading('バイト', job ? job.name : '時給と給料日を設定して、カレンダーにシフトを入れましょう。',
    period(state) + button(job ? '時給・給料日の設定' : 'バイトを設定', 'edit-job', 'settings', '', job ? '' : 'primary'))}
    <div class="student-columns">
      <section class="panel calendar-panel"><div class="panel-head"><h2>${monthLabel(month)}のシフト</h2>
      ${job ? button('シフトを追加', 'add-shift', 'plus', escValue('date', selected) + ' aria-label="' + dateLabel(selected) + 'のシフトを追加"', 'primary compact') : ''}</div>${schedule}</section>
      <div class="stack">
        <section class="panel"><div class="panel-head"><h2>${dateLabel(selected)}</h2></div>
          ${dayRows.length ? `<ul class="planner-list shift-list" role="list">${dayRows.map(row =>
            `<li><span><strong>${shiftRange(row)}</strong><small>${row.breakMinutes ? '休憩 ' + row.breakMinutes + '分' : '休憩なし'}</small></span>
              <span class="numeric">${amount(shiftPay(row, job).amount, state)}</span>
              ${iconButton('シフトを編集', 'edit-shift', 'edit', escValue('id', row.id), 'clear')}</li>`).join('')}</ul>`
            : '<p class="small muted">この日のシフトはありません。</p>'}</section>
        <section class="panel"><div class="panel-head"><div><h2>${monthLabel(month)}の給料見込み</h2>
          <p>登録したシフトから計算した控除前の金額です。</p></div></div>
          ${paydayRows.length ? `<ul class="planner-list" role="list">${paydayRows.map(row =>
            `<li><span>${shortDate(row.date)}<small>${row.count}回・${timeLabel(row.minutes)}</small></span><strong class="numeric">${amount(row.amount, state)}</strong></li>`).join('')}</ul>`
            : '<p class="small muted">この月の入金見込みはありません。</p>'}
          ${next && !next.date.startsWith(month) ? `<p class="small section-gap">次の給料日 ${dateLabel(next.date)} <strong class="numeric">${amount(next.amount, state)}</strong></p>` : ''}
        </section>
      </div></div>`;
}

function spendingView(state) {
  const refs = maps(state.ledger);
  const rows = state.ledger.transactions.filter(row => row.date.startsWith(state.month) && row.kind === 'expense').sort(recent);
  const total = monthTotals(state.ledger.transactions, state.month).expense;
  return `${heading('支出', '日々の買い物をまとめて記録できます。', period(state) + button('まとめて入力', 'batch-spending', 'plus', '', 'primary'))}
    <div class="stack">${quickSpending(state)}
      <section class="panel"><div class="panel-head"><div><h2>${monthLabel(state.month)}に使った額</h2>
      <strong class="planner-amount numeric">${amount(total, state)}</strong></div>${button('詳細に入力', 'new-tx', 'edit', '', 'compact')}</div>
      ${rows.length ? `<div class="records">${rows.slice(0, 12).map(row => compactRecord(row, state, refs)).join('')}</div>`
        : '<p class="small muted">この月の支出はまだありません。</p>'}
      <div class="section-gap">${routeLink('家計簿の取引一覧', 'transactions')}</div></section></div>`;
}

function cardsView(state) {
  const bills = state.ledger.student.bills;
  const month = state.month;
  const rows = bills.filter(row => row.date.startsWith(month)).sort(billOrder);
  const unpaid = rows.filter(row => !row.paid).reduce((sum, row) => sum + row.amount, 0);
  const next = bills.filter(row => !row.paid).sort(billOrder)[0];
  return `${heading('カードの支払い', 'カード会社の明細を見て、支払日と合計を入力します。',
    period(state) + button('支払いを追加', 'add-bill', 'plus', '', 'primary'))}
    <section class="panel"><div class="panel-head"><div><h2>${monthLabel(month)}の未払い</h2><strong class="planner-amount numeric">${amount(unpaid, state)}</strong></div>
    ${next && !next.date.startsWith(month) ? `<div class="card-next"><strong>${e(next.name)} ${amount(next.amount, state)}</strong>
      <small>${dateLabel(next.date)}${next.date < state.today ? ' 支払日を超過' : ' 支払予定'}</small>
      ${button('支払月を見る', 'show-bill-month', 'calendar', escValue('date', next.date), 'compact')}</div>` : ''}</div>
    ${rows.length ? `<ul class="planner-list bills-list" role="list">${rows.map(row => `<li>
      <div><strong>${e(row.name)}</strong><small>${dateLabel(row.date)} ${row.paid ? '支払い済み' : row.date < state.today ? '支払日を過ぎています' : '支払予定'}</small></div>
      <strong class="numeric">${amount(row.amount, state)}</strong><div class="inline wrap">
      ${button(row.paid ? '未払いに戻す' : '支払い済みにする', 'toggle-bill', row.paid ? 'repeat' : 'check', escValue('id', row.id), 'compact')}
      ${iconButton('支払いを編集', 'edit-bill', 'edit', escValue('id', row.id), 'clear')}</div></li>`).join('')}</ul>`
      : '<p class="small muted">この月の支払い予定はありません。</p>'}</section>`;
}

function selectOptions(options, selected) {
  return options.map(([value, name]) => `<option value="${e(value)}" ${value === selected ? 'selected' : ''}>${e(name)}</option>`).join('');
}

function filteredTransactions(state) {
  const { ledger, month, filters } = state;
  const refs = maps(ledger);
  const terms = filters.query.normalize('NFKC').toLowerCase().trim().split(/\s+/u).filter(Boolean);
  const matches = ledger.transactions.filter(row => {
    if ((filters.scope === 'month' && !row.date.startsWith(month)) || (filters.from && row.date < filters.from)
      || (filters.to && row.date > filters.to) || (filters.kind && row.kind !== filters.kind)
      || (filters.account && row.account !== filters.account && row.to !== filters.account)
      || (filters.category && row.category !== filters.category) || (filters.tag && !row.tags.includes(filters.tag))) return false;
    if (!terms.length) return true;
    const info = rowInfo(row, refs);
    const haystack = [row.title, row.note, row.tags.join(' '), info.account, info.category, KINDS[row.kind], row.date].join(' ').normalize('NFKC').toLowerCase();
    return terms.every(term => haystack.includes(term));
  });
  if (state.mask) return matches.sort(filters.sort === 'oldest' ? (a, b) => recent(b, a) : recent);
  if (filters.sort === 'amount') return matches.sort((a, b) => b.amount - a.amount || recent(a, b));
  return matches.sort(filters.sort === 'oldest' ? (a, b) => recent(b, a) : recent);
}

const PAGE_SIZE = 25;
function transactionResults(state) {
  const matches = filteredTransactions(state);
  const refs = maps(state.ledger);
  const pageCount = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
  state.page = Math.min(state.page, pageCount);
  const rows = matches.slice((state.page - 1) * PAGE_SIZE, state.page * PAGE_SIZE);
  return `<div class="results-head"><p class="muted"><strong>${matches.length.toLocaleString(APP.locale)}</strong> 件の取引</p>
      ${button('絞り込んだ取引をCSV出力', 'csv-export-list', 'download', rows.length && !state.mask ? '' : 'disabled', 'compact')}</div>
    ${rows.length ? `<div class="table-wrap table-desktop-only"><table class="data-table">
      <thead><tr><th scope="col">日付</th><th scope="col">内容</th><th scope="col">カテゴリ</th><th scope="col">口座</th><th scope="col" class="amount-cell">金額</th><th scope="col"><span class="sr-only">操作</span></th></tr></thead>
      <tbody>${rows.map(row => {
        const info = rowInfo(row, refs);
        return `<tr><td><time datetime="${row.date}">${txDate(row, state)}</time></td>
          <td class="text-cell"><div class="inline">${recordIcon(info.glyph, info.color)}<button class="tx-title" type="button" data-action="open-tx" data-id="${e(row.id)}"><strong>${e(info.title)}</strong><small>${KINDS[row.kind]}${row.tags.length ? ' · ' + e(row.tags.slice(0, 2).map(tag => '#' + tag).join(' ')) : ''}</small></button></div></td>
          <td class="text-cell">${e(info.category)}</td><td class="text-cell">${e(info.account)}</td>
          <td class="amount-cell numeric ${movementStyle(row)}">${displayMovement(row, state)}</td>
          <td class="action-cell">${iconButton(info.title + 'の詳細', 'open-tx', 'more', escValue('id', row.id), 'clear tiny')}</td></tr>`;
      }).join('')}</tbody></table></div>
      <div class="tx-cards">${rows.map(row => compactRecord(row, state, refs)).join('')}</div>`
      : empty('inbox', '該当する取引はありません', '表示月や絞り込み条件を変更するか、新しく記録してください。', button('取引を追加', 'new-tx', 'plus', '', 'soft compact'))}
    ${pageCount > 1 ? `<div class="pagination">${iconButton('前のページ', 'tx-prev', 'left', state.page <= 1 ? 'disabled' : '')}
      <span>${state.page} / ${pageCount}</span>${iconButton('次のページ', 'tx-next', 'right', state.page >= pageCount ? 'disabled' : '')}</div>` : ''}`;
}

function transactions(state) {
  const { filters } = state;
  const tags = [...new Set(state.ledger.transactions.flatMap(row => row.tags))].sort((a, b) => a.localeCompare(b, APP.locale));
  const advancedOpen = filters.from || filters.to || filters.tag || filters.sort !== 'newest' || filters.scope !== 'month';
  return `${heading('取引一覧', '収入・支出・振替を検索して管理します。', period(state) + button('CSV取込', 'csv-import', 'upload'))}
    <div class="stack"><section class="panel filter-panel" aria-label="取引を絞り込む">
      <div class="filter-toolbar">
      <label class="search">${icon('search', 18)}<span class="sr-only">取引を検索</span><input type="search" data-filter="query" maxlength="120" value="${e(filters.query)}" placeholder="内容・メモ・タグを検索"></label>
      <select aria-label="取引種別" data-filter="kind">${selectOptions([['', 'すべての種別'], ...Object.entries(KINDS)], filters.kind)}</select>
      <select aria-label="カテゴリ" data-filter="category">${selectOptions([['', 'すべてのカテゴリ'], ...state.ledger.categories.map(item => [item.id, item.name])], filters.category)}</select>
      <select aria-label="口座" data-filter="account">${selectOptions([['', 'すべての口座'], ...state.ledger.accounts.map(item => [item.id, item.name])], filters.account)}</select>
      </div>
      <details class="filter-extras" ${advancedOpen ? 'open' : ''}><summary>期間・タグ・並び順</summary><div class="filter-extra-grid">
        <label class="field"><span>対象期間</span><select data-filter="scope">${selectOptions([['month', '表示月'], ['all', '全期間']], filters.scope)}</select></label>
        <label class="field"><span>開始日</span><input type="date" data-filter="from" value="${e(filters.from)}"></label>
        <label class="field"><span>終了日</span><input type="date" data-filter="to" value="${e(filters.to)}"></label>
        <label class="field"><span>タグ</span><select data-filter="tag">${selectOptions([['', 'すべて'], ...tags.map(tag => [tag, tag])], filters.tag)}</select></label>
        <label class="field"><span>並び順</span><select data-filter="sort">${selectOptions([['newest', '日付が新しい順'], ['oldest', '日付が古い順'], ...(!state.mask ? [['amount', '金額が大きい順']] : [])], filters.sort)}</select></label>
        <div class="inline">${button('絞り込みをクリア', 'clear-filters', '', '', 'compact')}</div>
      </div></details>
    </section><section class="panel" id="tx-results" aria-label="検索結果">${transactionResults(state)}</section></div>`;
}

function budgets(state) {
  const refs = maps(state.ledger);
  const totals = monthTotals(state.ledger.transactions, state.month);
  const current = budgetStatus(state.ledger, state.month, totals);
  const prior = state.ledger.budgets.some(row => row.month === shiftMonth(state.month, -1));
  return `<div class="budget-page">${heading('予算管理', '月全体とカテゴリごとの予算を管理します。', period(state) + button('予算を設定', 'new-budget', 'plus', '', 'primary'))}
    <div class="stack"><section class="panel budget-big"><div class="panel-head"><div><h2>月の予算</h2>
      <p>${current.explicit === null ? 'カテゴリ予算の合計を使用' : '月全体の予算を使用'}</p></div>
      <div class="inline wrap">${prior ? button('前月からコピー', 'copy-budgets', 'duplicate', '', 'compact') : ''}</div></div>
      ${current.amount ? budgetSummary(current, state) : empty('target', 'この月の予算は未設定です', '全体の上限や、食費などカテゴリ別の予算を設定できます。', button('予算を設定', 'new-budget', 'plus', '', 'soft compact'), true)}
    </section>
    <section class="panel"><div class="panel-head"><div><h2>カテゴリの予算</h2><p>返金を差し引いた支出額で集計</p></div></div>
      ${current.categories.length ? `<div class="budget-items">${current.categories.map(row => {
        const category = refs.categories.get(row.category);
        const residual = row.amount - row.used;
        return `<article class="budget-item"><div class="inline space-between"><div class="inline overflow-text">${recordIcon(category.icon, category.color)}<strong>${e(category.name)}</strong></div>
          ${iconButton(category.name + 'の予算を編集', 'edit-budget', 'edit', escValue('id', category.id), 'clear tiny')}</div>
          <div class="row-totals"><span class="numeric">${amount(row.used, state)} / ${amount(row.amount, state)}</span>
          <span class="small ${residual < 0 && !state.mask ? 'danger-text' : 'muted'}">${state.mask ? '非表示' : (residual >= 0 ? '残り ' : '超過 ') + amount(Math.abs(residual), state)}</span></div>
          ${meter(row.used, row.amount, category.color, state.mask)}</article>`;
      }).join('')}</div>` : empty('tag', 'カテゴリ予算は未設定です', 'カテゴリを選んで予算を設定できます。', '', true)}
    </section></div></div>`;
}

function simulationChange(saved, trial) {
  if (saved.month && trial.month) {
    const monthIndex = date => Number(date.slice(0, 4)) * 12 + Number(date.slice(5));
    const difference = monthIndex(trial.month) - monthIndex(saved.month);
    if (!difference) return '';
    const text = Math.abs(difference) + (difference < 0 ? 'か月早い' : 'か月遅い');
    return `<div class="simulation-change ${difference < 0 ? 'earlier' : 'later'}">${text}</div>`;
  }
  if (trial.month) return '<div class="simulation-change earlier">購入予定が立ちました</div>';
  if (saved.month && trial.status === 'out-of-range') {
    return `<div class="simulation-change later">${APP.lastYear + 1}年以降に延びました</div>`;
  }
  if (saved.month) return '<div class="simulation-change later">購入予定が未定になりました</div>';
  return '';
}

function simulationChanged(state) {
  const { simulation, ledger } = state;
  return Boolean(simulation && (simulation.order.some((id, index) => id !== ledger.purchaseGoals[index]?.id)
    || JSON.stringify(simulation.adjustments) !== JSON.stringify(ledger.purchaseAdjustments)));
}

function simulationPanel(state, month) {
  const { simulation } = state;
  const ordered = [...simulation.adjustments].sort((a, b) => a.month.localeCompare(b.month));
  const disableSave = state.mask || state.ledger.purchasePlan?.baseMonth !== month || !simulationChanged(state);
  const controls = button('仮の収支を追加', 'add-purchase-adjustment', 'plus',
    state.mask || ordered.length >= APP.maxPurchaseAdjustments ? 'disabled' : '', 'compact')
    + (state.mode === 'live' ? button('計画に保存', 'save-simulation', 'check', disableSave ? 'disabled' : '', 'primary compact') : '')
    + button('試算を閉じる', 'close-simulation', 'close', '', 'compact');
  return `<section class="panel simulation-panel" aria-labelledby="simulation-title">
    <div class="simulation-bar"><div><h2 id="simulation-title">シミュレーション</h2>
      <p>${state.mask ? '金額を表示すると、条件の編集と予定月の比較ができます。'
        : state.mode === 'demo' ? 'サンプルに仮の収支を加えたり、目標の順番を変えたりできます。'
          : '試算した条件は「計画に保存」で次回も使えます。'}</p></div>
      <div class="simulation-actions">${controls}</div>
    </div>
    ${ordered.length && !state.mask ? `<details class="simulation-adjustment-list" data-adjustment-list ${simulation.showAdjustments ? 'open' : ''}>
      <summary>仮収支の内訳（${ordered.length}件）</summary><ul class="simulation-adjustments" aria-label="試算に使う仮収支" role="list">
      ${ordered.map(row => `<li class="simulation-adjustment">
        <div class="simulation-adjustment-copy"><strong>${e(row.name)}</strong><small>
          ${monthLabel(row.month)} ・ 仮の${row.kind === 'income' ? '収入' : '支出'} <span class="numeric">${amount(row.kind === 'income' ? row.amount : -row.amount, state, true)}</span>
          ${row.month < month ? ' ・ 今月以降の試算には含まれません' : ''}
        </small></div><div class="simulation-actions">
          ${iconButton(row.name + 'を編集', 'edit-purchase-adjustment', 'edit', escValue('id', row.id), 'clear')}
          ${iconButton(row.name + 'を削除', 'remove-purchase-adjustment', 'trash', escValue('id', row.id), 'clear')}
        </div></li>`).join('')}</ul></details>` : ''}
  </section>`;
}

function goalRows(state, month, baseline) {
  const { simulation } = state;
  const baselineById = new Map(baseline.map(goal => [goal.id, goal]));
  const goals = simulation ? purchaseForecast({
    ...state.ledger, purchaseGoals: simulation.order.map(id => baselineById.get(id)),
  }, month, simulation.adjustments, state.today).goals : baseline;
  const date = goal => state.mask ? '非表示' : e(purchaseTiming(goal, month));
  return goals.map((goal, index) => {
    const name = `<div class="purchase-goal-name"><h3>${e(goal.name)}</h3><span class="numeric">${amount(goal.amount, state)}</span></div>`;
    const id = escValue('id', goal.id);
    if (!simulation) return `<li class="purchase-goal">${name}
      <div class="purchase-goal-timing"><span>購入予定</span><strong>${date(goal)}</strong></div>
      ${state.mode === 'live' ? iconButton(goal.name + 'を編集', 'edit-purchase-goal', 'edit', id, 'clear') : ''}
      </li>`;
    const saved = baselineById.get(goal.id);
    return `<li class="purchase-goal in-simulation">${name}<div class="simulation-goal-actions">
      ${iconButton(goal.name + 'の優先順位を上げる', 'move-purchase-goal-up', 'up', id + (index === 0 || state.mask ? ' disabled' : ''), 'clear simulation-move')}
      ${iconButton(goal.name + 'の優先順位を下げる', 'move-purchase-goal-down', 'down', id + (index === goals.length - 1 || state.mask ? ' disabled' : ''), 'clear simulation-move')}
      </div><dl class="simulation-comparison"><div><dt>現在の計画</dt><dd>${date(saved)}</dd></div><div><dt>試算後</dt><dd>${date(goal)}</dd></div></dl>
      ${state.mask ? '' : simulationChange(saved, goal)}</li>`;
  }).join('');
}

function purchase(state) {
  const { ledger } = state;
  const month = state.today.slice(0, 7);
  const plan = ledger.purchasePlan;
  const { monthly, stale, goals } = purchaseForecast(ledger, month, ledger.purchaseAdjustments, state.today);
  const live = state.mode === 'live';
  const simulating = Boolean(state.simulation);
  const editPlan = button(plan ? '購入予算を編集' : '購入予算を設定', 'edit-purchase-plan', plan ? 'edit' : 'plus');
  const addGoal = button('目標を追加', 'new-purchase-goal', 'plus', goals.length >= APP.maxPurchaseGoals ? 'disabled' : '', 'primary');
  const startSimulation = plan && !stale && goals.length
    ? button(live ? 'シミュレーション' : 'シミュレーションを試す', 'open-simulation', 'chart', '', 'primary') : '';
  const activeCount = ledger.purchaseAdjustments.filter(row => row.month >= month).length;
  return `${heading('欲しいもの', monthLabel(month) + '時点の購入予定を、入力した予算と資金から見積もります。',
    simulating ? (live && stale ? editPlan : '') : startSimulation + (live ? editPlan : button('自分の購入計画を作る', 'edit-purchase-plan', 'plus')))}
    ${simulating ? simulationPanel(state, month) : ''}
    <div class="purchase-grid">
      <section class="panel" aria-labelledby="purchase-goals-title">
        <div class="panel-head"><div><h2 id="purchase-goals-title">購入目標</h2><p>${simulating ? '上下のボタンで購入する順番を変えられます。'
          : '上から順に購入する場合の予定月' + (activeCount && !state.mask ? ' ・ 仮収支 ' + activeCount + ' 件を反映' : '')}</p></div>${live && !simulating ? addGoal : ''}</div>
        ${goals.length ? `<ol class="purchase-goals" role="list">${goalRows(state, month, goals)}</ol>`
          : empty('gift', '購入目標はまだありません', '旅行や家電など、買いたいものとその金額を登録してください。', '', true)}
      </section>
      <section class="panel" aria-labelledby="purchase-budget-title">
        <div class="panel-head"><h2 id="purchase-budget-title">購入予算</h2></div>
        ${plan ? `<div class="purchase-surplus">
          <span>毎月、購入に回せる額</span>
          <strong class="numeric">${amount(Math.max(0, monthly), state)}</strong>
        </div>
        <dl class="purchase-breakdown">${[
          [plan.linkStudent ? '毎月のその他の収入' : '手取り見込み', plan.income], ['固定費', plan.fixed], ['生活費', plan.living], ['毎月確保する貯金', plan.saving],
          [monthLabel(plan.baseMonth) + 'の購入資金', plan.available],
        ].map(([label, value]) => `<div><dt>${e(label)}</dt><dd class="numeric">${amount(value, state)}</dd></div>`).join('')}</dl>
        ${plan.linkStudent ? '<p class="form-hint section-gap">明日以降のバイト給料と未払いのカード代を考慮しています。</p>' : ''}
        ${!state.mask && monthly < 0 && !plan.linkStudent ? notice('手取りに対して毎月 ' + amount(-monthly, state) + ' 不足しています。', 'warning') : ''}
        ${stale ? notice('今月使える購入資金を入力し直すと、購入予定月を更新できます。', 'warning') : ''}`
          : empty('wallet', '購入予算は未設定です', '毎月の手取り、支出、貯金と、今使える購入資金を入力してください。', '', true)}
      </section>
    </div>`;
}

function reports(state) {
  const { ledger, month } = state;
  const totals = monthTotals(ledger.transactions, month);
  const refs = maps(ledger);
  const breakdown = sortedExpenses(totals, refs);
  if (state.mask) breakdown.sort((a, b) => a.name.localeCompare(b.name, APP.locale));
  const top = Math.max(1, ...breakdown.map(row => row.used));
  const prior = monthTotals(ledger.transactions, shiftMonth(month, -1));
  return `${heading('レポート', '月ごとの収支と、支出の内訳を確認します。', period(state)
    + `<div class="segmented" aria-label="グラフの期間">${[6, 12].map(range => button(range + 'か月', 'report-range', '', `data-range="${range}" aria-pressed="${state.reportRange === range}"`)).join('')}</div>`)}
    <div class="stack">
    <div class="three-cols report-totals">${[['収入', totals.income, prior.income], ['支出', totals.expense, prior.expense], ['収支', totals.net, prior.net]].map(([label, value, previous]) =>
      `<div class="panel"><h2 class="small">${label}</h2><strong class="numeric">${amount(value, state, label === '収支')}</strong><div class="kpi-foot">${delta(value, previous, state, label === '支出')}</div></div>`).join('')}</div>
    ${chartPanel(state, state.reportRange, true)}
    <div class="two-cols"><section class="panel report-list"><div class="panel-head"><div><h2>カテゴリ別支出</h2><p>${monthLabel(month)}の純支出</p></div></div>
      ${breakdown.length ? `<div class="records">${breakdown.map(row => `<div class="record">
        ${recordIcon(row.icon, row.color)}<span><strong>${e(row.name)}</strong>${row.used > 0 && !state.mask ? meter(row.used, top, row.color, false, '最大カテゴリに対する割合') : ''}</span>
        <span class="numeric">${amount(row.used, state)}</span></div>`).join('')}</div>` : empty('pie-chart', 'この月の支出はありません', '', '', true)}</section>
    <section class="panel"><div class="panel-head"><div><h2>収支の明細</h2><p>振替を除いた月の集計</p></div></div>
      <table class="keys"><tbody>${[['収入合計', totals.income], ['支出合計（返金前）', totals.grossExpense], ['返金合計', totals.refunds], ['純支出', totals.expense], ['純収支', totals.net]].map(([name, value]) =>
        `<tr><th scope="row">${name}</th><td class="numeric">${amount(value, state, name === '純収支')}</td></tr>`).join('')}</tbody></table></section></div>
    </div>`;
}

function accounts(state) {
  const amounts = balances(state.ledger, state.today);
  const total = [...amounts.values()].reduce((sum, value) => sum + value, 0);
  return `${heading('口座管理', shortDate(state.today) + '時点の総残高 ' + amount(total, state), button('口座を追加', 'new-account', 'plus', '', 'primary'))}
    <div class="three-cols">${state.ledger.accounts.map(account => `<article class="panel account-card"><div class="card-top">
      <div class="inline overflow-text">${recordIcon(ACCOUNT_TYPES[account.type].icon, account.color)}<div class="overflow-text">
        <h2>${e(account.name)}</h2><small class="muted micro">${ACCOUNT_TYPES[account.type].label}</small></div></div>
      ${iconButton(account.name + 'の設定', 'edit-account', 'edit', escValue('id', account.id), 'clear tiny')}</div>
      <strong class="numeric ${(amounts.get(account.id) ?? 0) < 0 && !state.mask ? 'danger-text' : ''}">${amount(amounts.get(account.id), state)}</strong>
      <div class="inline space-between"><small class="muted micro">開始残高 ${amount(account.opening, state)}</small>${account.archived ? badge('保管済み') : ''}</div>
      </article>`).join('')}</div>
    ${!state.ledger.accounts.length ? `<section class="panel">${empty('wallet', '口座を追加してください', '現金や銀行口座などの残高を個別に管理できます。')}</section>` : ''}`;
}

function recurring(state) {
  const rows = scheduledRows(state.ledger, state.month, state.today);
  const dueCount = rows.filter(row => row.status === 'due').length;
  const labels = { due: ['未記録', 'warn'], recorded: ['記録済み', 'good'], skipped: ['見送り', ''], upcoming: ['予定', 'blue'], paused: ['停止中', ''] };
  const refs = maps(state.ledger);
  return `${heading('定期取引', '固定費や給料を、予定日ごとに確認して記録します。', period(state) + button('定期取引を追加', 'new-rule', 'plus', '', 'primary'))}
    <div class="two-cols"><section class="panel"><div class="panel-head"><div><h2>${Number(state.month.slice(5))}月の予定</h2><p>期限が来た未記録の予定 ${dueCount} 件</p></div>
      ${dueCount ? button('未記録を一括登録', 'apply-due', 'check', '', 'compact soft') : ''}</div>
      ${rows.length ? rows.map(row => {
        const info = rowInfo(row.rule, refs);
        return `<div class="manage-row">${recordIcon(info.glyph, info.color)}<div class="label">
          <strong>${e(row.rule.title)} ${badge(...labels[row.status])}</strong><small>${shortDate(row.date)} · ${displayMovement(row.rule, state)}</small></div>
          <div class="row-actions">${row.status === 'due' ? button('記録', 'record-due', '', escValue('key', row.key), 'compact soft')
            + iconButton('この予定を見送る', 'skip-due', 'archive', escValue('key', row.key), 'clear tiny') : ''}
          ${row.status === 'skipped' ? button('戻す', 'unskip-due', '', escValue('key', row.key), 'compact') : ''}</div></div>`;
      }).join('') : empty('calendar', 'この月の予定はありません', '', '', true)}</section>
    <section class="panel"><div class="panel-head"><div><h2>登録済みの定期取引</h2><p>毎週・毎月・毎年のパターン</p></div></div>
      ${state.ledger.rules.length ? state.ledger.rules.map(rule => {
        const info = rowInfo(rule, refs);
        return `<div class="manage-row">${recordIcon(info.glyph, info.color)}<div class="label"><strong>${e(rule.title)} ${rule.paused ? badge('停止中') : ''}</strong>
          <small>${FREQUENCIES[rule.frequency]} · ${e(info.account)} · ${displayMovement(rule, state)}</small></div>
          ${iconButton(rule.title + 'を編集', 'edit-rule', 'edit', escValue('id', rule.id), 'clear tiny')}</div>`;
      }).join('') : empty('repeat', '定期取引は未設定です', '毎月の家賃や給与などを登録できます。', '', true)}</section></div>`;
}

function settingRow(glyph, title, subtitle, control) {
  return `<div class="setting-row"><div class="inline"><span class="setting-icon">${icon(glyph, 18)}</span>
    <div class="overflow-text"><strong>${e(title)}</strong><small>${e(subtitle)}</small></div></div>${control}</div>`;
}

function settings(state) {
  const live = state.mode === 'live';
  const showSample = live || state.hasVault;
  return `${heading('設定', '表示、カテゴリ、データの保存方法を管理します。')}
    <div class="stack">
      <aside class="settings-privacy">${icon('shield', 21)}<div><strong>このブラウザーに保存</strong>
      <p>データはブラウザー内で暗号化します。パスフレーズを設定すると、開くときに入力が必要になります。</p></div></aside>
      <div class="two-cols"><div class="stack"><section class="panel settings-panel"><div class="panel-head"><h2>表示とプライバシー</h2></div>
        ${settingRow('palette', '家計簿名とテーマ', '表示名・アクセント色・起動時の画面', button('変更', 'appearance', '', '', 'compact'))}
        ${settingRow('eye', '金額の表示', state.mask ? '表示をマスクしています' : '金額を表示しています', button(state.mask ? '表示する' : '隠す', 'mask', '', `aria-pressed="${state.mask}"`, 'compact'))}
        ${settingRow('lock', 'パスフレーズ', state.protected ? '入力して開く' : 'このブラウザーでそのまま開く', button(live ? state.protected ? '変更・解除' : '設定する' : '自分のデータを開く', live ? 'change-pass' : 'personal', '', '', 'compact'))}
        ${showSample ? settingRow('flask', 'サンプル家計簿', 'サンプルデータで機能を確認', button(live ? '表示' : '自分の家計簿', live ? 'view-demo' : 'personal', '', '', 'compact')) : ''}
      </section>
      <section class="panel settings-panel"><div class="panel-head"><h2>データ管理</h2></div>
        ${settingRow('download', '暗号化バックアップ', 'シフト、支払い、家計簿、購入計画をまとめて保存', button('ダウンロード', 'backup-export', '', live ? '' : 'disabled', 'compact'))}
        ${settingRow('upload', 'バックアップの復元', '暗号化ファイルとパスフレーズから復元', button('ファイルを選択', 'backup-import', '', '', 'compact'))}
        ${settingRow('file', '取引CSV', '記録の取り込み・平文CSVでの書き出し', `<div class="inline wrap">${button('取込', 'csv-import', '', '', 'compact')}${button('出力', 'csv-export-all', '', state.mask ? 'disabled' : '', 'compact')}</div>`)}
        ${live ? settingRow('trash', 'この端末の家計簿を削除', '保存済みの家計簿を消去', button('削除', 'erase-ledger', '', '', 'compact danger')) : ''}
      </section>
      ${APP.sourcePage ? `<section class="panel settings-panel"><div class="panel-head"><h2>カスタマイズ用ソース</h2></div>
        ${settingRow('file', '開発用ファイル', 'ZIP一括保存とファイルごとの保存', `<a href="${APP.sourcePage}" class="btn compact">ダウンロード一覧</a>`)}
      </section>` : ''}</div>
      <section class="panel"><div class="panel-head"><div><h2>カテゴリ管理</h2><p>名前・色・アイコンを変更</p></div>${button('追加', 'new-category', 'plus', '', 'compact primary')}</div>
      <div class="category-rows">${state.ledger.categories.map(row => `<div class="manage-row">
        ${recordIcon(row.icon, row.color)}<div class="label"><strong>${e(row.name)} ${row.archived ? badge('保管済み') : ''}</strong>
        <small>${KINDS[row.type]}</small></div>
        ${iconButton(row.name + 'を編集', 'edit-category', 'edit', escValue('id', row.id), 'clear tiny')}</div>`).join('')}</div>
      </section></div>
    </div>`;
}

function passInput(label, name, autocomplete = 'current-password', optional = false) {
  return `<label class="field"><span>${e(label)}</span><input type="password" name="${name}" autocomplete="${autocomplete}" maxlength="512" ${optional ? '' : 'required'}></label>`;
}

function locked(state) {
  return `<section class="panel unlock"><span class="empty-icon">${icon('lock', 23)}</span><h1>家計簿のロックを解除</h1>
    <p>パスフレーズを入力して、このブラウザーに保存した家計簿を開きます。</p>
    <form class="dialog-form" data-form="unlock">
      ${passInput('パスフレーズ', 'passphrase')}
      <div class="form-error" role="alert" tabindex="-1" hidden></div>
      <div class="dialog-actions">${button('サンプルを見る', 'view-demo', 'flask', '', 'ghost')}<button class="btn primary" type="submit">${icon('key', 17)}解除する</button></div>
    </form></section>`;
}

function renderMain(state) {
  const main = document.querySelector('#main');
  const views = { dashboard: studentHome, shifts: shiftsView, spending: spendingView, cards: cardsView,
    ledger: dashboard, purchase, transactions, budgets, reports, accounts, recurring, settings };
  if (state.mode === 'loading') main.innerHTML = '<section class="panel unlock" role="status">家計簿を読み込んでいます…</section>';
  else if (state.mode === 'locked') main.innerHTML = locked(state);
  else main.innerHTML = (state.bootIssue ? notice(state.bootIssue, 'warning') : '') + views[state.view](state);
  hydrate(main);
}

return { escape, amount, monthLabel, shortDate, button, iconButton, escValue, notice, recordIcon, hydrate, empty, renderShell, compactRecord, meter, filteredTransactions, transactionResults, passInput, renderMain, simulationChanged };
})();
modules.dialogs = (() => {
const { APP, ACCENTS, ACCOUNT_TYPES, CATEGORY_ICONS, FREQUENCIES, KINDS, PALETTE } = modules.config;
const { icon } = modules.icons;
const { monthEnd, shiftMonth } = modules.ledger;
const { amount, button, escValue, escape: e, iconButton, monthLabel, notice, passInput, recordIcon, shortDate } = modules.views;

const DATE_LIMITS = `min="${APP.firstYear}-01-01" max="${APP.lastYear}-12-31"`;
const MONTH_LIMITS = `min="${APP.firstYear}-01" max="${APP.lastYear}-12"`;
const error = '<div class="form-error" role="alert" tabindex="-1" hidden></div>';
const option = (value, name, selected) => `<option value="${e(value)}" ${value === selected ? 'selected' : ''}>${e(name)}</option>`;
const options = (rows, selected) => rows.map(([value, name]) => option(value, name, selected)).join('');
const need = '<span class="required">必須</span>';
const unique = (list, current) => list.filter(row => !row.archived || row.id === current);
const form = (name, body, footer) => `<form class="dialog-form" data-form="${name}">${body}${error}${footer}</form>`;
const label = (title, content, hint = '') => `<label class="field"><span>${e(title)}</span>${content}${hint ? `<span class="hint">${e(hint)}</span>` : ''}</label>`;
const input = (name, value, extra = '') => `<input name="${name}" value="${e(value)}" ${extra}>`;
const select = (name, rows, value, extra = '') => `<select name="${name}" ${extra}>${options(rows, value)}</select>`;
const submit = (text, appearance = 'primary', glyph = '') =>
  `<button class="btn ${appearance}" type="submit">${glyph ? icon(glyph, 17) : ''}${e(text)}</button>`;
const actions = (primary, close = 'キャンセル', extras = '') =>
  `<div class="dialog-actions">${extras}${button(close, 'close-dialog', '', '', 'ghost')}${primary}</div>`;
const simpleActions = (...buttons) => `<div class="dialog-actions">${buttons.join('')}</div>`;

function wrapper(title, body, subtitle = '') {
  return `<div class="dialog-body"><div class="dialog-head"><div><h2 id="dialog-title">${e(title)}</h2>
    ${subtitle ? `<p>${e(subtitle)}</p>` : ''}</div>${iconButton('閉じる', 'close-dialog', 'close', '', 'clear')}</div>${body}</div>`;
}

function kindSwitch(dictionary, selected, selector) {
  return `<div class="segmented" data-kind-selector="${selector}" aria-label="種別">
    ${Object.entries(dictionary).map(([kind, text]) => button(text, 'form-kind', '', `data-kind="${kind}" aria-pressed="${kind === selected}"`)).join('')}
    </div><input type="hidden" name="kind" value="${e(selected)}">`;
}

function movementOptions(ledger, kind, currentCategory, currentAccount, currentTo = '') {
  const match = kind === 'income' ? 'income' : 'expense';
  const categories = unique(ledger.categories, currentCategory).filter(row => row.type === match);
  const sourceAccounts = unique(ledger.accounts, currentAccount);
  const targetAccounts = unique(ledger.accounts, currentTo).filter(row => row.id !== currentAccount);
  const names = rows => rows.map(row => [row.id, row.name + (row.archived ? '（保管済み）' : '')]);
  return {
    categories: [['', categories.length ? 'カテゴリを選択' : '先にカテゴリを追加してください'], ...names(categories)],
    accounts: [['', sourceAccounts.length ? '口座を選択' : '先に口座を追加してください'], ...names(sourceAccounts)],
    targets: [['', targetAccounts.length ? '振替先を選択' : '振替先の口座を追加してください'], ...names(targetAccounts)],
  };
}

function moneyInput(value, name = 'amount', extra = '') {
  return `<span class="money-field"><small aria-hidden="true">¥</small>${input(name, value, `type="text" inputmode="numeric" maxlength="16" placeholder="0" required ${extra}`)}</span>`;
}

function movementFields(model, draft, rule = false) {
  const transfer = draft.kind === 'transfer';
  const available = movementOptions(model, draft.kind, draft.category, draft.account, draft.to);
  return `${kindSwitch(KINDS, draft.kind, 'movement')}
    <div class="form-row">
      <div class="field"><label for="movement-amount">金額${need}</label>${moneyInput(draft.amount, 'amount', 'id="movement-amount"')}</div>
      ${rule ? label('繰り返し', select('frequency', Object.entries(FREQUENCIES), draft.frequency, 'required'))
        : label('日付', input('date', draft.date, `type="date" ${DATE_LIMITS} required`))}
    </div>
    ${rule ? `<div class="form-row">${label('開始日', input('start', draft.start, `type="date" ${DATE_LIMITS} required`))}${label('終了日（任意）', input('end', draft.end, `type="date" ${DATE_LIMITS}`))}</div>` : ''}
    <div class="form-row">
      <div class="field"><label for="movement-account" data-movement-label="account">${transfer ? '振替元' : '口座'}</label>${select('account', available.accounts, draft.account, 'id="movement-account" required')}</div>
      <div class="field" data-movement-field="category" ${transfer ? 'hidden' : ''}><label for="movement-category">カテゴリ</label>${select('category', available.categories, draft.category, 'id="movement-category" ' + (transfer ? 'disabled' : 'required'))}</div>
      <div class="field" data-movement-field="to" ${transfer ? '' : 'hidden'}><label for="movement-to">振替先</label>${select('to', available.targets, draft.to, 'id="movement-to" ' + (transfer ? 'required' : 'disabled'))}</div>
    </div>
    ${label(rule ? '定期取引の名前' : '内容（任意）', input('title', draft.title, `type="text" maxlength="80" placeholder="${rule ? '例：家賃' : '例：スーパーで食料品'}" ${rule ? 'required' : ''}`))}
    <details class="details-form" ${draft.note || draft.tags?.length ? 'open' : ''}><summary>メモ・タグ</summary><div class="stack-sm">
      ${label('メモ（任意）', `<textarea name="note" maxlength="500" rows="2" placeholder="あとで見返したいこと">${e(draft.note)}</textarea>`)}
      ${label('タグ（任意）', input('tags', draft.tags.join(', '), 'type="text" maxlength="320" placeholder="例：旅行, 家族"'), 'カンマで区切って入力')}
    </div></details>
    ${rule ? `<label class="check-label"><input type="checkbox" name="paused" ${draft.paused ? 'checked' : ''}><span>この定期取引を一時停止する</span></label>` : ''}`;
}

function movementDialog(state, modal) {
  const rule = modal.kind === 'rule';
  const editing = !!modal.original;
  const source = state.mode === 'live' ? state.ledger : modal.model;
  const data = modal.draft;
  const headline = rule ? (editing ? '定期取引を編集' : '定期取引を追加') : (editing ? '取引を編集' : '取引を追加');
  const remove = rule && editing ? button('削除', 'delete-rule', 'trash', `${escValue('id', modal.original.id)}`, 'ghost left-action danger-text') : '';
  const back = rule || !editing ? 'キャンセル' : '閉じる';
  const introduction = state.mode === 'demo' ? notice('最初の保存時にパスフレーズを設定し、自分の家計簿を作成します。') : '';
  const note = rule ? '予定日が短い月では月末に繰り上げます。予定は確認してから記録できます。' : '';
  return wrapper(headline, form(modal.kind, introduction + movementFields(source, data, rule),
    actions(submit(state.mode === 'demo' ? '次へ' : '保存する', 'primary', state.mode === 'demo' ? '' : 'check'), back, remove)), note);
}

function detail(state, modal) {
  const row = modal.row;
  const refs = state.ledger;
  const category = refs.categories.find(item => item.id === row.category);
  const names = [row.account, row.to].filter(Boolean).map(id => refs.accounts.find(item => item.id === id)?.name).join(' → ');
  const sign = row.kind === 'expense' ? -1 : 1;
  const demo = state.mode === 'demo';
  return wrapper(row.title || category?.name || KINDS[row.kind], `<div class="stack-sm">
      <div class="inline">${recordIcon(category?.icon ?? 'transfer', category?.color ?? 'blue')}<strong class="numeric section-title">${amount(row.amount * sign, state, ['income', 'refund'].includes(row.kind))}</strong></div>
      <table class="keys"><tbody><tr><th scope="row">日付</th><td>${row.date}</td></tr>
      <tr><th scope="row">種別</th><td>${KINDS[row.kind]}</td></tr>
      <tr><th scope="row">口座</th><td>${e(names)}</td></tr>
      ${category ? '<tr><th scope="row">カテゴリ</th><td>' + e(category.name) + '</td></tr>' : ''}
      </tbody></table>
      ${row.note ? `<p class="small overflow-text"><strong>メモ</strong><br><span class="preserve-lines">${e(row.note)}</span></p>` : ''}
      ${row.tags.length ? `<div class="inline wrap">${row.tags.map(tag => `<span class="badge">${e('#' + tag)}</span>`).join('')}</div>` : ''}
      ${demo ? notice('これはサンプルの取引です。', '', 'flask') : ''}
      ${simpleActions(
        demo || state.mask ? '' : button('削除', 'delete-tx', 'trash', escValue('id', row.id), 'ghost left-action danger-text'),
        state.mask ? '' : button(demo ? 'この内容で追加' : '複製', 'duplicate-tx', 'duplicate', escValue('id', row.id), demo ? 'primary' : ''),
        demo || state.mask ? button('閉じる', 'close-dialog', '', '', 'ghost') : button('編集する', 'edit-tx', 'edit', escValue('id', row.id), 'primary'),
      )}</div>`);
}

const palettePairs = Object.entries(PALETTE).map(([key, value]) => [key, value.label]);
const namedIcons = {
  tag: 'タグ', utensils: '食事', house: '家', bolt: '光熱', basket: 'かご', sparkles: '星', train: '電車',
  heart: 'ハート', briefcase: '仕事', graduation: '学習', coffee: '飲み物', gift: '贈り物', phone: 'スマートフォン',
  leaf: '葉', pet: 'ペット', coins: '硬貨',
};

function nameDialog(state, modal) {
  const account = modal.kind === 'account';
  const noun = account ? '口座' : 'カテゴリ';
  const row = modal.row;
  const color = row?.color ?? 'forest';
  const archivedLabel = row?.archived ? '保管から戻す' : '保管する';
  const archive = row ? button(archivedLabel, account ? 'archive-account' : 'archive-category', 'archive',
    escValue('id', row.id), 'ghost left-action') : '';
  const content = account ? `<div class="form-row">${label('種別', select('type', Object.entries(ACCOUNT_TYPES).map(([key, item]) => [key, item.label]), row?.type ?? 'bank'))}
    ${label('表示色', select('color', palettePairs, color))}</div>${label('開始残高', moneyInput(row?.opening ?? 0, 'opening'), 'カードの未払い残高などはマイナスで入力できます。')}`
    : `${row ? `<input type="hidden" name="kind" value="${row.type}">` : kindSwitch({ expense: '支出', income: '収入' }, 'expense', 'category')}
    <div class="form-row">${label('表示色', select('color', palettePairs, color))}
      ${label('アイコン', select('icon', CATEGORY_ICONS.map(key => [key, namedIcons[key]]), row?.icon ?? 'tag'))}</div>`;
  return wrapper(noun + (row ? 'の設定' : 'を追加'), form(modal.kind,
    label(noun + '名', input('name', row?.name ?? '', 'type="text" maxlength="48" required')) + content
      + `<div class="choice-preview" data-icon-preview>${recordIcon(account ? ACCOUNT_TYPES[row?.type ?? 'bank'].icon : row?.icon ?? 'tag', color)}<span class="form-hint">プレビュー</span></div>`,
    actions(submit('保存する', 'primary', 'check'), 'キャンセル', archive)));
}

function budgetDialog(state, modal) {
  const selected = modal.category ?? '';
  const categories = unique(state.ledger.categories, selected).filter(row => row.type === 'expense');
  const saved = state.ledger.budgets.find(row => row.month === state.month && row.category === selected);
  const remove = saved ? button('この予算を削除', 'delete-budget', 'trash', escValue('id', selected), 'ghost left-action danger-text') : '';
  return wrapper('予算を設定', form('budget',
    label('予算の対象', select('category', [['', '月全体の予算'], ...categories.map(row => [row.id, row.name])], selected))
    + label('予算額', moneyInput(saved?.amount ?? ''), '月全体の予算を設定すると、カテゴリの合計に優先して表示します。')
    + `<div data-budget-remove>${remove}</div>`,
    actions(submit('保存する', 'primary', 'check'))), monthLabel(state.month));
}

function purchasePlanDialog(state, month) {
  const plan = state.ledger.purchasePlan;
  return wrapper(plan ? '購入予算を編集' : '購入予算を設定', form('purchase-plan',
    '<div class="form-row">'
    + label('毎月の手取り見込み', moneyInput(plan?.income ?? 0, 'income'), '下でバイト代を反映する場合は、バイト以外の収入を入力')
    + label('毎月の固定費', moneyInput(plan?.fixed ?? 0, 'fixed'), '家賃、通信費など')
    + label('毎月の生活費', moneyInput(plan?.living ?? 0, 'living'), '食費、日用品など')
    + label('毎月確保する貯金', moneyInput(plan?.saving ?? 0, 'saving'), '購入用とは別に取り分ける金額')
    + '</div>'
    + label('今使える購入資金', moneyInput(plan?.baseMonth === month ? plan.available : plan ? '' : 0, 'available'),
      '今月分も含め、すでに購入に回せる貯金や予算の合計です。毎月の購入予算は翌月から加算します。')
    + `<label class="check-label"><input type="checkbox" name="linkStudent" ${plan?.linkStudent ? 'checked' : ''}>
      <span>明日以降のバイト給料と未払いのカード代を予定に反映する</span></label>`,
    actions(submit('保存する', 'primary', 'check'))), monthLabel(month) + 'の購入資金');
}

function jobDialog(state) {
  const job = state.ledger.student.job;
  return wrapper('バイトの設定', form('job',
    label('勤務先', input('name', job?.name ?? '', 'maxlength="36" placeholder="例　駅前カフェ" required'))
    + `<div class="form-row">${label('時給', moneyInput(job?.rate ?? '', 'rate'))}
      ${label('深夜の時給', input('nightRate', job?.nightRate ?? '', 'type="text" inputmode="numeric" maxlength="8" placeholder="時給の1.25倍"'),
        '空欄なら時給の1.25倍。22時〜翌5時に適用します。')}</div>`
    + `<div class="form-row">${label('締め日', input('cutoff', job?.cutoff ?? 31, 'type="number" min="1" max="31" required'), '31日は月末扱い')}
      ${label('支払日', input('payDay', job?.payDay ?? 15, 'type="number" min="1" max="31" required'))}</div>`
    + label('支払月', select('nextMonth', [['next', '翌月'], ['same', '当月']], job?.nextMonth === false ? 'same' : 'next'),
      '支払日が短い月は月末扱い。当月でも締め日より前なら翌月扱い。')
    + '<p class="form-hint">時給の変更は登録済みのシフトにも反映します。</p>',
    actions(submit('保存する', 'primary', 'check'))));
}

function shiftDialog(state, modal) {
  const row = modal.row;
  return wrapper(row ? 'シフトを編集' : 'シフトを追加', form('shift',
    label('勤務日', input('date', row?.date ?? modal.date, `type="date" ${DATE_LIMITS} required`))
    + `<div class="form-row">${label('開始', input('start', row?.start ?? '17:00', 'type="time" required'))}
    ${label('終了', input('end', row?.end ?? '21:00', 'type="time" required'), '開始より早い時刻は翌日になります。')}</div>`
    + `<div class="form-row">${label('休憩（分）', input('breakMinutes', row?.breakMinutes ?? 0, 'type="number" min="0" max="1438" required'))}
    ${label('休憩の開始', input('breakStart', row?.breakStart ?? '', 'type="time"'), '休憩があるときに入力')}</div>`,
    actions(submit('保存する', 'primary', 'check'), 'キャンセル', row
      ? button('削除', 'delete-shift', 'trash', escValue('id', row.id), 'danger-text ghost left-action') : '')), state.ledger.student.job.name);
}

function billDialog(modal) {
  const row = modal.row;
  return wrapper(row ? 'カードの支払いを編集' : 'カードの支払いを追加', form('card-bill',
    label('カードの呼び名', input('name', row?.name ?? '', 'maxlength="36" placeholder="例　メインカード" required'))
    + `<div class="form-row">${label('支払日', input('date', row?.date ?? modal.date, `type="date" ${DATE_LIMITS} required`))}
    ${label('明細の合計', moneyInput(row?.amount ?? ''))}</div>`
    + `<label class="check-label"><input type="checkbox" name="paid" ${row?.paid ? 'checked' : ''}><span>支払い済み</span></label>`,
    actions(submit('保存する', 'primary', 'check'), 'キャンセル', row
      ? button('削除', 'delete-bill', 'trash', escValue('id', row.id), 'danger-text ghost left-action') : '')));
}

function batchDialog(state, modal) {
  const accounts = state.ledger.accounts.filter(row => !row.archived);
  const defaultAccount = accounts.find(row => row.type === 'cash') ?? accounts[0];
  return wrapper('支出をまとめて入力', form('spending-batch',
    `<div class="form-row">${label('日付', input('date', modal.date, `type="date" ${DATE_LIMITS} required`))}
    ${label('支払った口座', select('account', accounts.map(row => [row.id, row.name]), defaultAccount?.id, 'required'))}</div>`
    + label('金額とメモ', '<textarea name="lines" rows="5" maxlength="8000" placeholder="550 昼ごはん&#10;180 飲み物" required></textarea>',
      '1行につき1件。金額を先に書き、空白を入れてメモを書けます。合計を1行で入力することもできます。'),
    actions(submit('まとめて記録', 'primary', 'check'))));
}

function quickDialog(state) {
  const values = state.ledger.student.quick.map(row => row.amount + ' ' + row.name).join('\n');
  return wrapper('クイック追加を編集', form('quick-presets',
    label('金額と名前', `<textarea name="lines" rows="6" maxlength="350" placeholder="150 飲み物">${e(values)}</textarea>`,
      '1行に1件ずつ、最大6件。金額、空白、名前の順に入力します。空欄で保存するとすべて外します。'),
    actions(submit('保存する', 'primary', 'check'))));
}

function backupPasswordDialog() {
  return wrapper('バックアップのパスフレーズ', form('backup-password',
    passInput('パスフレーズ（12文字以上）', 'passphrase', 'new-password')
    + passInput('パスフレーズの確認', 'repeat', 'new-password')
    + '<p class="form-hint">このファイルを復元するときに使います。</p>',
    actions(submit('ダウンロード', 'primary', 'download'))));
}

function purchaseGoalDialog(modal) {
  const goal = modal.goal;
  const remove = goal ? button('目標を削除', 'delete-purchase-goal', 'trash', '', 'ghost left-action danger-text') : '';
  return wrapper(goal ? '購入目標を編集' : '購入目標を追加', form('purchase-goal',
    label('目標名', input('name', goal?.name ?? '', 'type="text" maxlength="48" placeholder="例　温泉旅行" required'))
    + label('購入に必要な金額', moneyInput(goal?.amount ?? '')),
    actions(submit('保存する', 'primary', 'check'), 'キャンセル', remove)));
}

function purchaseAdjustmentDialog(modal) {
  const row = modal.adjustment;
  const month = row ? (row.month >= modal.month ? row.month : '') : modal.month;
  return wrapper(row ? '仮の収支を編集' : '仮の収支を追加', form('purchase-adjustment',
    '<div class="form-row">'
    + label('種別', select('kind', [['expense', '仮の支出'], ['income', '仮の収入']], row?.kind ?? 'expense'))
    + label('反映する月', input('month', month, `type="month" min="${modal.month}" max="${APP.lastYear}-12" required`))
    + '</div>'
    + label('内容', input('name', row?.name ?? '', 'type="text" maxlength="48" placeholder="例　靴の購入" required'))
    + label('金額', moneyInput(row?.amount ?? ''), '入力した月の購入資金に一度だけ反映されます。'),
    actions(submit('試算に反映', 'primary', 'check'))));
}

function appearance(state) {
  const current = state.ledger.preferences;
  return wrapper('表示のカスタマイズ', form('appearance',
    label('家計簿の名前', input('title', state.ledger.title, 'type="text" maxlength="32" required'))
    + `<div class="form-row">${label('アクセント色', select('accent', Object.entries(ACCENTS).map(([key, value]) => [key, value.label]), current.accent))}
    ${label('はじめに開く画面', select('startView', [['dashboard', 'ホーム'], ['shifts', 'バイト'], ['spending', '支出'], ['cards', 'カード'], ['purchase', '欲しいもの'], ['ledger', '家計簿'], ['transactions', '取引一覧']], current.startView))}</div>`,
    actions(submit('保存する', 'primary', 'check'))));
}

function passSetup(modal) {
  return wrapper('このブラウザーで始める', form('setup',
    '<p class="small">入力したデータは、このブラウザーに保存します。あとから設定でパスフレーズを追加できます。</p>'
    + '<details class="details-form"><summary>パスフレーズも設定する</summary><div class="stack-sm">'
    + passInput('パスフレーズ（12文字以上）', 'passphrase', 'new-password', true)
    + passInput('パスフレーズの確認', 'repeat', 'new-password', true)
    + '</div></details>',
    modal.pending ? simpleActions(button('入力に戻る', 'back-to-draft', '', '', 'ghost'), submit('始めて記録する', 'primary', 'check'))
      : actions(submit('始める', 'primary', 'check'))));
}

function csvPreview(state, modal) {
  const result = modal.result;
  const status = result.errors.length
    ? notice('修正が必要な行があります。CSVを修正して再度選んでください。', 'error')
    : notice(result.rows.length + ' 件を追加できます。重複 ' + result.duplicates + ' 件は取り込み対象から外しました。');
  const records = result.rows.slice(0, 5).map(row => `<div class="record">
    ${recordIcon('file', 'slate')}<span><strong>${e(row.title || KINDS[row.kind])}</strong>
    <small>${shortDate(row.date)} · ${KINDS[row.kind]}</small></span><span class="numeric">${amount(row.amount, state)}</span>
    </div>`).join('');
  return wrapper('CSVの取り込み内容', form('csv-apply', status
    + (result.errors.length ? `<ul class="import-list">${result.errors.slice(0, 30).map(text => '<li>' + e(text) + '</li>').join('')}</ul>` : `<div class="import-preview">${records}</div>`),
    simpleActions(button('ファイルを選び直す', 'csv-file', '', '', 'ghost'), result.rows.length && !result.errors.length ? submit('取り込む', 'primary', 'upload') : '')));
}

const restoreWords = state => state.mode === 'live' ? 'この端末の家計簿を、ファイルに含まれる家計簿に置き換えます。' : 'ファイルのパスフレーズで、復元した家計簿をここから開けます。';

function dialogHTML(state, modal) {
  switch (modal.kind) {
    case 'tx':
    case 'rule': return movementDialog(state, modal);
    case 'tx-detail': return detail(state, modal);
    case 'account':
    case 'category': return nameDialog(state, modal);
    case 'budget': return budgetDialog(state, modal);
    case 'purchase-plan': return purchasePlanDialog(state, modal.month);
    case 'purchase-goal': return purchaseGoalDialog(modal);
    case 'purchase-adjustment': return purchaseAdjustmentDialog(modal);
    case 'job': return jobDialog(state);
    case 'shift': return shiftDialog(state, modal);
    case 'card-bill': return billDialog(modal);
    case 'spending-batch': return batchDialog(state, modal);
    case 'quick-presets': return quickDialog(state);
    case 'backup-password': return backupPasswordDialog();
    case 'appearance': return appearance(state);
    case 'setup': return passSetup(modal);
    case 'demo-info': return wrapper('サンプル家計簿', `<div class="stack-sm">
      <p class="small">サンプルのシフトや支払いで画面を確認できます。自分のデータを使うときは、このブラウザーで始められます。</p>
      ${simpleActions(button('サンプルを見る', 'close-dialog', '', '', 'ghost'), button(state.hasVault ? '自分の家計簿を開く' : '自分の家計簿を始める', 'personal', 'lock', '', 'primary'))}</div>`);
    case 'privacy': return wrapper('保存とプライバシー', `<div class="stack-sm">
      ${notice('家計簿データは、このブラウザー内に暗号化して保存します。', '', 'shield')}
      <p class="small">パスフレーズを設定した場合は、開くときに入力が必要です。別の端末に移すときは、設定から暗号化バックアップを作成できます。</p>
      ${simpleActions(button('閉じる', 'close-dialog', '', '', 'ghost'), state.mode === 'live' && state.protected ? button('データをロック', 'lock', 'lock', '', 'primary') : '')}</div>`);
    case 'month': return wrapper('表示月を変更', form('month',
      label('表示する年月', input('month', state.month, `type="month" ${MONTH_LIMITS} placeholder="2026-11" required`)),
      simpleActions(button('今月に戻る', 'current-month', 'calendar', '', 'ghost left-action'), submit('表示する'))));
    case 'confirm': return wrapper(modal.title, form('confirm', notice(modal.message, modal.danger ? 'warning' : '', modal.danger ? 'info' : 'check'),
      actions(submit(modal.label, modal.danger ? 'danger' : 'primary'))));
    case 'pass-change': return wrapper(state.protected ? 'パスフレーズを変更' : 'パスフレーズを設定', form('pass-change',
      (state.protected ? passInput('現在のパスフレーズ', 'current') : '') + passInput('新しいパスフレーズ（12文字以上）', 'passphrase', 'new-password', state.protected)
      + passInput('新しいパスフレーズの確認', 'repeat', 'new-password', state.protected)
      + (state.protected ? '<label class="check-label"><input type="checkbox" name="disablePass"><span>このブラウザーでは入力せずに開く</span></label>' : '')
      + '<p class="form-hint">すでに作ったバックアップは、作成時のパスフレーズで開けます。</p>',
      actions(submit('保存する', 'primary', 'key'))));
    case 'erase': return wrapper('端末の家計簿を削除', form('erase',
      notice('取引、口座、予算、購入計画、設定をこのブラウザーから削除します。復元には暗号化バックアップが必要です。', 'warning')
      + (state.protected ? passInput('現在のパスフレーズ', 'current') : '')
      + '<label class="check-label"><input type="checkbox" name="eraseConfirm" required><span>この端末の家計簿を削除します</span></label>',
      actions(submit('家計簿を削除', 'danger', 'trash'))));
    case 'backup-file': return wrapper('暗号化バックアップを復元', form('backup-file',
      label('暗号化バックアップ', '<input type="file" name="file" accept=".json,application/json" required>')
      + passInput('ファイルのパスフレーズ', 'passphrase')
      + '<p class="form-hint">バックアップを書き出した時点のパスフレーズを使います。</p>',
      actions(submit('内容を確認', 'primary', 'key'))));
    case 'backup-preview': return wrapper('復元内容を確認', form('backup-apply',
      notice(restoreWords(state), state.mode === 'live' ? 'warning' : '')
      + `<table class="keys"><tbody><tr><th scope="row">家計簿</th><td>${e(modal.restored.ledger.title)}</td></tr>
      <tr><th scope="row">取引</th><td>${modal.restored.ledger.transactions.length} 件</td></tr>
      <tr><th scope="row">口座</th><td>${modal.restored.ledger.accounts.length} 件</td></tr>
      <tr><th scope="row">予算</th><td>${modal.restored.ledger.budgets.length} 件</td></tr>
      <tr><th scope="row">購入目標</th><td>${modal.restored.ledger.purchaseGoals.length} 件</td></tr>
      <tr><th scope="row">仮収支</th><td>${modal.restored.ledger.purchaseAdjustments.length} 件</td></tr>
      <tr><th scope="row">シフト</th><td>${modal.restored.ledger.student.shifts.length} 件</td></tr>
      <tr><th scope="row">カード支払い</th><td>${modal.restored.ledger.student.bills.length} 件</td></tr></tbody></table>`
      + (state.mode === 'live'
        ? '<label class="check-label"><input type="checkbox" name="restoreConfirm" required><span>このブラウザーのデータを置き換えます</span></label>'
        : '<label class="check-label"><input type="checkbox" name="deviceRestore"><span>復元後はこのブラウザーで入力せずに開く</span></label>'),
      actions(submit('復元する', state.mode === 'live' ? 'danger' : 'primary', 'upload'))));
    case 'csv-file': return wrapper('取引をCSVから取り込む', form('csv-file',
      label('取引CSV', '<input type="file" name="file" accept=".csv,text/csv" required>')
      + '<p class="form-hint">UTF-8 または Shift_JIS。登録済みの口座名・カテゴリ名を使い、金額は正の整数で入力してください。</p>'
      + button('空のCSVテンプレート', 'csv-template', 'download', '', 'ghost compact'),
      actions(submit('内容を確認', 'primary', 'file'))));
    case 'csv-preview': return csvPreview(state, modal);
    default: throw new Error('未対応の画面です。');
  }
}

function emptyMovement(today, month, firstAccount) {
  return { kind: 'expense', amount: '', date: today.startsWith(month) ? today : month + '-01',
    account: firstAccount?.id ?? '', category: '', to: '', title: '', note: '', tags: [],
    start: today, end: '', frequency: 'monthly', paused: false };
}

function copyStats(ledger, month) {
  const existing = new Set(ledger.budgets.filter(row => row.month === month).map(row => row.category));
  const active = new Set(ledger.categories.filter(row => !row.archived).map(row => row.id));
  return ledger.budgets.filter(row => row.month === shiftMonth(month, -1) && !existing.has(row.category)
    && (!row.category || active.has(row.category))).map(row => ({ ...row, month }));
}

return { options, movementOptions, dialogHTML, emptyMovement, copyStats };
})();
{
const { APP, ACCOUNT_TYPES, NAVIGATION } = modules.config;
const { icon } = modules.icons;
const { dialogHTML, emptyMovement, movementOptions, options, copyStats } = modules.dialogs;
const { csvTemplate, exportCsv, previewCsv } = modules.csv;
const { inputAmount, maps, newLedger, parseTags, scheduledRows, shiftMonth, todayISO, transactionFromSchedule, validDate, validMonth,
  validShift, validateLedger } = modules.ledger;
const { sampleLedger } = modules.sample;
const { deriveKey, loadVault, makeDeviceKey, replaceVault, sealLedger, unlockLedger } = modules.vault;
const { button, escValue, filteredTransactions, hydrate, iconButton, recordIcon, renderMain, renderShell, simulationChanged, transactionResults } = modules.views;

const main = document.querySelector('#main');
const dialog = document.querySelector('#dialog');
const menu = document.querySelector('#mobile-menu');
const toast = document.querySelector('#toast');
const announcer = document.querySelector('#announcer');
const today = todayISO();
const sample = validateLedger(sampleLedger(today));
const routeNames = new Set(NAVIGATION.map(item => item.id));
const initialFilters = () => ({ query: '', scope: 'month', kind: '', category: '', account: '', tag: '', from: '', to: '', sort: 'newest' });
const getRoute = () => routeNames.has(location.hash.slice(1)) ? location.hash.slice(1) : '';
const state = {
  mode: 'loading', ledger: sample, today, month: today.slice(0, 7), view: getRoute() || 'dashboard',
  hasVault: false, protected: false, mask: false, filters: initialFilters(), page: 1, reportRange: 6,
  bootIssue: '', simulation: null, shiftDay: null,
};
let material = null;
let envelope = null;
let modal = null;
let modalOrigin = null;
let pendingUnlock = null;
let busy = false;
let sessionGeneration = 0;
let lastDownload = null;
let lastQuick = null;

function render() {
  state.today = todayISO();
  document.documentElement.dataset.accent = state.ledger.preferences.accent;
  renderShell(state);
  renderMain(state);
  hydrate(document.documentElement);
}

function renderResults() {
  const results = document.querySelector('#tx-results');
  if (!results) return;
  results.innerHTML = transactionResults(state);
  hydrate(results);
}

function notify(message, warning = false) {
  announcer.textContent = message;
  toast.replaceChildren();
  toast.insertAdjacentHTML('afterbegin', icon(warning ? 'info' : 'check', 19));
  const text = document.createElement('span');
  text.textContent = message;
  toast.append(text);
  toast.insertAdjacentHTML('beforeend', iconButton('通知を閉じる', 'dismiss-toast', 'close', '', 'clear tiny toast-close'));
  toast.hidden = false;
}

function dismissToast() {
  toast.hidden = true;
  toast.replaceChildren();
  announcer.textContent = '';
}

function present(next) {
  if (menu.open) menu.close();
  if (!dialog.open) modalOrigin = document.activeElement;
  modal = next;
  dialog.innerHTML = dialogHTML(state, next);
  hydrate(dialog);
  dialog.scrollTop = 0;
  if (!dialog.open) dialog.showModal();
  const first = dialog.querySelector('form input:not([type="hidden"]), form select, .dialog-actions .btn.primary');
  first?.focus({ preventScroll: true });
}

function closeDialog(focus = true) {
  const previous = modalOrigin;
  modalOrigin = null;
  modal = null;
  if (dialog.open) dialog.close();
  dialog.replaceChildren();
  if (focus && previous?.isConnected) previous.focus({ preventScroll: true });
}

dialog.addEventListener('cancel', event => {
  event.preventDefault();
  if (!busy) closeDialog();
});

function confirm(title, message, label, intent, value = '', danger = false) {
  present({ kind: 'confirm', title, message, label, intent, value, danger });
}

function resetFilters() {
  state.filters = initialFilters();
  state.page = 1;
}

function switchMonth(value, close = false, focusAction = 'month-dialog') {
  if (!validMonth(value)) return;
  if (close) closeDialog(false);
  state.month = value;
  state.page = 1;
  if (state.view === 'transactions') state.filters.scope = 'month';
  render();
  const control = main.querySelector(`[data-action="${focusAction}"]:not(:disabled)`) ?? main.querySelector('[data-action="month-dialog"]');
  control?.focus({ preventScroll: true });
}

function route(view) {
  if (!routeNames.has(view)) return;
  if (menu.open) menu.close();
  if (dialog.open) closeDialog(false);
  if (view !== state.view) state.page = 1;
  state.view = view;
  render();
  window.scrollTo(0, 0);
  main.focus({ preventScroll: true });
}

window.addEventListener('hashchange', () => {
  if (location.hash !== '#main') route(getRoute() || state.ledger.preferences.startView);
});

function leaveLive(mode) {
  sessionGeneration++;
  closeDialog(false);
  if (menu.open) menu.close();
  material = null;
  pendingUnlock = null;
  state.ledger = sample;
  state.mode = mode;
  state.simulation = null;
  state.shiftDay = null;
  lastQuick = null;
  resetFilters();
  dismissToast();
  render();
  if (mode === 'locked') main.querySelector('input[type="password"]')?.focus({ preventScroll: true });
}

window.addEventListener('pagehide', () => {
  if (lastDownload) URL.revokeObjectURL(lastDownload);
  lastDownload = null;
  if (state.mode === 'live' && state.protected) leaveLive('locked');
  else {
    if (modal || pendingUnlock) {
      sessionGeneration++;
      pendingUnlock = null;
      closeDialog(false);
    }
    if (state.simulation) {
      state.simulation = null;
      render();
    }
  }
});

function requirePersonal(next = null) {
  if (state.mode === 'live') {
    return next?.();
  }
  if (state.hasVault) {
    if (state.protected) {
      leaveLive('locked');
      pendingUnlock = next;
    } else void reopenDevice(next);
  } else {
    present({ kind: 'setup', initial: newLedger(), next, pending: null });
  }
}

async function reopenDevice(next) {
  const generation = sessionGeneration;
  busy = true;
  try {
    const saved = await loadVault();
    if (!saved) throw new Error('保存したデータが見つかりません。ページを開き直してください。');
    if (generation !== sessionGeneration) return;
    if (saved.version === 1) {
      state.protected = true;
      leaveLive('locked');
      pendingUnlock = next;
      return;
    }
    const opened = await unlockLedger(saved, null);
    if (generation === sessionGeneration) await activate(opened.ledger, opened.material, saved, next);
  } catch (error) {
    notify(error.message, true);
  } finally {
    busy = false;
  }
}

function activate(ledger, secret, saved, resume = null) {
  const keepRoute = state.view;
  material = secret;
  envelope = saved;
  state.hasVault = true;
  state.protected = !secret.device;
  state.ledger = ledger;
  state.simulation = null;
  state.mode = 'live';
  state.bootIssue = '';
  state.view = getRoute() || (keepRoute !== 'dashboard' ? keepRoute : ledger.preferences.startView);
  pendingUnlock = null;
  resetFilters();
  closeDialog(false);
  render();
  if (resume) return resume();
  main.focus({ preventScroll: true });
}

async function commit(mutator, secret = material) {
  if (state.mode !== 'live' || !secret || !envelope) throw new Error('家計簿を開いてから操作してください。');
  const gen = sessionGeneration;
  const draft = structuredClone(state.ledger);
  mutator(draft);
  const verified = validateLedger(draft);
  const next = await sealLedger(verified, secret);
  if (gen !== sessionGeneration) throw new Error('操作が中断されました。家計簿を開き直してください。');
  await replaceVault(envelope.rev, next);
  if (gen !== sessionGeneration) return;
  state.ledger = verified;
  envelope = next;
  material = secret;
  state.protected = !secret.device;
}

function done(message) {
  closeDialog(false);
  render();
  notify(message);
  main.focus({ preventScroll: true });
}

const newId = () => 'r-' + Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, '0')).join('');
const txById = id => state.ledger.transactions.find(row => row.id === id);
const accountById = id => state.ledger.accounts.find(row => row.id === id);
const categoryById = id => state.ledger.categories.find(row => row.id === id);
const ruleById = id => state.ledger.rules.find(row => row.id === id);

function openTx(original = null, duplicate = false) {
  if (state.mode === 'demo' && state.hasVault) {
    requirePersonal(() => openTx());
    return;
  }
  if (original && state.mask) {
    notify('金額を表示してから操作してください。', true);
    return;
  }
  const model = state.mode === 'live' ? state.ledger : newLedger();
  const base = emptyMovement(state.today, state.month, model.accounts.find(row => !row.archived));
  const draft = original ? { ...base, ...original, date: duplicate ? base.date : original.date } : base;
  if (duplicate) {
    if (!model.categories.some(row => row.id === draft.category && !row.archived)) draft.category = '';
    if (!model.accounts.some(row => row.id === draft.to && !row.archived)) draft.to = '';
    if (!model.accounts.some(row => row.id === draft.account && !row.archived)) draft.account = base.account;
  }
  present({ kind: 'tx', draft, original: duplicate ? null : original, model });
}

function openRule(original = null) {
  if (original && state.mask) {
    notify('金額を表示してから操作してください。', true);
    return;
  }
  const base = emptyMovement(state.today, state.month, state.ledger.accounts.find(row => !row.archived));
  present({ kind: 'rule', draft: original ? { ...base, ...original } : base, original, model: state.ledger });
}

function showFile(name, content, mime) {
  if (lastDownload) URL.revokeObjectURL(lastDownload);
  lastDownload = URL.createObjectURL(new Blob([content], { type: mime }));
  const link = document.createElement('a');
  link.href = lastDownload;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
}

async function downloadBackup(secret = material) {
  if (state.mode !== 'live' || !secret) return;
  const payload = await sealLedger(state.ledger, secret, 'backup');
  showFile(APP.name + '-' + state.today + '.json', JSON.stringify(payload), 'application/json');
  notify('暗号化バックアップを書き出しました。');
}

function extractText(form, field) {
  const value = form.get(field);
  return typeof value === 'string' ? value : '';
}

const phrasePair = data => {
  const password = extractText(data, 'passphrase');
  if (password !== extractText(data, 'repeat')) throw new Error('確認用のパスフレーズが一致しません。');
  return password;
};

function requiredText(data, field, label) {
  const value = extractText(data, field).trim();
  if (!value) throw new Error(label + 'を入力してください。');
  return value;
}

function readMovement(data, id, rule = false) {
  const get = key => extractText(data, key);
  const kind = get('kind');
  const amount = inputAmount(get('amount'));
  if (amount === null) throw new Error('金額は1〜999,999,999円の整数で入力してください。');
  const account = get('account');
  const to = kind === 'transfer' ? get('to') : '';
  if (kind === 'transfer' && account === to) throw new Error('振替元と振替先には別の口座を指定してください。');
  const tags = parseTags(get('tags'));
  if (tags.length > 12 || tags.some(tag => tag.length > 24)) throw new Error('タグは12件まで、1件24文字以内で入力してください。');
  const title = rule ? requiredText(data, 'title', '定期取引の名前') : get('title').trim();
  const row = { id, kind, amount, account, to, category: kind === 'transfer' ? '' : get('category'), title, note: get('note'), tags };
  const date = get(rule ? 'start' : 'date');
  if (!validDate(date)) throw new Error('日付を確認してください。');
  return { row, date };
}

async function submitMovement(form, editing) {
  const original = editing.original;
  const rule = editing.kind === 'rule';
  const { row, date } = readMovement(form, original?.id ?? newId(), rule);
  if (rule) {
    const end = extractText(form, 'end');
    if (end && (!validDate(end) || end < date)) throw new Error('終了日は開始日以降の日付を入力してください。');
    Object.assign(row, { start: date, end, frequency: extractText(form, 'frequency'), paused: form.has('paused') });
    await commit(draft => {
      if (original) draft.rules = draft.rules.map(item => item.id === row.id ? row : item);
      else draft.rules.push(row);
    });
    done('定期取引を保存しました。');
    return;
  }
  Object.assign(row, { date, scheduledKey: original?.scheduledKey ?? '' });
  if (state.mode === 'demo') {
    const initial = structuredClone(editing.model);
    initial.transactions.push(row);
    const pending = { ...editing, draft: { ...editing.draft, ...row } };
    present({ kind: 'setup', initial: validateLedger(initial), pending, savedMonth: date.slice(0, 7) });
    return;
  }
  await commit(draft => {
    if (original) draft.transactions = draft.transactions.map(item => item.id === row.id ? row : item);
    else draft.transactions.push(row);
  });
  state.month = date.slice(0, 7);
  state.page = 1;
  done('取引を保存しました。');
}

async function submitName(form, item) {
  const account = item.kind === 'account';
  const noun = account ? '口座名' : 'カテゴリ名';
  const id = item.row?.id ?? newId();
  const name = requiredText(form, 'name', noun);
  const type = extractText(form, account ? 'type' : 'kind');
  const color = extractText(form, 'color');
  const archived = item.row?.archived ?? false;
  const opening = account ? inputAmount(extractText(form, 'opening'), true) : 0;
  const row = { id, name, type, color, archived, ...(account ? { opening } : { icon: extractText(form, 'icon') }) };
  if (account && opening === null) throw new Error('開始残高は整数で入力してください。');
  await commit(ledger => {
    const list = account ? ledger.accounts : ledger.categories;
    const index = list.findIndex(existing => existing.id === id);
    if (list.some(existing => existing.id !== id && (account || existing.type === type)
      && existing.name.normalize('NFKC').toLowerCase() === name.normalize('NFKC').toLowerCase())) {
      throw new Error('同じ' + noun + 'が登録されています。');
    }
    if (index === -1) list.push(row);
    else list[index] = row;
  });
  done((account ? '口座' : 'カテゴリ') + 'を保存しました。');
}

async function submitBudget(data) {
  const category = extractText(data, 'category');
  const amount = inputAmount(extractText(data, 'amount'));
  if (amount === null) throw new Error('予算額は1〜999,999,999円の整数で入力してください。');
  await commit(ledger => {
    ledger.budgets = ledger.budgets.filter(row => row.month !== state.month || row.category !== category);
    ledger.budgets.push({ month: state.month, category, amount });
  });
  done('予算を保存しました。');
}

async function submitPurchasePlan(data, month) {
  if (month !== todayISO().slice(0, 7)) {
    throw new Error('月が変わりました。購入予算の編集画面を開き直し、今使える購入資金を入力してください。');
  }
  function readAmount(field, label) {
    const value = inputAmount(extractText(data, field), true);
    if (value === null || value < 0) throw new Error(label + 'は0〜999,999,999円の整数で入力してください。');
    return value;
  }
  const purchasePlan = {
    baseMonth: month,
    income: readAmount('income', '手取り見込み'),
    fixed: readAmount('fixed', '固定費'),
    living: readAmount('living', '生活費'),
    saving: readAmount('saving', '毎月確保する貯金'),
    available: readAmount('available', '今使える購入資金'),
    linkStudent: data.has('linkStudent'),
  };
  await commit(ledger => { ledger.purchasePlan = purchasePlan; });
  done('購入予算を保存しました。');
}

function datedInput(data) {
  const date = extractText(data, 'date');
  if (!validDate(date)) throw new Error('日付を確認してください。');
  return date;
}

function studentEntry(list, row) {
  const index = list.findIndex(item => item.id === row.id);
  if (index < 0) list.push(row);
  else list[index] = row;
}

async function submitJob(data) {
  const name = requiredText(data, 'name', '勤務先');
  const rate = inputAmount(extractText(data, 'rate'));
  const night = extractText(data, 'nightRate').trim();
  const nightRate = night ? inputAmount(night) : null;
  if (!rate || rate > 99999 || (night && (!nightRate || nightRate > 99999))) {
    throw new Error('時給は1〜99,999円の整数で入力してください。');
  }
  const cutoff = Number(extractText(data, 'cutoff'));
  const payDay = Number(extractText(data, 'payDay'));
  const nextMonth = extractText(data, 'nextMonth') === 'next';
  await commit(ledger => { ledger.student.job = { name, rate, nightRate, cutoff, payDay, nextMonth }; });
  done('バイトの設定を保存しました。');
}

async function submitShift(data, modal) {
  const date = datedInput(data);
  const breakMinutes = Number(extractText(data, 'breakMinutes'));
  const row = {
    id: modal.row?.id ?? newId(), date, start: extractText(data, 'start'), end: extractText(data, 'end'),
    breakStart: breakMinutes > 0 ? extractText(data, 'breakStart') : '', breakMinutes,
  };
  if (!validShift(row)) throw new Error('勤務の開始・終了と、勤務時間内の休憩を確認してください。');
  await commit(ledger => studentEntry(ledger.student.shifts, row));
  state.shiftDay = date;
  state.month = date.slice(0, 7);
  done('シフトを保存しました。');
}

async function submitCardBill(data, modal) {
  const date = datedInput(data);
  const name = requiredText(data, 'name', 'カードの呼び名');
  const amount = inputAmount(extractText(data, 'amount'));
  if (!amount) throw new Error('明細の合計を1〜999,999,999円の整数で入力してください。');
  const row = { id: modal.row?.id ?? newId(), date, name, amount, paid: data.has('paid') };
  await commit(ledger => studentEntry(ledger.student.bills, row));
  state.month = date.slice(0, 7);
  done('カードの支払いを保存しました。');
}

function readSpendingLines(value, max, namesRequired) {
  const rows = [];
  for (const [index, raw] of value.split(/\r?\n/u).entries()) {
    const line = raw.trim();
    if (!line) continue;
    const [price, ...parts] = line.split(/\s+/u);
    const amount = inputAmount(price.replace(/円$/u, ''));
    const name = parts.join(' ');
    if (!amount || name.length > (namesRequired ? 24 : 80) || (namesRequired && !name)) {
      throw new Error((index + 1) + '行目の金額と' + (namesRequired ? '名前' : 'メモ') + 'を確認してください。');
    }
    rows.push({ name, amount });
    if (rows.length > max) throw new Error('一度に入力できるのは' + max + '件までです。');
  }
  return rows;
}

function roughExpense(ledger, entry, date, account) {
  const category = ledger.categories.find(row => row.id === 'other' && row.type === 'expense' && !row.archived)
    ?? ledger.categories.find(row => row.type === 'expense' && !row.archived);
  if (!category) throw new Error('設定で支出カテゴリを追加してください。');
  if (!ledger.accounts.some(row => row.id === account && !row.archived)) throw new Error('家計簿に使える口座を追加してください。');
  return { id: newId(), date, kind: 'expense', amount: entry.amount, title: entry.name || 'まとめた支出',
    note: '', tags: [], account, to: '', category: category.id, scheduledKey: '' };
}

async function submitBatch(data) {
  const date = datedInput(data);
  const account = extractText(data, 'account');
  const rows = readSpendingLines(extractText(data, 'lines'), 50, false);
  if (!rows.length) throw new Error('支出の金額を入力してください。');
  await commit(ledger => ledger.transactions.push(...rows.map(row => roughExpense(ledger, row, date, account))));
  state.month = date.slice(0, 7);
  done(rows.length + '件の支出を記録しました。');
}

async function submitQuick(data) {
  const quick = readSpendingLines(extractText(data, 'lines'), 6, true).map(row => ({ ...row, id: newId() }));
  await commit(ledger => { ledger.student.quick = quick; });
  done('クイック追加を保存しました。');
}

async function directSave(task) {
  busy = true;
  try {
    await task();
  } catch (error) {
    notify(error.message, true);
  } finally {
    busy = false;
  }
}

async function useQuick(id) {
  const preset = state.ledger.student.quick.find(row => row.id === id);
  if (!preset || state.mask) return;
  const generation = sessionGeneration;
  await directSave(async () => {
    let entry;
    await commit(ledger => {
      const cash = ledger.accounts.find(row => row.type === 'cash' && !row.archived);
      const account = cash ?? ledger.accounts.find(row => row.type !== 'card' && !row.archived);
      entry = roughExpense(ledger, preset, todayISO(), account?.id);
      ledger.transactions.push(entry);
    });
    if (generation !== sessionGeneration) return;
    lastQuick = entry.id;
    render();
    notify(preset.name + 'を今日の支出に記録しました。');
    toast.insertAdjacentHTML('beforeend', button('取り消す', 'undo-quick', 'repeat', '', 'compact toast-undo'));
    [...main.querySelectorAll('[data-action="use-quick"]')].find(control => control.dataset.id === id)?.focus({ preventScroll: true });
  });
}

async function submitPurchaseGoal(data, editing) {
  const name = requiredText(data, 'name', '目標名');
  const amount = inputAmount(extractText(data, 'amount'));
  if (amount === null) throw new Error('購入に必要な金額は1〜999,999,999円の整数で入力してください。');
  const goal = { id: editing?.id ?? newId(), name, amount };
  await commit(ledger => {
    if (editing) {
      ledger.purchaseGoals = ledger.purchaseGoals.map(item => item.id === goal.id ? goal : item);
    } else {
      if (ledger.purchaseGoals.length >= APP.maxPurchaseGoals) throw new Error('購入目標は' + APP.maxPurchaseGoals + '件まで登録できます。');
      ledger.purchaseGoals.push(goal);
    }
  });
  done('購入目標を保存しました。');
}

function focusPurchase(action, id) {
  const controls = main.querySelectorAll(`[data-action="${action}"]:not(:disabled)`);
  const control = [...controls].find(item => !id || item.dataset.id === id);
  control?.focus({ preventScroll: true });
  return Boolean(control);
}

function openSimulation() {
  if (state.mask) {
    notify('金額を表示してからシミュレーションを開いてください。', true);
    return;
  }
  const month = todayISO().slice(0, 7);
  if (state.ledger.purchasePlan?.baseMonth !== month || !state.ledger.purchaseGoals.length) {
    render();
    notify('今月の購入予算と目標を設定してください。', true);
    return;
  }
  state.simulation = {
    order: state.ledger.purchaseGoals.map(goal => goal.id),
    adjustments: [...state.ledger.purchaseAdjustments],
    showAdjustments: false,
  };
  render();
  focusPurchase('add-purchase-adjustment') || focusPurchase('close-simulation');
}

function closeSimulation() {
  state.simulation = null;
  closeDialog(false);
  render();
  if (!focusPurchase('open-simulation')) focusPurchase('edit-purchase-plan');
}

function movePurchaseGoal(id, direction) {
  const order = state.simulation.order;
  const index = order.indexOf(id);
  const next = index + direction;
  if (index < 0 || next < 0 || next >= order.length) return;
  [order[index], order[next]] = [order[next], order[index]];
  render();
  const up = 'move-purchase-goal-up';
  const down = 'move-purchase-goal-down';
  if (!focusPurchase(direction < 0 ? up : down, id)) focusPurchase(direction < 0 ? down : up, id);
  document.activeElement?.scrollIntoView({ block: 'nearest' });
  const name = state.ledger.purchaseGoals.find(goal => goal.id === id).name;
  announcer.textContent = name + 'を' + (next + 1) + '番目に移動しました。';
}

function submitPurchaseAdjustment(data, editing) {
  const simulation = state.simulation;
  if (!simulation || state.mask) throw new Error('シミュレーションを開いてください。');
  const name = requiredText(data, 'name', '内容');
  if (name.length > 48) throw new Error('内容は48文字以内で入力してください。');
  const kind = extractText(data, 'kind');
  if (!['income', 'expense'].includes(kind)) throw new Error('収入または支出を選択してください。');
  const month = extractText(data, 'month');
  if (!validMonth(month) || month < todayISO().slice(0, 7)) throw new Error('今月以降の年月を入力してください。');
  const amount = inputAmount(extractText(data, 'amount'));
  if (amount === null) throw new Error('金額は1〜999,999,999円の整数で入力してください。');
  const row = { id: editing?.id ?? newId(), name, month, kind, amount };
  if (editing) {
    simulation.adjustments = simulation.adjustments.map(item => item.id === row.id ? row : item);
  } else {
    if (simulation.adjustments.length >= APP.maxPurchaseAdjustments) throw new Error('登録できる仮収支は' + APP.maxPurchaseAdjustments + '件までです。');
    simulation.adjustments.push(row);
  }
  closeDialog(false);
  render();
  announcer.textContent = '仮収支を試算に反映し、購入予定月を再計算しました。';
  if (!editing || !focusPurchase('edit-purchase-adjustment', row.id)) focusPurchase('add-purchase-adjustment');
}

async function saveSimulation(element) {
  const simulation = state.simulation;
  if (state.mode !== 'live' || state.mask || !simulationChanged(state)) return;
  if (state.ledger.purchasePlan?.baseMonth !== todayISO().slice(0, 7)) {
    render();
    notify('今月の購入資金を更新してから保存してください。', true);
    return;
  }
  const panel = element.closest('.simulation-panel');
  busy = true;
  panel.setAttribute('aria-busy', 'true');
  element.disabled = true;
  try {
    await commit(ledger => {
      const goalsById = new Map(ledger.purchaseGoals.map(goal => [goal.id, goal]));
      if (simulation.order.length !== goalsById.size || simulation.order.some(id => !goalsById.has(id))) {
        throw new Error('購入目標を確認し、試算をやり直してください。');
      }
      ledger.purchaseGoals = simulation.order.map(id => goalsById.get(id));
      ledger.purchaseAdjustments = simulation.adjustments;
    });
    if (state.simulation === simulation) {
      closeSimulation();
      notify('仮収支と優先順位を購入計画に保存しました。');
    }
  } finally {
    element.disabled = false;
    panel.removeAttribute('aria-busy');
    busy = false;
  }
}

async function readUpload(file, csv = false) {
  if (!(file instanceof File) || !file.size) throw new Error('ファイルを選択してください。');
  if (file.size > APP.maxFileBytes) throw new Error('16 MB 以下のファイルを選択してください。');
  const bytes = await file.arrayBuffer();
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    if (csv) {
      try {
        return new TextDecoder('shift_jis', { fatal: true }).decode(bytes);
      } catch {
        throw new Error('CSVを UTF-8 または Shift_JIS で保存してください。');
      }
    }
    throw new Error('UTF-8 の暗号化バックアップファイルを選択してください。');
  }
}

function dueRows() {
  return scheduledRows(state.ledger, state.month, todayISO());
}

async function submitConfirm(item) {
  if (item.intent === 'discard-simulation') {
    closeSimulation();
    notify('試算を取り消しました。');
    return;
  }
  const key = item.value;
  let message;
  await commit(ledger => {
    switch (item.intent) {
      case 'delete-tx':
        ledger.transactions = ledger.transactions.filter(row => row.id !== key);
        message = '取引を削除しました。';
        break;
      case 'delete-rule':
        ledger.rules = ledger.rules.filter(row => row.id !== key);
        ledger.skipped = ledger.skipped.filter(row => !row.startsWith(key + '/'));
        message = '定期取引を削除しました。';
        break;
      case 'delete-budget':
        ledger.budgets = ledger.budgets.filter(row => row.month !== state.month || row.category !== key);
        message = '予算を削除しました。';
        break;
      case 'delete-shift':
        ledger.student.shifts = ledger.student.shifts.filter(row => row.id !== key);
        message = 'シフトを削除しました。';
        break;
      case 'delete-bill':
        ledger.student.bills = ledger.student.bills.filter(row => row.id !== key);
        message = 'カードの支払いを削除しました。';
        break;
      case 'delete-purchase-goal':
        ledger.purchaseGoals = ledger.purchaseGoals.filter(row => row.id !== key);
        message = '購入目標を削除しました。';
        break;
      case 'archive-account':
      case 'archive-category': {
        const list = item.intent === 'archive-account' ? ledger.accounts : ledger.categories;
        const row = list.find(item => item.id === key);
        if (!row) throw new Error('対象が見つかりません。');
        row.archived = !row.archived;
        message = row.archived ? '保管しました。' : '保管から戻しました。';
        break;
      }
      case 'copy-budgets': {
        const additions = copyStats(ledger, state.month);
        ledger.budgets.push(...additions);
        message = additions.length + ' 件の予算をコピーしました。';
        break;
      }
      case 'apply-due':
      case 'record-due': {
        const dues = dueRows().filter(row => row.status === 'due' && (!key || row.key === key));
        if (!dues.length) throw new Error('記録できる予定がありません。');
        ledger.transactions.push(...dues.map(row => transactionFromSchedule(row, newId())));
        message = dues.length + ' 件の定期取引を記録しました。';
        break;
      }
      case 'skip-due': {
        if (!dueRows().some(row => row.status === 'due' && row.key === key)) throw new Error('見送る予定がありません。');
        ledger.skipped.push(key);
        message = 'この予定を見送りました。';
        break;
      }
      case 'unskip-due':
        ledger.skipped = ledger.skipped.filter(row => row !== key);
        message = '見送った予定を戻しました。';
        break;
      default: throw new Error('操作を確認してください。');
    }
  });
  done(message);
}

async function submitForm(type, data, activeModal) {
  switch (type) {
    case 'unlock': {
      const gen = sessionGeneration;
      const saved = await loadVault();
      if (!saved) {
        envelope = null;
        state.hasVault = false;
        leaveLive('demo');
        notify('このブラウザーに保存された家計簿が見つかりません。', true);
        return;
      }
      const opened = await unlockLedger(saved, extractText(data, 'passphrase'));
      if (gen === sessionGeneration) await activate(opened.ledger, opened.material, saved, pendingUnlock);
      return;
    }
    case 'setup': {
      const gen = sessionGeneration;
      const phrase = phrasePair(data);
      const secret = phrase ? await deriveKey(phrase) : await makeDeviceKey();
      const initial = validateLedger(activeModal.initial);
      const saved = await sealLedger(initial, secret);
      if (gen !== sessionGeneration) return;
      await replaceVault(null, saved);
      if (gen !== sessionGeneration) return;
      if (activeModal.savedMonth) state.month = activeModal.savedMonth;
      await activate(initial, secret, saved, activeModal.next);
      if (!activeModal.next) notify(activeModal.pending ? '最初の取引を保存しました。' : 'このブラウザーで記録を始められます。');
      return;
    }
    case 'job': await submitJob(data); return;
    case 'shift': await submitShift(data, activeModal); return;
    case 'card-bill': await submitCardBill(data, activeModal); return;
    case 'spending-batch': await submitBatch(data); return;
    case 'quick-presets': await submitQuick(data); return;
    case 'tx':
    case 'rule': await submitMovement(data, activeModal); return;
    case 'account':
    case 'category': await submitName(data, activeModal); return;
    case 'budget': await submitBudget(data); return;
    case 'purchase-plan': await submitPurchasePlan(data, activeModal.month); return;
    case 'purchase-goal': await submitPurchaseGoal(data, activeModal.goal); return;
    case 'purchase-adjustment': submitPurchaseAdjustment(data, activeModal.adjustment); return;
    case 'month': {
      const value = extractText(data, 'month');
      if (!validMonth(value)) throw new Error('表示する年月を確認してください。');
      switchMonth(value, true);
      return;
    }
    case 'appearance': {
      const title = requiredText(data, 'title', '家計簿の名前');
      const preferences = { accent: extractText(data, 'accent'), startView: extractText(data, 'startView') };
      await commit(ledger => Object.assign(ledger, { title, preferences }));
      done('表示設定を保存しました。');
      return;
    }
    case 'pass-change': {
      if (state.protected) await unlockLedger(envelope, extractText(data, 'current'));
      const phrase = phrasePair(data);
      const disable = state.protected && data.has('disablePass');
      if (disable && phrase) throw new Error('パスフレーズの入力欄を空にしてから保存してください。');
      const next = disable ? await makeDeviceKey() : await deriveKey(phrase);
      await commit(() => {}, next);
      done(disable ? '次回からこのブラウザーでそのまま開けます。' : 'パスフレーズを保存しました。');
      return;
    }
    case 'erase': {
      if (!data.has('eraseConfirm')) throw new Error('削除の確認が必要です。');
      if (state.protected) await unlockLedger(envelope, extractText(data, 'current'));
      if (state.mode !== 'live' || !envelope) return;
      await replaceVault(envelope.rev, null);
      envelope = null;
      state.hasVault = false;
      state.protected = false;
      leaveLive('demo');
      notify('このブラウザーの家計簿を削除しました。');
      return;
    }
    case 'backup-file': {
      const raw = await readUpload(data.get('file'));
      let file;
      try { file = JSON.parse(raw); } catch { throw new Error('バックアップファイルの形式を確認してください。'); }
      const restored = await unlockLedger(file, extractText(data, 'passphrase'), 'backup');
      if (modal === activeModal) present({ kind: 'backup-preview', restored });
      return;
    }
    case 'backup-password':
      await downloadBackup(await deriveKey(phrasePair(data)));
      closeDialog();
      return;
    case 'backup-apply': {
      const restore = activeModal.restored;
      if (state.mode === 'live') {
        if (!data.has('restoreConfirm')) throw new Error('置き換えの確認が必要です。');
        await commit(ledger => Object.assign(ledger, restore.ledger));
        state.simulation = null;
        done('バックアップから家計簿を復元しました。');
      } else {
        const gen = sessionGeneration;
        const secret = data.has('deviceRestore') ? await makeDeviceKey() : restore.material;
        const saved = await sealLedger(restore.ledger, secret);
        if (gen !== sessionGeneration) return;
        await replaceVault(null, saved);
        if (gen !== sessionGeneration) return;
        activate(restore.ledger, secret, saved);
        notify('バックアップから家計簿を復元しました。');
      }
      return;
    }
    case 'csv-file': {
      const file = await readUpload(data.get('file'), true);
      if (modal === activeModal) present({ kind: 'csv-preview', result: previewCsv(file, state.ledger) });
      return;
    }
    case 'csv-apply': {
      const { rows, errors } = activeModal.result;
      if (errors.length || !rows.length) throw new Error('取り込める有効な行がありません。');
      await commit(ledger => ledger.transactions.push(...rows.map(row => ({ ...row, id: newId() }))));
      done(rows.length + ' 件の取引を取り込みました。');
      return;
    }
    case 'confirm': await submitConfirm(activeModal); return;
    default: throw new Error('操作を確認してください。');
  }
}

document.addEventListener('submit', async event => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement) || !form.dataset.form) return;
  event.preventDefault();
  if (busy) return;
  const activeModal = modal;
  const controls = [...form.querySelectorAll('button[type="submit"]')];
  const data = new FormData(form);
  busy = true;
  controls.forEach(control => { control.disabled = true; });
  form.setAttribute('aria-busy', 'true');
  const alert = form.querySelector('.form-error');
  if (alert) {
    alert.hidden = true;
    alert.textContent = '';
  }
  try {
    await submitForm(form.dataset.form, data, activeModal);
  } catch (error) {
    if (alert?.isConnected) {
      alert.textContent = error.message || '操作を完了できませんでした。';
      alert.hidden = false;
      alert.focus({ preventScroll: true });
    } else if (form.isConnected) notify('操作を完了できませんでした。', true);
  } finally {
    for (const key of ['passphrase', 'repeat', 'current']) data.delete(key);
    controls.forEach(control => { control.disabled = false; });
    form.removeAttribute('aria-busy');
    busy = false;
  }
});

function updateMovementKind(element) {
  const form = element.closest('form');
  const kind = element.dataset.kind;
  const kindInput = form.elements.namedItem('kind');
  kindInput.value = kind;
  for (const item of form.querySelectorAll('[data-action="form-kind"]')) item.setAttribute('aria-pressed', String(item.dataset.kind === kind));
  if (modal.kind === 'category') return;
  const model = state.mode === 'live' ? state.ledger : modal.model;
  const category = form.elements.namedItem('category');
  const account = form.elements.namedItem('account');
  const to = form.elements.namedItem('to');
  const values = movementOptions(model, kind, modal.original?.category ?? '', account.value, modal.original?.to ?? '');
  category.innerHTML = options(values.categories, category.value);
  to.innerHTML = options(values.targets, to.value);
  const transfer = kind === 'transfer';
  form.querySelector('[data-movement-label="account"]').textContent = transfer ? '振替元' : '口座';
  for (const [field, visible] of [[category, !transfer], [to, transfer]]) {
    field.closest('[data-movement-field]').hidden = !visible;
    field.disabled = !visible;
    field.required = visible;
  }
}

function updateChoice(event) {
  const field = event.target;
  if (!(field instanceof HTMLSelectElement) || !modal || !dialog.contains(field)) return;
  const form = field.form;
  if (['tx', 'rule'].includes(modal.kind) && field.name === 'account' && form.elements.namedItem('kind').value === 'transfer') {
    const model = state.mode === 'live' ? state.ledger : modal.model;
    const to = form.elements.namedItem('to');
    const { targets } = movementOptions(model, 'transfer', '', field.value, modal.original?.to ?? '');
    to.innerHTML = options(targets, to.value);
  }
  if (['account', 'category'].includes(modal.kind)) {
    const color = form.elements.namedItem('color').value;
    const shape = modal.kind === 'account' ? ACCOUNT_TYPES[form.elements.namedItem('type').value].icon : form.elements.namedItem('icon').value;
    const preview = form.querySelector('[data-icon-preview]');
    preview.firstElementChild.outerHTML = recordIcon(shape, color);
    hydrate(preview);
  }
  if (modal.kind === 'budget' && field.name === 'category') {
    const saved = state.ledger.budgets.find(row => row.month === state.month && row.category === field.value);
    form.elements.namedItem('amount').value = saved?.amount ?? '';
    form.querySelector('[data-budget-remove]').innerHTML = saved ? button('この予算を削除', 'delete-budget', 'trash', escValue('id', field.value), 'ghost danger-text') : '';
  }
}

function updateFilter(event) {
  const field = event.target;
  const key = field.dataset?.filter;
  if (event.isComposing || !key || !Object.hasOwn(state.filters, key)) return;
  if (['from', 'to'].includes(key) && field.value && !validDate(field.value)) return;
  state.filters[key] = field.value;
  state.page = 1;
  renderResults();
}

document.addEventListener('input', event => {
  if (event.target.dataset?.filter === 'query') updateFilter(event);
});
document.addEventListener('compositionend', event => {
  if (event.target.dataset?.filter === 'query') updateFilter(event);
});
document.addEventListener('change', event => {
  if (event.target.dataset?.filter !== 'query') updateFilter(event);
  updateChoice(event);
});
main.addEventListener('toggle', event => {
  if (state.simulation && event.target.matches('details[data-adjustment-list]')) {
    state.simulation.showAdjustments = event.target.open;
  }
}, true);

async function handleAction(element) {
  const { action, id, key } = element.dataset;
  switch (action) {
    case 'edit-job':
      if (!state.mask) requirePersonal(() => present({ kind: 'job' }));
      else notify('金額を表示してから時給を編集してください。', true);
      return;
    case 'select-shift-date': {
      const date = element.dataset.date;
      if (!validDate(date) || !date.startsWith(state.month)) return;
      state.shiftDay = date;
      render();
      main.querySelector('.calendar-day[aria-pressed="true"]')?.focus({ preventScroll: true });
      return;
    }
    case 'add-shift':
    case 'edit-shift':
      requirePersonal(() => {
        const date = element.dataset.date;
        const row = state.ledger.student.shifts.find(item => item.id === id);
        if (!state.ledger.student.job) present({ kind: 'job' });
        else if (row || action === 'add-shift') present({ kind: 'shift', row, date: validDate(date) ? date : todayISO() });
      });
      return;
    case 'add-bill':
    case 'edit-bill':
      if (state.mask) { notify('金額を表示してから支払いを編集してください。', true); return; }
      requirePersonal(() => {
        const row = state.ledger.student.bills.find(item => item.id === id);
        const date = state.today.startsWith(state.month) ? state.today : state.month + '-01';
        if (row || action === 'add-bill') present({ kind: 'card-bill', row, date });
      });
      return;
    case 'delete-shift':
    case 'delete-bill':
      confirm(action === 'delete-shift' ? 'シフトを削除' : 'カードの支払いを削除', 'この記録を削除します。', '削除する', action, id, true);
      return;
    case 'show-bill-month': switchMonth(element.dataset.date.slice(0, 7)); return;
    case 'toggle-bill':
      requirePersonal(() => directSave(async () => {
        const row = state.ledger.student.bills.find(item => item.id === id);
        if (!row) return;
        await commit(ledger => studentEntry(ledger.student.bills, { ...row, paid: !row.paid }));
        done(row.paid ? '未払いに戻しました。' : '支払い済みにしました。');
      }));
      return;
    case 'batch-spending':
      if (state.mask) { notify('金額を表示してから支出を入力してください。', true); return; }
      requirePersonal(() => {
        const date = state.view !== 'spending' || state.today.startsWith(state.month) ? state.today : state.month + '-01';
        present({ kind: 'spending-batch', date });
      });
      return;
    case 'edit-quick':
      if (state.mask) { notify('金額を表示してからクイック追加を編集してください。', true); return; }
      requirePersonal(() => present({ kind: 'quick-presets' }));
      return;
    case 'use-quick':
      if (state.mode === 'demo' && state.hasVault) requirePersonal();
      else requirePersonal(() => useQuick(id));
      return;
    case 'undo-quick':
      if (lastQuick && state.mode === 'live') await directSave(async () => {
        const id = lastQuick;
        await commit(ledger => { ledger.transactions = ledger.transactions.filter(row => row.id !== id); });
        lastQuick = null;
        done('直前のクイック追加を取り消しました。');
      });
      return;
    case 'mask':
      if (menu.open) menu.close();
      state.mask = !state.mask;
      if (state.mask && state.filters.sort === 'amount') state.filters.sort = 'newest';
      render();
      const toggle = document.querySelector('#topbar [data-action="mask"]');
      (toggle?.getClientRects().length ? toggle : document.querySelector('[data-action="mobile-menu"]'))?.focus({ preventScroll: true });
      return;
    case 'new-tx': openTx(); return;
    case 'open-tx': {
      const row = txById(id);
      if (row) present({ kind: 'tx-detail', row });
      return;
    }
    case 'edit-tx':
    case 'duplicate-tx': {
      const row = txById(id);
      if (row) openTx(row, action === 'duplicate-tx');
      return;
    }
    case 'delete-tx': {
      const row = txById(id);
      if (row && state.mode === 'live') confirm('取引を削除', row.scheduledKey
        ? 'この取引を削除します。定期取引の予定は未記録に戻ります。'
        : 'この取引を削除します。口座残高と収支の集計も更新されます。', '削除する', 'delete-tx', id, true);
      return;
    }
    case 'new-account': requirePersonal(() => present({ kind: 'account' })); return;
    case 'new-category': requirePersonal(() => present({ kind: 'category' })); return;
    case 'edit-account':
    case 'edit-category': {
      const account = action === 'edit-account';
      if (account && state.mask) {
        notify('金額を表示してから口座を編集してください。', true);
        return;
      }
      if (state.mode === 'demo') { present({ kind: 'demo-info' }); return; }
      const row = account ? accountById(id) : categoryById(id);
      if (row) present({ kind: account ? 'account' : 'category', row });
      return;
    }
    case 'archive-account':
    case 'archive-category': {
      const row = action === 'archive-account' ? accountById(id) : categoryById(id);
      if (!row) return;
      confirm(row.archived ? '保管から戻す' : '保管する', row.archived
        ? '新しい取引で選べるようにします。'
        : '過去の記録を保ったまま、新しい取引の選択肢から外します。関連する定期取引は停止されます。',
      row.archived ? '保管から戻す' : '保管する', action, id);
      return;
    }
    case 'new-budget':
    case 'edit-budget':
      if (state.mask) { notify('金額を表示してから予算を編集してください。', true); return; }
      requirePersonal(() => present({ kind: 'budget', category: state.ledger.categories.some(row => row.id === id) ? id : '' }));
      return;
    case 'delete-budget':
      confirm('予算を削除', '選択した月のこの予算を削除します。', '削除する', action, id ?? '', true);
      return;
    case 'copy-budgets':
      requirePersonal(() => {
        const count = copyStats(state.ledger, state.month).length;
        if (count) confirm('前月の予算をコピー', '前月の予算から ' + count + ' 件を追加します。設定済みの予算はそのまま使います。', 'コピーする', action);
        else notify('追加できる前月の予算はありません。', true);
      });
      return;
    case 'edit-purchase-plan':
    case 'new-purchase-goal':
    case 'edit-purchase-goal':
      if (state.mask) { notify('金額を表示してから購入計画を編集してください。', true); return; }
      requirePersonal(() => {
        if (action === 'edit-purchase-plan') {
          present({ kind: 'purchase-plan', month: todayISO().slice(0, 7) });
        } else {
          const goal = state.ledger.purchaseGoals.find(row => row.id === id);
          if (goal || action === 'new-purchase-goal') present({ kind: 'purchase-goal', goal });
        }
      });
      return;
    case 'delete-purchase-goal':
      if (modal?.kind === 'purchase-goal' && modal.goal) {
        confirm('購入目標を削除', '「' + modal.goal.name + '」を削除し、以降の購入予定月を再計算します。', '削除する', action, modal.goal.id, true);
      }
      return;
    case 'open-simulation': openSimulation(); return;
    case 'close-simulation':
      if (simulationChanged(state)) {
        confirm('試算を閉じる', '試算で変更した仮収支と順番を取り消します。', '変更を取り消す', 'discard-simulation');
      } else closeSimulation();
      return;
    case 'add-purchase-adjustment':
    case 'edit-purchase-adjustment': {
      if (!state.simulation || state.mask) return;
      const adjustment = state.simulation.adjustments.find(row => row.id === id);
      if (adjustment || action === 'add-purchase-adjustment') {
        present({ kind: 'purchase-adjustment', adjustment, month: todayISO().slice(0, 7) });
      }
      return;
    }
    case 'remove-purchase-adjustment':
      if (!state.simulation || state.mask) return;
      state.simulation.adjustments = state.simulation.adjustments.filter(row => row.id !== id);
      render();
      announcer.textContent = '仮収支を外し、購入予定月を再計算しました。';
      if (!focusPurchase('add-purchase-adjustment')) focusPurchase('close-simulation');
      return;
    case 'move-purchase-goal-up':
    case 'move-purchase-goal-down':
      if (state.simulation && !state.mask) movePurchaseGoal(id, action === 'move-purchase-goal-up' ? -1 : 1);
      return;
    case 'save-simulation': await saveSimulation(element); return;
    case 'new-rule': requirePersonal(() => openRule()); return;
    case 'edit-rule': {
      const row = ruleById(id);
      if (state.mode === 'demo') present({ kind: 'demo-info' });
      else if (row) openRule(row);
      return;
    }
    case 'delete-rule':
      confirm('定期取引を削除', '定期取引の予定を削除します。記録した取引は取引一覧から確認できます。', '削除する', action, id, true);
      return;
    case 'record-due':
    case 'apply-due':
      if (state.mode === 'demo') { present({ kind: 'demo-info' }); return; }
      confirm('定期取引を記録', (action === 'apply-due' ? '今表示している月の、期限が来た未記録の予定を一括で登録します。' : 'この予定を取引として登録します。'), '記録する', action, key ?? '');
      return;
    case 'skip-due':
    case 'unskip-due':
      if (state.mode === 'demo') { present({ kind: 'demo-info' }); return; }
      confirm(action === 'skip-due' ? 'この予定を見送る' : 'この予定を戻す',
        action === 'skip-due' ? 'この日付の予定を今回だけ見送ります。一覧から元に戻せます。' : 'この予定を記録できる状態に戻します。',
        action === 'skip-due' ? '見送る' : '戻す', action, key);
      return;
    case 'previous-month': switchMonth(shiftMonth(state.month, -1), false, action); return;
    case 'next-month': switchMonth(shiftMonth(state.month, 1), false, action); return;
    case 'chart-month': switchMonth(element.dataset.month); return;
    case 'current-month': switchMonth(todayISO().slice(0, 7), true); return;
    case 'month-dialog': present({ kind: 'month' }); return;
    case 'report-range':
      state.reportRange = Number(element.dataset.range) === 12 ? 12 : 6;
      render();
      document.querySelector('[data-action="report-range"][data-range="' + state.reportRange + '"]')?.focus({ preventScroll: true });
      return;
    case 'tx-next':
    case 'tx-prev':
      state.page = Math.max(1, state.page + (action === 'tx-next' ? 1 : -1));
      renderResults();
      document.querySelector('#tx-results .pagination button:not(:disabled)')?.focus({ preventScroll: true });
      return;
    case 'clear-filters': resetFilters(); render(); document.querySelector('[data-filter="query"]')?.focus(); return;
    case 'privacy-info': present({ kind: 'privacy' }); return;
    case 'demo-info': present({ kind: 'demo-info' }); return;
    case 'personal': requirePersonal(); return;
    case 'view-demo': leaveLive('demo'); main.focus({ preventScroll: true }); return;
    case 'lock': if (state.protected) leaveLive('locked'); return;
    case 'appearance': requirePersonal(() => present({ kind: 'appearance' })); return;
    case 'change-pass': requirePersonal(() => present({ kind: 'pass-change' })); return;
    case 'erase-ledger': requirePersonal(() => present({ kind: 'erase' })); return;
    case 'back-to-draft': if (modal?.pending) present(modal.pending); return;
    case 'form-kind': updateMovementKind(element); return;
    case 'backup-export':
      if (material?.device) { present({ kind: 'backup-password' }); return; }
      busy = true;
      try { await downloadBackup(); } finally { busy = false; }
      return;
    case 'backup-import':
      if (state.mode === 'demo' && state.hasVault) requirePersonal(() => present({ kind: 'backup-file' }));
      else present({ kind: 'backup-file' });
      return;
    case 'csv-import': requirePersonal(() => present({ kind: 'csv-file' })); return;
    case 'csv-file': present({ kind: 'csv-file' }); return;
    case 'csv-template': showFile(APP.name + '-取引テンプレート.csv', csvTemplate(), 'text/csv;charset=utf-8'); return;
    case 'csv-export-list':
    case 'csv-export-all': {
      if (state.mask) return;
      const records = action === 'csv-export-list' ? filteredTransactions(state) : state.ledger.transactions;
      showFile(APP.name + '-' + (action === 'csv-export-list' && state.filters.scope === 'month' ? state.month : state.today) + '.csv', exportCsv(records, maps(state.ledger)), 'text/csv;charset=utf-8');
      notify('CSVを書き出しました。');
      return;
    }
    case 'close-dialog': closeDialog(); return;
    case 'mobile-menu': if (!menu.open) menu.showModal(); return;
    case 'close-menu': if (menu.open) menu.close(); return;
    case 'dismiss-toast': dismissToast(); return;
  }
}

document.addEventListener('click', async event => {
  const anchor = event.target.closest?.('a[href^="#"]');
  if (anchor && routeNames.has(anchor.getAttribute('href').slice(1))) {
    if (busy) event.preventDefault();
    else if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) {
      event.preventDefault();
      const view = anchor.getAttribute('href').slice(1);
      if (location.hash !== '#' + view) {
        try { history.pushState(null, '', '#' + view); }
        catch { location.hash = view; }
      }
      dismissToast();
      route(view);
    }
    return;
  }
  const element = event.target.closest?.('button[data-action]');
  if (!element || element.disabled || busy) return;
  if (element.dataset.action !== 'dismiss-toast') dismissToast();
  try {
    await handleAction(element);
  } catch (error) {
    notify(error.message || '操作を完了できませんでした。', true);
  }
});

render();
try {
  envelope = await loadVault();
  state.hasVault = Boolean(envelope);
  state.protected = envelope?.version === 1;
  if (envelope?.version === 2) {
    const opened = await unlockLedger(envelope, null);
    activate(opened.ledger, opened.material, envelope);
  } else state.mode = state.hasVault ? 'locked' : 'demo';
} catch (error) {
  state.mode = 'demo';
  state.bootIssue = error.message;
}
render();

}
})().catch(error => {
  console.error(error);
  const main = document.getElementById("main");
  main.textContent = "つかうぶんを起動できませんでした。最新版のブラウザーで開き直してください。";
});
