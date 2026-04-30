function fmt(n) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function fmtBalance(n) {
  const abs = Math.abs(n);
  const str = fmt(abs);
  if (n > 0) return `+$${str}`;
  if (n < 0) return `-$${str}`;
  return `$${str}`;
}

function Summary({ transactions }) {
  const totalIncome = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);

  const totalExpenses = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);

  const balance = totalIncome - totalExpenses;

  return (
    <div className="summary">
      <div className="summary-card income-card">
        <div className="card-header">
          <span className="card-label">Total Income</span>
          <div className="card-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>
            </svg>
          </div>
        </div>
        <p className="card-amount">${fmt(totalIncome)}</p>
      </div>

      <div className="summary-card expense-card">
        <div className="card-header">
          <span className="card-label">Total Expenses</span>
          <div className="card-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>
            </svg>
          </div>
        </div>
        <p className="card-amount">${fmt(totalExpenses)}</p>
      </div>

      <div className="summary-card balance-card">
        <div className="card-header">
          <span className="card-label">Net Balance</span>
          <div className="card-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
            </svg>
          </div>
        </div>
        <p className="card-amount" style={{ color: balance >= 0 ? 'var(--income)' : 'var(--expense)' }}>
          {fmtBalance(balance)}
        </p>
      </div>
    </div>
  );
}

export default Summary
