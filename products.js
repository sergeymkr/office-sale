// ===== НАСТРОЙКИ =====
const TELEGRAM_USERNAME = "sales_yvn";
const CURRENCY = "AMD";
const DEFAULT_LANG = "ru";

const UI_I18N = {
  ru: {
    pageTitle: "Распродажа офиса — Каталог",
    brandTitle: "Распродажа офиса",
    brandSub: "Ереван · Самовывоз / Проверка на месте",
    search: "Поиск по названию или описанию...",
    minPrice: "Цена от",
    maxPrice: "до",
    sortDefault: "По умолчанию",
    sortAsc: "Сначала дешевле",
    sortDesc: "Сначала дороже",
    catalogCrumb: "Каталог",
    location: "📍 Ереван",
    all: "Все",
    sold: "Продано",
    soldBtn: "Товар продан",
    descTitle: "Описание",
    share: "Поделиться:",
    copied: "Скопировано",
    similar: "Похожие товары",
    more: "Подробнее →",
    empty: "Ничего не найдено",
    noPhoto: "Нет фото",
    expandTitle: "На весь экран",
    copyTitle: "Скопировать ссылку",
    tgCta: (u) => `✈ Написать в Telegram (@${u})`,
    tgMsg: (title, price) => `Здравствуйте! Интересует товар: ${title} (${price})`
  },
  en: {
    pageTitle: "Office Clearance — Catalog",
    brandTitle: "Office Clearance",
    brandSub: "Yerevan · Pickup / On-site check",
    search: "Search by title or description...",
    minPrice: "Min price",
    maxPrice: "Max price",
    sortDefault: "Default",
    sortAsc: "Price: low to high",
    sortDesc: "Price: high to low",
    catalogCrumb: "Catalog",
    location: "📍 Yerevan",
    all: "All",
    sold: "Sold",
    soldBtn: "Sold out",
    descTitle: "Description",
    share: "Share:",
    copied: "Copied",
    similar: "Similar listings",
    more: "Details →",
    empty: "Nothing found",
    noPhoto: "No photo",
    expandTitle: "Fullscreen",
    copyTitle: "Copy link",
    tgCta: (u) => `✈ Message on Telegram (@${u})`,
    tgMsg: (title, price) => `Hi! I'm interested in: ${title} (${price})`
  }
};

function getProductField(item, field, lang = DEFAULT_LANG) {
  return (item.i18n && item.i18n[lang] && item.i18n[lang][field]) || item[field] || "";
}

// ===== СПИСОК ТОВАРОВ =====
const PRODUCTS = [
  {
    id: 3,
    title: "Apple MacBook Pro M3 Pro 16.2\" 18GB/512GB (Silver)",
    price: 695000,
    category: "Компьютеры",
    condition: "Как новый (9 циклов)",
    images: [
      "images/m3pro-1.jpeg",
      "images/m3pro-2.jpeg",
      "images/m3pro-3.jpeg",
      "images/m3pro-4.jpeg",
      "images/m3pro-5.jpeg",
      "images/m3pro-6.jpeg"
    ],
    desc: "16.2\" Liquid Retina XDR (3456×2234, 120 Hz ProMotion, HDR), 12-Core CPU, 18-Core GPU, 18 GB RAM, 512 GB SSD. Батарея: 9 циклов, 100%. В комплекте документация, зарядка 140W и кабель MagSafe 3.",
    sold: false,
    i18n: {
      ru: { category: "Компьютеры", condition: "Как новый (9 циклов)" },
      en: {
        category: "Computers",
        condition: "Like new (9 cycles)",
        desc: "16.2\" Liquid Retina XDR (3456×2234, 120 Hz ProMotion, HDR), 12-Core CPU, 18-Core GPU, 18 GB RAM, 512 GB SSD. Battery: 9 cycles, 100%. Includes documentation, 140W charger, and MagSafe 3 cable."
      }
    }
  },
  {
    id: 4,
    title: "Logitech Brio 4K Pro Webcam V-U0040",
    price: 39000,
    category: "Периферия",
    condition: "Новая, запечатана",
    images: [
      "images/brio-1.jpeg",
      "images/brio-2.jpeg",
      "images/brio-3.jpeg",
      "images/brio-4.jpeg",
      "images/brio-5.jpeg",
      "images/brio-6.jpeg"
    ],
    desc: "Ultra HD веб-камера с HDR, Windows Hello, 5x цифровой зум, двойные микрофоны с шумоподавлением, угол обзора 90°/78°/65°. Проверка S/N через Logi Capture.",
    sold: false,
    i18n: {
      ru: { category: "Периферия", condition: "Новая, запечатана" },
      en: {
        category: "Peripherals",
        condition: "New, sealed",
        desc: "Ultra HD webcam with HDR, Windows Hello, 5x digital zoom, dual noise-canceling mics, 90°/78°/65° FOV. Serial verification via Logi Capture."
      }
    }
  },
  {
    id: 5,
    title: "Logitech MX Keys Combo for Business Gen 2",
    price: 79000,
    category: "Периферия",
    condition: "Новая, запечатана",
    images: [
      "images/combo-1.jpeg",
      "images/combo-2.jpeg",
      "images/combo-3.jpeg"
    ],
    desc: "В комплекте: мышь Logitech MX Master 3S, клавиатура MX Keys S (полноразмерная), подставка для рук и ресивер Logi Bolt.",
    sold: false,
    i18n: {
      ru: { category: "Периферия", condition: "Новая, запечатана" },
      en: {
        category: "Peripherals",
        condition: "New, sealed",
        desc: "Includes Logitech MX Master 3S mouse, full-size MX Keys S keyboard, palm rest, and Logi Bolt receiver."
      }
    }
  },
  {
    id: 6,
    title: "Apple iPad 11th Gen A16 11\" 128GB + Smart Folio",
    price: 155000,
    category: "Планшеты",
    condition: "Уточнить в ЛС",
    images: [
      "images/ipad-1.jpeg",
      "images/ipad-2.jpeg",
      "images/ipad-3.jpeg",
      "images/ipad-4.jpeg",
      "images/ipad-5.jpeg",
      "images/ipad-6.jpeg"
    ],
    desc: "Планшет Apple iPad 11\" (A16, 128GB) в комплекте с магнитным чехлом Apple Folio Magnetic Case. Цену уточняйте в Telegram.",
    sold: false,
    i18n: {
      ru: { category: "Планшеты", condition: "Уточнить в ЛС" },
      en: {
        category: "Tablets",
        condition: "Ask in DM",
        desc: "Apple iPad 11\" (A16, 128GB) with Apple Folio Magnetic Case. Ask for price on Telegram."
      }
    }
  },
  {
    id: 7,
    title: "Apple 140W USB-C Power Adapter (MLYU3AM/A A2452)",
    price: 19000,
    category: "Аксессуары",
    condition: "Новый, запечатан",
    images: [
      "images/140w-1.jpeg",
      "images/140w-6.jpeg"
    ],
    desc: "Оригинальное зарядное устройство Apple 140W USB-C для MacBook Pro / Pro Max.",
    sold: false,
    i18n: {
      ru: { category: "Аксессуары", condition: "Новый, запечатан" },
      en: {
        category: "Accessories",
        condition: "New, sealed",
        desc: "Genuine Apple 140W USB-C power adapter for MacBook Pro / Pro Max."
      }
    }
  },
  {
    id: 8,
    title: "Logitech MX Master 4 Wireless Mouse with Haptics",
    price: 49000,
    category: "Периферия",
    condition: "Новая, запечатана",
    images: [
      "images/logi4-1.jpeg",
      "images/logi4-2.jpeg",
      "images/logi4-3.jpeg",
      "images/logi4-4.jpeg",
      "images/logi4-5.jpeg",
      "images/logi4-6.jpeg",
      "images/logi4-7.jpeg",
      "images/logi4-8.jpeg"
    ],
    desc: "Эргономичная беспроводная мышь с тактильной отдачей (Haptics), 8K DPI, тихие клики, USB-C, ресивер Logi Bolt. Совместима с Windows и macOS.",
    sold: false,
    i18n: {
      ru: { category: "Периферия", condition: "Новая, запечатана" },
      en: {
        category: "Peripherals",
        condition: "New, sealed",
        desc: "Ergonomic wireless mouse with haptics, 8K DPI, quiet clicks, USB-C, and Logi Bolt receiver. Works with Windows and macOS."
      }
    }
  },
  {
    id: 9,
    title: "Samsung SSD 9100 PRO with Heatsink 1TB PCIe 5.0",
    price: 129000,
    category: "Комплектующие",
    condition: "Новый, запечатан (US)",
    images: [
      "images/9100-1.jpeg",
      "images/9100-2.jpeg",
      "images/9100-3.jpeg",
      "images/9100-4.jpeg"
    ],
    desc: "PCIe 5.0x4 M.2 2280 (MZ-VAP1T0CW). Чтение до 14 800 MB/s, запись до 13 400 MB/s. Отлично подходит для PS5 и ИИ-задач. Проверка через Samsung Magician.",
    sold: false,
    i18n: {
      ru: { category: "Комплектующие", condition: "Новый, запечатан (US)" },
      en: {
        category: "Components",
        condition: "New, sealed (US)",
        desc: "PCIe 5.0x4 M.2 2280 (MZ-VAP1T0CW). Up to 14,800 MB/s read and 13,400 MB/s write. Great for PS5 and AI workloads. Check via Samsung Magician."
      }
    }
  },
  {
    id: 10,
    title: "Sony PlayStation 5 DualSense Wireless Controller (Techno Red)",
    price: 35000,
    category: "Аксессуары",
    condition: "Новый, запечатан",
    images: [
      "images/dualsense-1.jpeg",
      "images/dualsense-2.jpeg",
      "images/dualsense-3.jpeg",
      "images/dualsense-4.jpeg",
      "images/dualsense-5.jpeg"
    ],
    desc: "Беспроводной геймпад DualSense CFI-ZCT2W в цвете Techno Red.",
    sold: false,
    i18n: {
      ru: { category: "Аксессуары", condition: "Новый, запечатан" },
      en: {
        category: "Accessories",
        condition: "New, sealed",
        desc: "DualSense CFI-ZCT2W wireless controller in Techno Red."
      }
    }
  },
  {
    id: 11,
    title: "Apple Magic Keyboard USB-C A3203 (MXCL3LL/A, White)",
    price: 39000,
    category: "Периферия",
    condition: "Новая, запечатана",
    images: [
      "images/magickeyboard-1.jpeg",
      "images/magickeyboard-2.jpeg",
      "images/magickeyboard-3.jpeg",
      "images/magickeyboard-4.jpeg"
    ],
    desc: "Беспроводная клавиатура Apple Magic Keyboard с USB-C, белая (US English).",
    sold: false,
    i18n: {
      ru: { category: "Периферия", condition: "Новая, запечатана" },
      en: {
        category: "Peripherals",
        condition: "New, sealed",
        desc: "Apple Magic Keyboard with USB-C, White (US English)."
      }
    }
  },
  {
    id: 12,
    title: "Apple Magic Trackpad 3 A3120 USB-C (White)",
    price: 55000,
    category: "Периферия",
    condition: "Новая, запечатана",
    images: [
      "images/trackpad-1.jpeg",
      "images/trackpad-2.jpeg",
      "images/trackpad-3.jpeg"
    ],
    desc: "Multi-Touch с Force Touch и USB-C для Mac, iPad и Apple Vision Pro.",
    sold: false,
    i18n: {
      ru: { category: "Периферия", condition: "Новая, запечатана" },
      en: {
        category: "Peripherals",
        condition: "New, sealed",
        desc: "Multi-Touch with Force Touch and USB-C for Mac, iPad, and Apple Vision Pro."
      }
    }
  },
  {
    id: 13,
    title: "Apple Mac mini M4 16GB/512GB (LL/A)",
    price: 415000,
    category: "Компьютеры",
    condition: "Новый, запечатан",
    images: [
      "images/macminim4-16-512-1.jpeg",
      "images/macminim4-16-512-2.jpeg",
      "images/macminim4-16-512-3.jpeg",
      "images/macminim4-16-512-4.jpeg",
      "images/macminim4-16-512-5.jpeg"
    ],
    desc: "10-Core CPU, 10-Core GPU, 16-Core Neural Engine, 16 GB RAM, 512 GB SSD (быстрее базовой 256GB версии). 3x Thunderbolt 4. 1 год гарантии Apple с момента активации.",
    sold: false,
    i18n: {
      ru: { category: "Компьютеры", condition: "Новый, запечатан" },
      en: {
        category: "Computers",
        condition: "New, sealed",
        desc: "10-Core CPU, 10-Core GPU, 16-Core Neural Engine, 16 GB RAM, 512 GB SSD. 3x Thunderbolt 4. 1-year Apple warranty from activation."
      }
    }
  },
  {
    id: 14,
    title: "Apple Mac mini M4 Pro 24GB/512GB (LL/A)",
    price: 695000,
    category: "Компьютеры",
    condition: "Новый, запечатан",
    images: [
      "images/macminim4pro-24-512-1.jpeg",
      "images/macminim4pro-24-512-2.jpeg",
      "images/macminim4pro-24-512-3.jpeg",
      "images/macminim4pro-24-512-4.jpeg",
      "images/macminim4pro-24-512-5.jpeg"
    ],
    desc: "12-Core CPU (8P+4E), 16-Core GPU, 24 GB RAM (273 GB/s), 512 GB SSD, 3x Thunderbolt 5 (до 120 Gbps), Gigabit Ethernet, HDMI, 2x USB-C. 1 год гарантии Apple с активации.",
    sold: false,
    i18n: {
      ru: { category: "Компьютеры", condition: "Новый, запечатан" },
      en: {
        category: "Computers",
        condition: "New, sealed",
        desc: "12-Core CPU (8P+4E), 16-Core GPU, 24 GB RAM (273 GB/s), 512 GB SSD, 3x Thunderbolt 5 (up to 120 Gbps), Gigabit Ethernet, HDMI, 2x USB-C. 1-year Apple warranty from activation."
      }
    }
  },
  {
    id: 15,
    title: "Daniel Wellington Classic Multi-Eye Sterling Arctic 40 mm (DW00100710)",
    price: 49000,
    category: "Часы",
    condition: "Новые, в плёнке",
    images: [
      "images/daniel-1.jpeg",
      "images/daniel-2.jpeg",
      "images/daniel-3.jpeg",
      "images/daniel-4.jpeg"
    ],
    desc: "Мужские наручные часы Daniel Wellington, диаметр 40 мм.",
    sold: false,
    i18n: {
      ru: { category: "Часы", condition: "Новые, в плёнке" },
      en: {
        category: "Watches",
        condition: "New, sealed",
        desc: "Men's Daniel Wellington watch, 40 mm case diameter."
      }
    }
  },
  {
    id: 16,
    title: "Armani Exchange Quartz Multifunction 42 mm (Leather Strap)",
    price: 65000,
    category: "Часы",
    condition: "Новые, в плёнке",
    images: [
      "images/armani-1.jpeg",
      "images/armani-2.jpeg",
      "images/armani-3.jpeg"
    ],
    desc: "Мужские кварцевые многофункциональные часы, корпус 42 мм, кожаный ремешок.",
    sold: false,
    i18n: {
      ru: { category: "Часы", condition: "Новые, в плёнке" },
      en: {
        category: "Watches",
        condition: "New, sealed",
        desc: "Men's multifunction quartz watch, 42 mm case, leather strap."
      }
    }
  },
  {
    id: 17,
    title: "Citizen Corso Sapphire Crystal BM7251-53H",
    price: 99000,
    category: "Часы",
    condition: "Новые, в плёнке",
    images: [
      "images/citizen-1.jpeg",
      "images/citizen-2.jpeg"
    ],
    desc: "Мужские часы Citizen Corso с сапфировым стеклом. В коробке с документацией.",
    sold: false,
    i18n: {
      ru: { category: "Часы", condition: "Новые, в плёнке" },
      en: {
        category: "Watches",
        condition: "New, sealed",
        desc: "Men's Citizen Corso watch with sapphire crystal. Boxed with papers."
      }
    }
  },
  {
    id: 18,
    title: "Куртка Kiabi двухцветная стёганая (puffer jacket)",
    price: 15000,
    category: "Одежда",
    condition: "Новая",
    images: [
      "images/kiabi-1.jpeg",
      "images/kiabi-2.jpeg",
      "images/kiabi-3.jpeg"
    ],
    desc: "Прямой крой, воротник-стойка. Состав: верх, наполнитель и подкладка — 100% полиэстер.",
    sold: false,
    i18n: {
      ru: { category: "Одежда", condition: "Новая" },
      en: {
        title: "Kiabi Two-Tone Quilted Puffer Jacket",
        category: "Clothing",
        condition: "New",
        desc: "Straight cut, stand collar. Shell, fill, and lining: 100% polyester."
      }
    }
  },
  {
    id: 19,
    title: "Fossil Grant 44mm Chronograph – Stainless Steel",
    price: 55000,
    category: "Часы",
    condition: "Новые, в плёнке",
    images: [
      "images/fossil-1.jpeg",
      "images/fossil-2.jpeg",
      "images/fossil-3.jpeg",
      "images/fossil-4.jpeg",
      "images/fossil-5.jpeg",
      "images/fossil-6.jpeg"
    ],
    desc: "Classic silver stainless steel design. Elegant black dial, quartz chronograph movement, 44mm case, 5 ATM water resistance, durable mineral crystal. Brand New, Factory Sealed.",
    sold: false,
    i18n: {
      ru: {
        category: "Часы",
        condition: "Новые, в плёнке",
        desc: "Классический хронограф из нержавеющей стали, чёрный циферблат, корпус 44 мм, водозащита 5 ATM, минеральное стекло. Новый, запечатан."
      },
      en: {
        category: "Watches",
        condition: "New, sealed"
      }
    }
  },
  {
    id: 20,
    title: "HAMILTON H32351145 Collection Jazzmaster Sapphire 34mm",
    price: 195000,
    category: "Часы",
    condition: "Новые, в плёнке",
    images: [
      "images/hamilton-1.jpeg",
      "images/hamilton-2.jpeg",
      "images/hamilton-3.jpeg",
      "images/hamilton-4.jpeg",
      "images/hamilton-5.jpeg",
      "images/hamilton-6.jpeg"
    ],
    desc: "Collection: Jazzmaster. Crystal: Sapphire, Dial color: Blue, Case material: Stainless steel, Caliber: F05.111, Movement: Quartz, Case size: 34mm, Thickness: 8.1mm, Lug width: 18mm. Brand New Sealed with 2 Year International Warranty Card.",
    sold: false,
    i18n: {
      ru: {
        category: "Часы",
        condition: "Новые, в плёнке",
        desc: "Коллекция Jazzmaster, сапфировое стекло, синий циферблат, корпус из нержавеющей стали, калибр F05.111, кварц, 34 мм, толщина 8.1 мм, ушки 18 мм. Новый, с международной гарантией 2 года."
      },
      en: {
        category: "Watches",
        condition: "New, sealed"
      }
    }
  },
  {
    id: 21,
    title: "Logitech MX Brio Ultra HD 4K Webcam",
    price: 59000,
    category: "Периферия",
    condition: "Новая, запечатана",
    images: [
      "images/mx-brio-1.jpeg",
      "images/mx-brio-2.jpeg"
    ],
    desc: "Веб-камера Ultra HD 4K для созвонов и стриминга, режим Show Mode. Совместима с Microsoft Teams, Zoom, Google Meet и Nintendo Switch 2. Новая, запечатана.",
    sold: false,
    i18n: {
      ru: { category: "Периферия", condition: "Новая, запечатана" },
      en: {
        category: "Peripherals",
        condition: "Brand new, sealed",
        desc: "Ultra HD 4K webcam for collaboration and streaming with Show Mode. Works with Microsoft Teams, Zoom, Google Meet, and Nintendo Switch 2. Brand new, factory sealed."
      }
    }
  },
  {
    id: 22,
    title: "Samsung Galaxy Tab S11 Ultra 5G 14.6\" 12/256GB (SM-X930) + 4smarts Rugged Case",
    price: 350000,
    category: "Планшеты",
    condition: "Open-box, идеальное состояние",
    images: [
      "images/tab-s11-ultra-1.jpeg",
      "images/tab-s11-ultra-2.jpeg",
      "images/tab-s11-ultra-3.jpeg",
      "images/tab-s11-ultra-4.jpeg",
      "images/tab-s11-ultra-5.jpeg",
      "images/tab-s11-ultra-6.jpeg",
      "images/tab-s11-ultra-7.jpeg",
      "images/tab-s11-ultra-8.jpeg",
      "images/tab-s11-ultra-9.jpeg"
    ],
    desc: "Wi-Fi + Cellular (SIM + eSIM), экран 14.6\" AMOLED 120Hz, 12/256GB, аккумулятор 11600 mAh, двойная камера 13MP, S Pen в комплекте + защитный чехол 4smarts Rugged Case Grip. Open-box, не вскрывался и не ремонтировался.",
    sold: false,
    i18n: {
      ru: { category: "Планшеты", condition: "Open-box, идеальное состояние" },
      en: {
        category: "Tablets",
        condition: "Open-box",
        desc: "Samsung Galaxy Tab S11 5G Ultra AI (Wi-Fi + Cellular, SIM + eSIM), 14.6\" 120Hz AMOLED, 12/256GB, 11600 mAh battery, 13MP dual camera, S Pen included + 4smarts Rugged Case Grip. Open-box condition, never serviced or repaired."
      }
    }
  },
  {
    id: 23,
    title: "Samsung Galaxy Z Fold 6 12/256GB (Silver Shadow, SIM + eSIM)",
    price: 220000,
    category: "Смартфоны",
    condition: "Как новый (2 мес.)",
    images: [
      "images/fold-1.jpeg",
      "images/fold-2.jpeg",
      "images/fold-3.jpeg",
      "images/fold-4.jpeg",
      "images/fold-5.jpeg",
      "images/fold-6.jpeg",
      "images/fold-7.jpeg",
      "images/fold-8.jpeg",
      "images/fold-9.jpeg"
    ],
    desc: "7.6\" Dynamic AMOLED 2X (120Hz) + внешний 6.3\" (120Hz), Snapdragon 8 Gen 3, 12GB/256GB, One UI 9.0, Galaxy AI. Камеры: 50MP + 12MP + 10MP, фронтальные 10MP и 4MP. Батарея 4400 mAh, SIM + eSIM, 5G, Wi-Fi 6E, BT 5.3, NFC, Samsung DeX, Secure Folder, IP48, сканер сбоку. 2 месяца в использовании, состояние как новый.",
    sold: false,
    i18n: {
      ru: { category: "Смартфоны", condition: "Как новый (2 мес.)" },
      en: {
        category: "Smartphones",
        condition: "Like new (2 months old)",
        desc: "7.6\" Dynamic AMOLED 2X foldable display (120Hz), 6.3\" cover display (120Hz), Snapdragon 8 Gen 3 for Galaxy, 12GB RAM, 256GB storage, One UI 9.0, Galaxy AI. Triple rear camera: 50MP + 12MP + 10MP, 10MP cover + 4MP under-display inner camera. 4400 mAh battery, SIM + eSIM, 5G, Wi-Fi 6E, Bluetooth 5.3, NFC, Samsung DeX, Secure Folder, side fingerprint sensor, IP48. 2-month-old phone, like new."
      }
    }
  },
  {
    id: 24,
    title: "Comfy York (Off White / Gray Mesh) Ergonomic Office Chair",
    price: 59000,
    category: "Мебель",
    condition: "Новое",
    images: [
      "images/comfy-1.jpeg",
      "images/comfy-2.jpeg",
      "images/comfy-3.jpeg",
      "images/comfy-4.jpeg",
      "images/comfy-5.jpeg"
    ],
    desc: "Эргономичное офисное кресло: сетка + ткань, цельная конструкция, высота 77 см. Максимальная нагрузка: 140 кг.",
    sold: false,
    i18n: {
      ru: {
        title: "Эргономичное кресло Comfy York (Off White / Gray Mesh)",
        category: "Мебель",
        condition: "Новое"
      },
      en: {
        category: "Furniture",
        condition: "New",
        desc: "Ergonomic office chair in Off White / Gray Mesh. Mesh + fabric, one-piece design, 77 cm tall. Maximum supported weight: 140 kg."
      }
    }
  },
  {
    id: 25,
    title: "Anker 525 Charging Station, 7-in-1 USB-C Power Strip",
    price: 15000,
    category: "Аксессуары",
    condition: "Новая, запечатана",
    images: [
      "images/anker-525-1.jpeg",
      "images/anker-525-2.jpeg"
    ],
    desc: "Сетевой фильтр / зарядная станция 7-в-1 с кабелем 1.5 м (5ft): 3 розетки AC, 2 USB-A, 2 USB-C (Power Delivery). Подходит для MacBook Pro, iPhone, дома и офиса. Новая, запечатана.",
    sold: false,
    i18n: {
      ru: { category: "Аксессуары", condition: "Новая, запечатана" },
      en: {
        category: "Accessories",
        condition: "New, sealed",
        desc: "7-in-1 USB-C charging station / power strip with 5ft extension cord: 3 AC outlets, 2 USB-A, 2 USB-C with Power Delivery. Great for MacBook Pro, iPhone, home, and office. Brand new, sealed."
      }
    }
  },
  {
    id: 26,
    title: "Dell 32\" 4K P3223QE USB-C Hub Monitor (IPS, 90W PD)",
    price: 179000,
    category: "Мониторы",
    condition: "Новый",
    images: [
      "images/dell-p3223qe-1.jpeg",
      "images/dell-p3223qe-2.jpeg",
      "images/dell-p3223qe-3.jpeg",
      "images/dell-p3223qe-4.jpeg",
      "images/dell-p3223qe-5.jpeg",
      "images/dell-p3223qe-6.jpeg",
      "images/dell-p3223qe-7.jpeg",
      "images/dell-p3223qe-8.jpeg",
      "images/dell-p3223qe-9.jpeg"
    ],
    desc: "32\" 4K UHD (3840×2160), 60Hz, IPS, серия Dell P/Professional. Порты: HDMI (HDCP 2.2), DisplayPort 1.4 (HDCP 2.2), USB-C 3.2 Gen 1 upstream (PD до 90W), 4× USB 3.2 Gen 1 downstream, LAN (RJ45 Ethernet 1GbE).",
    sold: false,
    i18n: {
      ru: { category: "Мониторы", condition: "Новый" },
      en: {
        category: "Monitors",
        condition: "New",
        desc: "32\" 4K UHD (3840×2160, 60Hz) IPS Dell P/Professional Series USB-C Hub Monitor. Ports: HDMI (HDCP 2.2), DisplayPort 1.4 (HDCP 2.2), USB-C 3.2 Gen 1 upstream (up to 90W PD), 4× USB 3.2 Gen 1 downstream, LAN (RJ45 1GbE)."
      }
    }
  },
  {
    id: 27,
    title: "Dell UltraSharp U2723QE 27\" 4K UHD Monitor (USB-C Hub, 90W PD)",
    price: 179000,
    category: "Мониторы",
    condition: "Новый",
    images: [
      "images/dell-u2723qe-1.jpeg",
      "images/dell-u2723qe-2.jpeg",
      "images/dell-u2723qe-3.jpeg",
      "images/dell-u2723qe-4.jpeg",
      "images/dell-u2723qe-5.jpeg",
      "images/dell-u2723qe-6.jpeg"
    ],
    desc: "27\" безрамочный 4K UHD (3840×2160), 5ms, IPS, Low Blue Light, Daisy Chain, полноценный док-хаб. Порты: HDMI (HDCP 2.2), DP 1.4, DP-out, USB-C 3.2 Gen 2 upstream (DP 1.4 Alt Mode, PD до 90W), USB-C 3.2 Gen 2 downstream (15W), 4× USB 3.2 Gen 2 downstream, USB BC 1.2, Audio line-out, LAN (RJ45 1GbE).",
    sold: false,
    i18n: {
      ru: { category: "Мониторы", condition: "Новый" },
      en: {
        category: "Monitors",
        condition: "New",
        desc: "27\" frameless 4K UHD (2160p, 5ms) IPS UltraSharp Monitor with Low Blue Light, Full Dock, and Daisy Chain. Ports: HDMI (HDCP 2.2), DP 1.4, DP output, USB-C 3.2 Gen 2 upstream (DP 1.4 Alt Mode, up to 90W PD), USB-C 3.2 Gen 2 downstream (15W), 4× USB 3.2 Gen 2 downstream, USB-C/BC 1.2, Audio line-out, LAN (RJ45 1GbE)."
      }
    }
  },
  {
    id: 28,
    title: "MSI GeForce RTX 3060 Ventus 2X 12G OC",
    price: 179000,
    category: "Комплектующие",
    condition: "Новая",
    images: [
      "images/rtx-3060-1.jpeg",
      "images/rtx-3060-2.jpeg",
      "images/rtx-3060-3.jpeg",
      "images/rtx-3060-4.jpeg"
    ],
    desc: "Видеокарта MSI GeForce RTX 3060 Ventus 2X OC: 12GB GDDR6, шина 192-bit, память 15 Gbps. Новая.",
    sold: false,
    i18n: {
      ru: { category: "Комплектующие", condition: "Новая" },
      en: {
        category: "Components",
        condition: "Brand new",
        desc: "NVIDIA GeForce RTX 3060 Ventus 2X 12G OC graphics card. 12GB GDDR6, 192-bit, 15 Gbps. Brand new."
      }
    }
  }
];
