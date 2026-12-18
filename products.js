// ===== НАСТРОЙКИ =====
const TELEGRAM_USERNAME = "sales_yvn";
const CURRENCY = "AMD";

// ===== СПИСОК ТОВАРОВ =====
// Фото кладите в папку images/ под указанными ниже именами (или поменяйте пути)
// Чтобы отметить товар проданным, поменяйте sold: false на sold: true
const PRODUCTS = [
  {
    id: 3,
    title: "Apple MacBook Pro M3 Pro 16.2\" 18GB/512GB (Silver)",
    price: 695000,
    category: "Компьютеры",
    condition: "Как новый (9 циклов)",
    image: "images/mbp-m3-pro-16.jpg",
    desc: "16.2\" Liquid Retina XDR (3456×2234, 120 Hz ProMotion, HDR), 12-Core CPU, 18-Core GPU, 18 GB RAM, 512 GB SSD. Батарея: 9 циклов, 100%. В комплекте документация, зарядка 140W и кабель MagSafe 3.",
    sold: false
  },
  {
    id: 4,
    title: "Logitech Brio 4K Pro Webcam V-U0040",
    price: 39000,
    category: "Периферия",
    condition: "Новая, запечатана",
    images: [
      "images/brio-1.jpg",
      "images/brio-2.jpg",
      "images/brio-3.jpg",
      "images/brio-4.jpg",
      "images/brio-5.jpg",
      "images/brio-6.jpg"
    ],
    desc: "Ultra HD веб-камера с HDR, Windows Hello, 5x цифровой зум, двойные микрофоны с шумоподавлением, угол обзора 90°/78°/65°. Проверка S/N через Logi Capture.",
    sold: false
  },
  {
    id: 5,
    title: "Logitech MX Keys Combo for Business Gen 2",
    price: 79000,
    category: "Периферия",
    condition: "Новая, запечатана",
    images: [
      "images/brio-1.jpg",
      "images/brio-2.jpg",
      "images/brio-3.jpg",
      "images/brio-4.jpg",
      "images/brio-5.jpg",
      "images/brio-6.jpg"
    ],
    desc: "В комплекте: мышь Logitech MX Master 3S, клавиатура MX Keys S (полноразмерная), подставка для рук и ресивер Logi Bolt.",
    sold: false
  },
  {
    id: 6,
    title: "Apple iPad 11th Gen A16 11\" 128GB + Smart Folio",
    price: 0,
    category: "Планшеты",
    condition: "Уточнить в ЛС",
    images: [
      "images/ipad-1.jpg",
      "images/ipad-2.jpg",
      "images/ipad-3.jpg",
      "images/ipad-4.jpg",
      "images/ipad-5.jpg",
      "images/ipad-6.jpg"
    ],
    desc: "Планшет Apple iPad 11\" (A16, 128GB) в комплекте с магнитным чехлом Apple Folio Magnetic Case. Цену уточняйте в Telegram.",
    sold: false
  },
  {
    id: 7,
    title: "Apple 140W USB-C Power Adapter (MLYU3AM/A A2452)",
    price: 19000,
    category: "Аксессуары",
    condition: "Новый, запечатан",
    images: [
      "images/brio-1.jpg",
      "images/brio-2.jpg",
      "images/brio-3.jpg",
      "images/brio-4.jpg",
      "images/brio-5.jpg",
      "images/brio-6.jpg"
    ],
    desc: "Оригинальное зарядное устройство Apple 140W USB-C для MacBook Pro / Pro Max.",
    sold: false
  },
  {
    id: 8,
    title: "Logitech MX Master 4 Wireless Mouse with Haptics",
    price: 49000,
    category: "Периферия",
    condition: "Новая, запечатана",
    images: [
      "images/brio-1.jpg",
      "images/brio-2.jpg",
      "images/brio-3.jpg",
      "images/brio-4.jpg",
      "images/brio-5.jpg",
      "images/brio-6.jpg"
    ],
    desc: "Эргономичная беспроводная мышь с тактильной отдачей (Haptics), 8K DPI, тихие клики, USB-C, ресивер Logi Bolt. Совместима с Windows и macOS.",
    sold: false
  },
  {
    id: 9,
    title: "Samsung SSD 9100 PRO with Heatsink 1TB PCIe 5.0",
    price: 129000,
    category: "Комплектующие",
    condition: "Новый, запечатан (US)",
    images: [
      "images/brio-1.jpg",
      "images/brio-2.jpg",
      "images/brio-3.jpg",
      "images/brio-4.jpg",
      "images/brio-5.jpg",
      "images/brio-6.jpg"
    ],
    desc: "PCIe 5.0x4 M.2 2280 (MZ-VAP1T0CW). Чтение до 14 800 MB/s, запись до 13 400 MB/s. Отлично подходит для PS5 и ИИ-задач. Проверка через Samsung Magician.",
    sold: false
  },
  {
    id: 10,
    title: "Sony PlayStation 5 DualSense Wireless Controller (Techno Red)",
    price: 35000,
    category: "Аксессуары",
    condition: "Новый, запечатан",
    images: [
      "images/brio-1.jpg",
      "images/brio-2.jpg",
      "images/brio-3.jpg",
      "images/brio-4.jpg",
      "images/brio-5.jpg",
      "images/brio-6.jpg"
    ],
    desc: "Беспроводной геймпад DualSense CFI-ZCT2W в цвете Techno Red.",
    sold: false
  },
  {
    id: 11,
    title: "Apple Magic Keyboard USB-C A3203 (MXCL3LL/A, White)",
    price: 39000,
    category: "Периферия",
    condition: "Новая, запечатана",
    images: [
      "images/brio-1.jpg",
      "images/brio-2.jpg",
      "images/brio-3.jpg",
      "images/brio-4.jpg",
      "images/brio-5.jpg",
      "images/brio-6.jpg"
    ],
    desc: "Беспроводная клавиатура Apple Magic Keyboard с USB-C, белая (US English).",
    sold: false
  },
  {
    id: 12,
    title: "Apple Magic Trackpad 3 A3120 USB-C (White)",
    price: 55000,
    category: "Периферия",
    condition: "Новый, запечатан",
    images: [
      "images/brio-1.jpg",
      "images/brio-2.jpg",
      "images/brio-3.jpg",
      "images/brio-4.jpg",
      "images/brio-5.jpg",
      "images/brio-6.jpg"
    ],
    desc: "Multi-Touch с Force Touch и USB-C для Mac, iPad и Apple Vision Pro.",
    sold: false
  },
  {
    id: 13,
    title: "Apple Mac mini M4 16GB/512GB (LL/A)",
    price: 415000,
    category: "Компьютеры",
    condition: "Новый, запечатан",
    images: [
      "images/brio-1.jpg",
      "images/brio-2.jpg",
      "images/brio-3.jpg",
      "images/brio-4.jpg",
      "images/brio-5.jpg",
      "images/brio-6.jpg"
    ],
    desc: "10-Core CPU, 10-Core GPU, 16-Core Neural Engine, 16 GB RAM, 512 GB SSD (быстрее базовой 256GB версии). 3x Thunderbolt 4. 1 год гарантии Apple с момента активации.",
    sold: false
  },
  {
    id: 14,
    title: "Apple Mac mini M4 Pro 24GB/512GB (LL/A)",
    price: 695000,
    category: "Компьютеры",
    condition: "Новый, запечатан",
    images: [
      "images/brio-1.jpg",
      "images/brio-2.jpg",
      "images/brio-3.jpg",
      "images/brio-4.jpg",
      "images/brio-5.jpg",
      "images/brio-6.jpg"
    ],
    desc: "12-Core CPU (8P+4E), 16-Core GPU, 24 GB RAM (273 GB/s), 512 GB SSD, 3x Thunderbolt 5 (до 120 Gbps), Gigabit Ethernet, HDMI, 2x USB-C. 1 год гарантии Apple с активации.",
    sold: false
  },
  {
    id: 15,
    title: "Daniel Wellington Classic Multi-Eye Sterling Arctic 40 mm (DW00100710)",
    price: 49000,
    category: "Часы",
    condition: "Новые, в плёнке",
    images: [
      "images/daniel-1.jpg",
      "images/daniel-2.jpg",
      "images/daniel-3.jpg",
      "images/daniel-4.jpg",
      "images/daniel-5.jpg",
      "images/daniel-6.jpg"
    ],
    desc: "Мужские наручные часы Daniel Wellington, диаметр 40 мм.",
    sold: false
  },
  {
    id: 16,
    title: "Armani Exchange Quartz Multifunction 42 mm (Leather Strap)",
    price: 65000,
    category: "Часы",
    condition: "Новые, в плёнке",
    images: [
      "images/brio-1.jpg",
      "images/brio-2.jpg",
      "images/brio-3.jpg",
      "images/brio-4.jpg",
      "images/brio-5.jpg",
      "images/brio-6.jpg"
    ],
    desc: "Мужские кварцевые многофункциональные часы, корпус 42 мм, кожаный ремешок.",
    sold: false
  },
  {
    id: 17,
    title: "Citizen Corso Sapphire Crystal BM7251-53H",
    price: 99000,
    category: "Часы",
    condition: "Новые, в плёнке",
    images: [
      "images/brio-1.jpg",
      "images/brio-2.jpg",
      "images/brio-3.jpg",
      "images/brio-4.jpg",
      "images/brio-5.jpg",
      "images/brio-6.jpg"
    ],
    desc: "Мужские часы Citizen Corso с сапфировым стеклом. В коробке с документацией.",
    sold: false
  },
  {
    id: 18,
    title: "Куртка Kiabi двухцветная стёганая (puffer jacket)",
    price: 15000,
    category: "Одежда",
    condition: "Новая",
    images: [
      "images/kiabi-jacket-1.jpg",
      "images/kiabi-jacket-2.jpg",
      "images/kiabi-jacket-3.jpg"
    ],
    desc: "Прямой крой, воротник-стойка. Состав: верх, наполнитель и подкладка — 100% полиэстер.",
    sold: false
  },
  {
    id: 19,
    title: "Fossil Grant 44mm Chronograph – Stainless Steel",
    price: 55000,
    category: "Часы",
    condition: "Новые, в плёнке",
    images: [
      "images/fossil-1.jpg",
      "images/fossil-2.jpg",
      "images/fossil-3.jpg",
      "images/fossil-4.jpg",
      "images/fossil-5.jpg",
      "images/fossil-6.jpg"
    ],
    desc: "Classic silver stainless steel design. Elegant black dial, quartz chronograph movement, 44mm case, 5 ATM water resistance, durable mineral crystal. Brand New, Factory Sealed.",
    sold: false
  },
  {
    id: 20,
    title: "HAMILTON H32351145 Collection Jazzmaster Sapphire 34mm",
    price: 195000,
    category: "Часы",
    condition: "Новые, в плёнке",
    images: [
      "images/hamilton-1.jpg",
      "images/hamilton-2.jpg"
    ],
    desc: "Collection: Jazzmaster. Crystal: Sapphire, Dial color: Blue, Case material: Stainless steel, Caliber: F05.111, Movement: Quartz, Case size: 34mm, Thickness: 8.1mm, Lug width: 18mm. Brand New Sealed with 2 Year International Warranty Card.",
    sold: false
  }
];
