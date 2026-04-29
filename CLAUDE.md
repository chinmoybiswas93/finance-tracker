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

This is a React 19 + Vite single-page app. All application logic lives in one file: `src/App.jsx`. There are no sub-components, routing, state management library, or backend — state is held in-memory via `useState` and resets on page refresh.

**Transaction data shape:**
```js
{ id: number, description: string, amount: string, type: "income"|"expense", category: string, date: "YYYY-MM-DD" }
```

**Known bug (intentional, for course exercises):** `amount` is stored as a string from the form input. The `totalIncome` / `totalExpenses` `reduce` calls use `sum + t.amount`, which concatenates strings instead of summing numbers. Fix requires parsing `amount` to a number (e.g. `parseFloat(t.amount)`) either at entry time or in the reduce.

**Categories** (hardcoded array): `food`, `housing`, `utilities`, `transport`, `entertainment`, `salary`, `other`.

Styles are in `src/App.css`. The `.delete-btn` class is defined but the delete feature is not yet implemented in the JSX.
