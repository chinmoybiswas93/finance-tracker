# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install      # install dependencies
npm run dev      # start dev server at http://localhost:5173
npm run build    # production build to dist/
npm run preview  # preview production build
npm run lint     # run ESLint
```

There is no test suite configured.

## Architecture

This is a React 19 + Vite single-page app with no routing, state management library, or backend — state is held in-memory via `useState` and resets on page refresh.

**Component structure:**
- `App.jsx` — holds `transactions` array state and `handleAdd` callback; renders the three child components.
- `Summary.jsx` — receives `transactions`, computes and displays income/expense/balance totals.
- `TransactionForm.jsx` — owns its own form state; calls `onAdd(transaction)` prop on submit.
- `TransactionList.jsx` — receives `transactions`, owns filter state (`filterType`, `filterCategory`).

**Transaction data shape:**
```js
{ id: number, description: string, amount: number, type: "income"|"expense", category: string, date: "YYYY-MM-DD" }
```

**Categories** (hardcoded in `TransactionForm` and `TransactionList`): `food`, `housing`, `utilities`, `transport`, `entertainment`, `salary`, `other`.

Styles are in `src/App.css`. The `.delete-btn` class is defined but the delete feature is not yet implemented.
