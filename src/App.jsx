import { useState } from 'react'
import './App.css'
import Summary from './Summary'
import SpendingChart from './SpendingChart'
import TransactionForm from './TransactionForm'
import TransactionList from './TransactionList'

const initialTransactions = [
  { id: 1, description: "Salary",         amount: 5000, type: "income",  category: "salary",        date: "2025-01-01" },
  { id: 2, description: "Rent",           amount: 1200, type: "expense", category: "housing",       date: "2025-01-02" },
  { id: 3, description: "Groceries",      amount: 150,  type: "expense", category: "food",          date: "2025-01-03" },
  { id: 4, description: "Freelance Work", amount: 800,  type: "expense", category: "salary",        date: "2025-01-05" },
  { id: 5, description: "Electric Bill",  amount: 95,   type: "expense", category: "utilities",     date: "2025-01-06" },
  { id: 6, description: "Dinner Out",     amount: 65,   type: "expense", category: "food",          date: "2025-01-07" },
  { id: 7, description: "Gas",            amount: 45,   type: "expense", category: "transport",     date: "2025-01-08" },
  { id: 8, description: "Netflix",        amount: 15,   type: "expense", category: "entertainment", date: "2025-01-10" },
];

function App() {
  const [transactions, setTransactions] = useState(initialTransactions);

  const handleAdd = (transaction) => {
    setTransactions([...transactions, transaction]);
  };

  const month = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-brand">
          <div className="brand-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="1" x2="12" y2="23"/>
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
            </svg>
          </div>
          <div>
            <h1 className="brand-name">Ledger</h1>
            <p className="brand-sub">Personal Finance Tracker</p>
          </div>
        </div>
        <span className="meta-date">{month}</span>
      </header>

      <main className="app-main">
        <Summary transactions={transactions} />
        <div className="mid-row">
          <SpendingChart transactions={transactions} />
          <TransactionForm onAdd={handleAdd} />
        </div>
        <TransactionList transactions={transactions} />
      </main>
    </div>
  );
}

export default App
