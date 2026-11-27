// Router and interactive views for HearthLedger.

import { INITIAL_BUDGETS, INITIAL_TRANSACTIONS, MONTHLY_INCOME, SAVINGS_GOALS, UPCOMING_BILLS } from './data.js';
import { computeSummary, fmtUsd } from './calc.js';

const root = document.getElementById('app');
const transactions = INITIAL_TRANSACTIONS.slice();
let filterCat = 'all';

function esc(s) {
  return String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function renderOverview() {
  const sum = computeSummary(MONTHLY_INCOME, INITIAL_BUDGETS, transactions);
  const catName = Object.fromEntries(INITIAL_BUDGETS.map((b) => [b.id, b.name]));

  const catsHtml = INITIAL_BUDGETS.map((b) => {
    const spent = sum.spentByCat[b.id] || 0;
    const pct = Math.min(100, Math.round((spent / b.limit) * 100));
    const cls = spent > b.limit ? 'over' : pct >= 85 ? 'warn' : '';
    const pill = spent > b.limit ? 'pill-over' : pct >= 85 ? 'pill-warn' : 'pill-ok';
    return `
      <div class="cat-row">
        <div class="cat-head">
          <span>${esc(b.name)} <small style="color:var(--muted)">(${b.group})</small></span>
          <span>${fmtUsd(spent)} / ${fmtUsd(b.limit)} <span class="pill ${pill}">${pct}%</span></span>
        </div>
        <div class="bar"><div class="bar-fill ${cls}" style="width:${pct}%"></div></div>
      </div>`;
  }).join('');

  const recentRows = transactions.slice(-6).reverse().map((t) => `
    <tr>
      <td>${esc(t.date)}</td>
      <td><strong>${esc(t.merchant)}</strong><div style="font-size:11px;color:var(--muted)">${esc(t.note)}</div></td>
      <td>${esc(catName[t.category] || t.category)}</td>
      <td><strong>${fmtUsd(t.amount)}</strong></td>
    </tr>`).join('');

  return `
    <section class="kpi-grid">
      <div class="card"><div class="kpi-label">Monthly Take-Home</div><div class="kpi-val">${fmtUsd(MONTHLY_INCOME)}</div><div class="kpi-sub">Two-earner household net</div></div>
      <div class="card"><div class="kpi-label">Spent in Nov 2026</div><div class="kpi-val">${fmtUsd(sum.totalSpent)}</div><div class="kpi-sub">Of ${fmtUsd(sum.totalBudget)} planned</div></div>
      <div class="card"><div class="kpi-label">Cashflow Remaining</div><div class="kpi-val" style="color:var(--green)">${fmtUsd(sum.remaining)}</div><div class="kpi-sub">Available for savings &amp; buffer</div></div>
      <div class="card"><div class="kpi-label">Savings Rate</div><div class="kpi-val">${sum.savingsRate}%</div><div class="kpi-sub">Target: 20%+ monthly</div></div>
    </section>

    <section class="split">
      <div class="card">
        <h2>Envelope Budgets (November 2026)</h2>
        ${catsHtml}
      </div>
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div class="card">
          <h2>50 / 30 / 20 Cashflow Check</h2>
          <div class="rule-bar">
            <div style="width:${sum.needsPct}%;background:#157347" title="Needs"></div>
            <div style="width:${sum.wantsPct}%;background:#f59e0b" title="Wants"></div>
            <div style="width:${sum.savingsRate}%;background:#1d4ed8" title="Savings"></div>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;">
            <span style="color:#157347">Needs ${sum.needsPct}% (50% target)</span>
            <span style="color:#b45309">Wants ${sum.wantsPct}%</span>
            <span style="color:#1d4ed8">Saved ${sum.savingsRate}%</span>
          </div>
        </div>
        <div class="card">
          <h2>Recent Activity</h2>
          <table><thead><tr><th>Date</th><th>Merchant</th><th>Category</th><th>Amount</th></tr></thead><tbody>${recentRows}</tbody></table>
        </div>
      </div>
    </section>`;
}

function renderTransactions() {
  const catName = Object.fromEntries(INITIAL_BUDGETS.map((b) => [b.id, b.name]));
  const filtered = filterCat === 'all' ? transactions : transactions.filter((t) => t.category === filterCat);
  const rows = filtered.slice().reverse().map((t) => `
    <tr><td>${esc(t.date)}</td><td><strong>${esc(t.merchant)}</strong></td><td>${esc(catName[t.category])}</td><td>${esc(t.note)}</td><td><strong>${fmtUsd(t.amount)}</strong></td></tr>`).join('');
  return `
    <div class="card" style="margin:18px 0;">
      <h2>Log Expense &amp; Filter Ledger</h2>
      <form id="tx-form" class="form-row">
        <input id="tx-merchant" required placeholder="Merchant (e.g. Trader Joe's)">
        <select id="tx-cat">${INITIAL_BUDGETS.map((b) => `<option value="${b.id}">${esc(b.name)}</option>`).join('')}</select>
        <input id="tx-amount" type="number" min="1" step="1" required placeholder="Amount ($)">
        <button class="btn" type="submit">Add Expense</button>
      </form>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <strong style="font-size:13px;">Showing ${filtered.length} transactions</strong>
        <select id="tx-filter">
          <option value="all">All categories</option>
          ${INITIAL_BUDGETS.map((b) => `<option value="${b.id}"${filterCat === b.id ? ' selected' : ''}>${esc(b.name)}</option>`).join('')}
        </select>
      </div>
      <table><thead><tr><th>Date</th><th>Merchant</th><th>Category</th><th>Note</th><th>Amount</th></tr></thead><tbody>${rows}</tbody></table>
    </div>`;
}

function renderGoals() {
  const goalCards = SAVINGS_GOALS.map((g) => {
    const pct = Math.round((g.saved / g.target) * 100);
    return `
      <div class="card">
        <div class="kpi-label">Savings Goal · ETA ${esc(g.eta)}</div>
        <h2 style="margin-top:4px;">${esc(g.name)}</h2>
        <div class="kpi-val" style="font-size:21px;">${fmtUsd(g.saved)} <span class="kpi-sub">of ${fmtUsd(g.target)}</span></div>
        <div class="bar" style="margin:10px 0;"><div class="bar-fill" style="width:${pct}%"></div></div>
        <div class="kpi-sub">${pct}% funded · +${fmtUsd(g.monthly)}/mo auto-transfer</div>
      </div>`;
  }).join('');

  const billRows = UPCOMING_BILLS.map((b) => `<tr><td>${esc(b.due)}</td><td><strong>${esc(b.payee)}</strong></td><td>${fmtUsd(b.amount)}</td><td><span class="pill pill-ok">${esc(b.status)}</span></td></tr>`).join('');
  return `
    <section class="goal-grid" style="margin-top:18px;">${goalCards}</section>
    <div class="card" style="margin-bottom:24px;">
      <h2>Upcoming Bills Calendar</h2>
      <table><thead><tr><th>Due</th><th>Payee</th><th>Amount</th><th>Status</th></tr></thead><tbody>${billRows}</tbody></table>
    </div>`;
}

function render() {
  const hash = window.location.hash || '#/';
  const route = hash.startsWith('#/transactions') ? 'transactions' : hash.startsWith('#/goals') ? 'goals' : 'overview';
  document.querySelectorAll('.nav a').forEach((a) => a.classList.toggle('active', a.getAttribute('data-nav') === route));
  root.innerHTML = route === 'transactions' ? renderTransactions() : route === 'goals' ? renderGoals() : renderOverview();

  if (route === 'transactions') {
    document.getElementById('tx-filter')?.addEventListener('change', (e) => { filterCat = e.target.value; render(); });
    document.getElementById('tx-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const merchant = document.getElementById('tx-merchant').value.trim();
      const category = document.getElementById('tx-cat').value;
      const amount = Number(document.getElementById('tx-amount').value);
      if (merchant && amount > 0) {
        transactions.push({ id: Date.now(), date: '2026-11-27', merchant, category, amount, note: 'Added in ledger' });
        render();
      }
    });
  }
}

window.addEventListener('hashchange', render);
render();
