// Sales History page
const body = document.getElementById("history-body");
const revenueCell = document.getElementById("history-revenue");
const emptyNote = document.getElementById("history-empty");
const searchInput = document.getElementById("search");

function showHistory() {
  const allSales = getSales();
  const searchText = searchInput.value.trim().toLowerCase();

  // Keep only sales whose product name contains the search text.
  const shown = allSales.filter(function (sale) {
    return sale.product.toLowerCase().includes(searchText);
  });

  body.innerHTML = ""; // clear the table, then rebuild it

  // Newest sales first.
  for (const sale of shown.slice().reverse()) {
    const row = document.createElement("tr");
    row.appendChild(makeCell(sale.product));
    row.appendChild(makeCell(sale.quantity));
    row.appendChild(makeCell(formatMoney(sale.price), "num"));
    row.appendChild(makeCell(sale.date));
    row.appendChild(makeCell(formatMoney(sale.total), "num"));

    const actionCell = document.createElement("td");
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";
    deleteButton.addEventListener("click", function () {
      deleteSale(sale.id);
    });
    actionCell.appendChild(deleteButton);
    row.appendChild(actionCell);

    body.appendChild(row);
  }

  revenueCell.textContent = formatMoney(sumRevenue(shown));

  if (allSales.length === 0) {
    emptyNote.textContent = "No sales recorded yet.";
    emptyNote.hidden = false;
  } else if (shown.length === 0) {
    emptyNote.textContent = "No sales match your search.";
    emptyNote.hidden = false;
  } else {
    emptyNote.hidden = true;
  }
}

function deleteSale(id) {
  if (!confirm("Delete this sale? This cannot be undone.")) return;
  const remaining = getSales().filter(function (sale) {
    return sale.id !== id;
  });
  saveSales(remaining);
  showHistory();
}

searchInput.addEventListener("input", showHistory);
showHistory();
