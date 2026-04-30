import { useState } from 'react'

const categories = ["food", "housing", "utilities", "transport", "entertainment", "salary", "other"];

const CATEGORY_CLASS = {
  food:          'cat-food',
  housing:       'cat-housing',
  utilities:     'cat-utilities',
  transport:     'cat-transport',
  entertainment: 'cat-entertainment',
  salary:        'cat-salary',
  other:         'cat-other',
};

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function TransactionList({ transactions }) {
  const [filterType, setFilterType]         = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");

  let filtered = transactions;
  if (filterType !== "all")     filtered = filtered.filter(t => t.type === filterType);
  if (filterCategory !== "all") filtered = filtered.filter(t => t.category === filterCategory);

  return (
    <div className="transactions">
      <div className="transactions-header">
        <div className="section-header" style={{ marginBottom: 0 }}>
          <div className="section-dot" />
          <h2 className="section-title">Transactions</h2>
        </div>
        <span className="tx-count">{filtered.length}</span>
      </div>

      <div className="filters">
        <select className="filter-select" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select className="filter-select" value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
          <option value="all">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
          ))}
        </select>
      </div>

      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Description</th>
            <th>Category</th>
            <th style={{ textAlign: 'right' }}>Amount</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(t => (
            <tr key={t.id}>
              <td className="td-date">{formatDate(t.date)}</td>
              <td className="td-description">{t.description}</td>
              <td>
                <span className={`category-badge ${CATEGORY_CLASS[t.category] || 'cat-other'}`}>
                  {t.category}
                </span>
              </td>
              <td className={`td-amount ${t.type === 'income' ? 'amount-income' : 'amount-expense'}`}>
                {t.type === 'income' ? '+' : '−'}${parseFloat(t.amount).toFixed(2)}
              </td>
            </tr>
          ))}
          {filtered.length === 0 && (
            <tr className="empty-row">
              <td colSpan="4">No transactions match the current filters.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionList
