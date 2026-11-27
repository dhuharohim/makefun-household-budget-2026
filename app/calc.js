// Budget math: category totals, 50/30/20 allocation, remaining cashflow, and status badges.

export function computeSummary(income, budgets, transactions) {
  const spentByCat = Object.fromEntries(budgets.map((b) => [b.id, 0]));
  for (const tx of transactions) {
    spentByCat[tx.category] = (spentByCat[tx.category] || 0) + tx.amount;
  }
  const totalBudget = budgets.reduce((s, b) => s + b.limit, 0);
  const totalSpent = transactions.reduce((s, tx) => s + tx.amount, 0);
  const remaining = income - totalSpent;
  const savingsRate = Math.max(0, Math.round((remaining / income) * 100));

  let needsSpent = 0;
  let wantsSpent = 0;
  for (const b of budgets) {
    const val = spentByCat[b.id] || 0;
    if (b.group === 'Needs') needsSpent += val;
    else wantsSpent += val;
  }
  return {
    spentByCat,
    totalBudget,
    totalSpent,
    remaining,
    savingsRate,
    needsPct: Math.round((needsSpent / income) * 100),
    wantsPct: Math.round((wantsSpent / income) * 100),
  };
}

export function fmtUsd(n) {
  return `$${Math.round(n).toLocaleString('en-US')}`;
}
