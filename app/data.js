// Realistic November 2026 household budget figures, categories, transactions, goals, and bills.

export const MONTHLY_INCOME = 6850;

export const INITIAL_BUDGETS = [
  { id: 'housing', name: 'Housing & Mortgage', group: 'Needs', limit: 2150 },
  { id: 'groceries', name: 'Groceries & Pantry', group: 'Needs', limit: 720 },
  { id: 'utilities', name: 'Utilities & Internet', group: 'Needs', limit: 310 },
  { id: 'transport', name: 'Transit & Fuel', group: 'Needs', limit: 290 },
  { id: 'dining', name: 'Dining & Coffee', group: 'Wants', limit: 420 },
  { id: 'family', name: 'Kids, School & Activities', group: 'Needs', limit: 380 },
  { id: 'holiday', name: 'Holiday Gifts & Travel', group: 'Wants', limit: 550 },
  { id: 'health', name: 'Healthcare & Fitness', group: 'Needs', limit: 240 },
];

export const INITIAL_TRANSACTIONS = [
  { id: 1, date: '2026-11-01', merchant: 'Oakridge Mortgage Co.', category: 'housing', amount: 2150, note: 'Monthly P&I + escrow' },
  { id: 2, date: '2026-11-03', merchant: 'Trader Joe’s Market', category: 'groceries', amount: 184, note: 'Weekly produce & staples' },
  { id: 3, date: '2026-11-05', merchant: 'City Electric & Gas', category: 'utilities', amount: 198, note: 'Autumn heating + electric' },
  { id: 4, date: '2026-11-07', merchant: 'FiberNet Home 1Gbps', category: 'utilities', amount: 79, note: 'Monthly broadband' },
  { id: 5, date: '2026-11-09', merchant: 'Costco Wholesale', category: 'groceries', amount: 268, note: 'Bulk pantry & household' },
  { id: 6, date: '2026-11-11', merchant: 'Metro Transit & Shell', category: 'transport', amount: 146, note: 'Commuter pass + fuel' },
  { id: 7, date: '2026-11-14', merchant: 'Bistro Verde', category: 'dining', amount: 118, note: 'Family Friday dinner' },
  { id: 8, date: '2026-11-16', merchant: 'Maplewood Swim Club', category: 'family', amount: 210, note: 'November lessons' },
  { id: 9, date: '2026-11-18', merchant: 'Harbor Dental Care', category: 'health', amount: 145, note: 'Preventive checkup copay' },
  { id: 10, date: '2026-11-21', merchant: 'Whole Foods Market', category: 'groceries', amount: 196, note: 'Thanksgiving groceries' },
  { id: 11, date: '2026-11-23', merchant: 'Corner Roasters & Bakery', category: 'dining', amount: 64, note: 'Coffee beans & pastries' },
  { id: 12, date: '2026-11-26', merchant: 'Best Buy & Target Gifts', category: 'holiday', amount: 485, note: 'Early Black Friday gifts' },
  { id: 13, date: '2026-11-27', merchant: 'Shell Station #42', category: 'transport', amount: 68, note: 'Holiday travel fill-up' },
];

export const SAVINGS_GOALS = [
  { name: '6-Month Emergency Fund', saved: 19400, target: 24000, monthly: 750, eta: 'June 2027' },
  { name: 'Summer 2027 Family Trip', saved: 2850, target: 4200, monthly: 350, eta: 'March 2027' },
  { name: 'Roof & Appliance Reserve', saved: 5200, target: 8000, monthly: 300, eta: 'Sept 2027' },
];

export const UPCOMING_BILLS = [
  { due: 'Nov 29', payee: 'Auto Insurance (Semi-Annual)', amount: 142, status: 'Auto-pay ready' },
  { due: 'Dec 01', payee: 'Oakridge Mortgage Co.', amount: 2150, status: 'Scheduled' },
  { due: 'Dec 05', payee: 'City Electric & Gas', amount: 205, status: 'Estimated' },
  { due: 'Dec 07', payee: 'FiberNet Home 1Gbps', amount: 79, status: 'Auto-pay ready' },
];
