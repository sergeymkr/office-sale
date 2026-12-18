// ===== НАСТРОЙКИ =====
const TELEGRAM_USERNAME = "sales_yvn";
const CURRENCY = "AMD";

// ===== СПИСОК ТОВАРОВ =====
// Чтобы добавить товар — скопируйте блок { ... }, и вставьте ниже
// Чтобы отметить проданным — поменяйте sold: false на sold: true
const PRODUCTS = [
  {
    id: 1,
    title: "Монитор Samsung 34\" (пример)",
    price: 110000,
    category: "Мониторы",
    condition: "Б/у, отличное",
    image: "images/monitor.jpg",
    desc: "Офисный широкоформатный монитор, без битых пикселей. В комплекте кабель питания и HDMI.",
    sold: false
  },
  {
    id: 2,
    title: "Офисное кресло эргономичное (пример)",
    price: 35000,
    category: "Мебель",
    condition: "Б/у, хорошее",
    image: "images/chair.jpg",
    desc: "Удобное сетчатое кресло, газлифт работает отлично, регулировка подлокотников.",
    sold: false
  },
  {
    id: 3,
    title: "Лазерный принтер HP (пример)",
    price: 45000,
    category: "Оргтехника",
    condition: "Б/у, рабочее",
    image: "images/printer.jpg",
    desc: "Печатает чётко, картридж заправлен. Подходит для дома и небольшого офиса.",
    sold: true
  }
];
