// const sales = [
//     {
//         id: 1,
//         productName: "Charger",
//         quantity: 2,
//         price: 500,
//         date: "2026-12-01",
//         total: 1000
//     },
//     {
//         id: 2,
//         productName: "Headphones",
//         quantity: 3,
//         price: 800,
//         date: "2026-12-01",
//         total: 2400
//     },
//     {
//         id: 3,
//         productName: "USB Cable",
//         quantity: 5,
//         price: 200,
//         date: "2026-12-01",
//         total: 1000
//     },
//     {
//         id:4,
//         productName: "c-iphone cables",
//         quantity: 6,
//         price: 200,
//         date: "2026-12-01",
//         total: 1000
//     },
//     {
//         id:5,
//          productName: "gen-4 earpodes",
//         quantity: 7,
//         price: 1500,
//         date: "2026-12-01",
//         total: 10500
//     },
//     {
//         id:6,
//         productName: "shinning lenses",
//         quantity: 6,
//         price: 800,
//         date: "2026-12-01",
//         total: 4800
//     },
//     {
//         id:7,
//         productName: "screen privacy",
//         quantity: 10,
//         price: 450,
//         date: "2026-12-01",
//         total: 4500
//     },
//     {
//         id:8,
//         productName: "Wireless Mouse",
//         quantity: 5,
//         price: 800,
//         date: "2026-12-01",
//         total: 4000
//     },
//     {
//         id:9,
//          productName: "samsung 25w charger ",
//         quantity: 5,
//         price: 500,
//         date: "2026-12-01",
//         total: 2500
//     },
//     {
//         id:10,
//         productName: " samsung 45w charger",
//         quantity: 8,
//         price: 200,
//         date: "2026-12-01",
//         total: 1600
//     },
//     {
//         id:11,
//         productName: "samsung  65w charger",
//         quantity: 3,
//         price: 1300,
//         date: "2026-12-01",
//         total: 3900
//     },
// ];

// // GET ALL SALES
// function getSales() {
//     return JSON.parse(localStorage.getItem("sales")) || [];
// }


// // SAVE ALL SALES
// function saveSales(sales) {
//     localStorage.setItem("sales", JSON.stringify(sales));
// }


// // ADD A NEW SALE
// function addSale(newSale) {
//     const sales = getSales();

//     sales.push(newSale);

//     saveSales(sales);
// }