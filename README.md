# Simple Sales Tracker

A small website that records sales for **Molitech Accessories** (a phone accessories shop)
and shows how much money has been made.

Built with plain **HTML, CSS and JavaScript**. No backend, no database, no APIs, no React.

## What it does

- **Dashboard** - shows total revenue, number of sales, items sold, and the 5 latest sales.
- **Record Sales** - add a sale: product name, quantity, price per item, date. The total is calculated for you.
- **Sales History** - see all sales in a table, search by product name, delete a sale, see overall revenue.

## How to run it

1. Unzip the folder.
2. Double-click `index.html`. It opens in your browser.
3. Use the menu at the top to move between the three pages.


## Folder structure

```
sales-tracker/
├── index.html        Dashboard page
├── sales.html        Record Sales page
├── history.html      Sales History page
├── css/
│   └── style.css     Colours, layout, table and form styling
└── js/
    ├── storage.js    Shared code: read and save sales, format money
    ├── dashboard.js  Dashboard totals and recent sales
    ├── sales.js      Form checking and saving a sale
    └── history.js    Table, search and delete
```

## How the data is saved

Sales are stored in the browser's **LocalStorage**. They stay after you refresh the page.

Each sale is an object like this:

```js
{ id: 1732600000000, product: "Charger", quantity: 2, price: 500, date: "2026-11-26", total: 1000 }
```

## Important note

LocalStorage keeps data **only in the same browser on the same device**.
If you clear the browser data or use another phone or computer, the sales will not be there.
It is not a secure backup.

## Quick test

Add these sales, then check the Dashboard:

| Product    | Qty | Price |
|------------|-----|-------|
| Charger    | 2   | 500   |
| Headphones | 3   | 800   |
| Earpods    | 1   | 1200  |

Expected: revenue **KSh 4,600**, **3** sales, **6** items sold.

## Not included (out of scope)

Login, online payments, stock management, cloud backup, multiple devices.

## Author

Abdimalik Ali - Web Development capstone project, 2026.
