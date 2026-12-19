// ===== ДАННЫЕ ТОВАРОВ =====
const PRODUCTS = {
  "1": { name: "Космические шахматы", price: 1200, color: "Материал: пластик" },
  "2": { name: "Колонка",             price: 1990, color: "Цвет корпуса: синий" },
  "3": { name: "Внешний аккумулятор", price: 1490, color: "Цвет корпуса: белый" }
};

// ===== ЗАПОМНИТЬ ВЫБОР =====
function selectProduct(id) {
  sessionStorage.setItem("selectedProduct", id);
  window.location.href = "catalog.html";
}

// ===== ПОЛУЧИТЬ ВЫБРАННЫЙ ТОВАР =====
function getSelectedProduct() {
  const id = sessionStorage.getItem("selectedProduct");
  return id ? PRODUCTS[id] : null;
}