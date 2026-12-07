// Dashboard page
const sales = getSales();

let itemsSold = 0;
for (const sale of sales) {
  itemsSold += sale.quantity;
}

document.getElementById("total-revenue").textContent = formatMoney(sumRevenue(sales));
document.getElementById("sales-count").textContent = sales.length;
document.getElementById("items-sold").textContent = itemsSold;

// Show the 5 most recent sales.
const recent = sales.slice(-5).reverse();
const recentBody = document.getElementById("recent-body");
for (const sale of recent) {
  const row = document.createElement("tr");
  row.appendChild(makeCell(sale.product));
  row.appendChild(makeCell(sale.quantity));
  row.appendChild(makeCell(sale.date));
  row.appendChild(makeCell(formatMoney(sale.total), "num"));
  recentBody.appendChild(row);
}
document.getElementById("recent-empty").hidden = sales.length > 0;
