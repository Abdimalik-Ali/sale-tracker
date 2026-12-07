// Shared helpers used by all three pages.
// LocalStorage only saves text, so we turn the array into text (JSON) to save it
// and turn it back into an array when we read it.
const STORAGE_KEY = "molitechSales";

function getSales() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === null) {
    return []; // nothing saved yet
  }
  try {
    return JSON.parse(saved);
  } catch (error) {
    return []; // saved data was damaged, start fresh
  }
}

function saveSales(sales) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sales));
}

function formatMoney(amount) {
  return "KSh " + Number(amount).toLocaleString("en-KE", { maximumFractionDigits: 2 });
}

// Adds up the "total" of every sale in the list.
function sumRevenue(sales) {
  let revenue = 0;
  for (const sale of sales) {
    revenue += sale.total;
  }
  return revenue;
}

// Builds one <td> cell with safe text inside.
function makeCell(text, className) {
  const td = document.createElement("td");
  td.textContent = text;
  if (className) td.className = className;
  return td;
}
