// Motherboards (MOBO)
export const moboOptions = [
  {
    id: 1,
    name: "ASUS Prime B660M-A",
    price: 6900,
    socket: "LGA1700",
    chipset: "Intel B660",
    ramType: "DDR4",
    formFactor: "Micro-ATX",
    ramSlots: 2,
    gpuSlots: 1,
    storageSlots: 2,
    m2Slots: 1
  },
  {
    id: 2,
    name: "MSI B550M PRO-VDH",
    price: 5800,
    socket: "AM4",
    chipset: "AMD B550",
    ramType: "DDR4",
    formFactor: "Micro-ATX",
    ramSlots: 2,
    gpuSlots: 1,
    storageSlots: 2,
    m2Slots: 1
  },
  {
    id: 3,
    name: "Gigabyte Z690 AORUS ELITE",
    price: 11990,
    socket: "LGA1700",
    chipset: "Intel Z690",
    ramType: "DDR5",
    formFactor: "ATX",
    ramSlots: 4,
    gpuSlots: 2,
    storageSlots: 3,
    m2Slots: 2
  },
  {
    id: 4,
    name: "ASRock X570 Taichi",
    price: 13990,
    socket: "AM4",
    chipset: "AMD X570",
    ramType: "DDR4",
    formFactor: "ATX",
    ramSlots: 4,
    gpuSlots: 2,
    storageSlots: 4,
    m2Slots: 2
  },
  {
    id: 5,
    name: "ASUS ROG Maximus Z790 Hero",
    price: 24990,
    socket: "LGA1700",
    chipset: "Intel Z790",
    ramType: "DDR5",
    formFactor: "ATX",
    ramSlots: 4,
    gpuSlots: 2,
    storageSlots: 6,
    m2Slots: 3
  },
  {
    id: 6,
    name: "MSI MPG B650I Edge WiFi",
    price: 8990,
    socket: "AM5",
    chipset: "AMD B650",
    ramType: "DDR5",
    formFactor: "Mini-ITX",
    ramSlots: 2,
    gpuSlots: 1,
    storageSlots: 2,
    m2Slots: 2
  }
];

// Processors (CPU)
export const cpuOptions = [
  {
    id: 1,
    name: "Intel Core i5-12400F",
    price: 8990,
    socket: "LGA1700",
    cores: 6,
    threads: 12,
    baseClock: "2.5GHz",
    boostClock: "4.4GHz",
    tdp: "65W",
    ramType: "DDR4"
  },
  {
    id: 2,
    name: "AMD Ryzen 5 5600X",
    price: 10250,
    socket: "AM4",
    cores: 6,
    threads: 12,
    baseClock: "3.7GHz",
    boostClock: "4.6GHz",
    tdp: "65W",
    ramType: "DDR4"
  },
  {
    id: 3,
    name: "Intel Core i7-13700K",
    price: 19990,
    socket: "LGA1700",
    cores: 16,
    threads: 24,
    baseClock: "3.4GHz",
    boostClock: "5.4GHz",
    tdp: "125W",
    ramType: "DDR5"
  }
];

// Graphics Cards (GPU)
export const gpuOptions = [
  {
    id: 1,
    name: "NVIDIA RTX 3060",
    price: 18500,
    vram: "12GB GDDR6",
    powerDraw: "170W"
  },
  {
    id: 2,
    name: "AMD Radeon RX 6600",
    price: 14900,
    vram: "8GB GDDR6",
    powerDraw: "132W"
  },
  {
    id: 3,
    name: "NVIDIA RTX 4070 Ti",
    price: 39900,
    vram: "12GB GDDR6X",
    powerDraw: "285W"
  }
];

// Power Supplies (PSU)
export const psuOptions = [
  {
    id: 1,
    name: "Corsair CV550",
    price: 2800,
    wattage: "550W",
    rating: "80+ Bronze",
    modular: "Non-Modular"
  },
  {
    id: 2,
    name: "Seasonic S12III 650W",
    price: 3500,
    wattage: "650W",
    rating: "80+ Bronze",
    modular: "Semi-Modular"
  },
  {
    id: 3,
    name: "Cooler Master MWE Gold 750W",
    price: 4600,
    wattage: "750W",
    rating: "80+ Gold",
    modular: "Fully Modular"
  }
];

// Memory (RAM)
export const ramOptions = [
  {
    id: 1,
    name: "Corsair Vengeance 16GB DDR4",
    price: 2500,
    type: "DDR4",
    speed: "3200MHz",
    capacity: "16GB"
  },
  {
    id: 2,
    name: "G.Skill Trident Z 32GB DDR5",
    price: 7200,
    type: "DDR5",
    speed: "6000MHz",
    capacity: "32GB"
  },
  {
    id: 3,
    name: "HyperX Fury 8GB DDR4",
    price: 1300,
    type: "DDR4",
    speed: "2666MHz",
    capacity: "8GB"
  }
];

// Storage (2.5" SSD / HDD)
export const storageOptions = [
  {
    id: 1,
    name: "WD Blue 1TB HDD",
    price: 2400,
    type: "HDD",
    interface: "SATA",
    capacity: "1TB"
  },
  {
    id: 2,
    name: "Kingston A400 480GB SSD",
    price: 1800,
    type: "SSD",
    interface: "SATA",
    capacity: "480GB"
  },
  {
    id: 3,
    name: "Crucial MX500 1TB SSD",
    price: 3900,
    type: "SSD",
    interface: "SATA",
    capacity: "1TB"
  }
];

// M.2 SSD
export const m2Options = [
  {
    id: 1,
    name: "Samsung 970 Evo Plus 500GB",
    price: 3800,
    interface: "NVMe",
    type: "SSD",
    capacity: "500GB"
  },
  {
    id: 2,
    name: "WD Black SN770 1TB",
    price: 5900,
    interface: "NVMe",
    type: "SSD",
    capacity: "1TB"
  },
  {
    id: 3,
    name: "ADATA XPG SX8200 Pro 1TB",
    price: 5400,
    interface: "NVMe",
    type: "SSD",
    capacity: "1TB"
  }
];

// Cases
export const caseOptions = [
  {
    id: 1,
    name: "NZXT H510",
    price: 3200,
    formFactor: "ATX Mid Tower",
    color: "Black"
  },
  {
    id: 2,
    name: "Cooler Master NR200P",
    price: 3900,
    formFactor: "Mini-ITX",
    color: "White"
  },
  {
    id: 3,
    name: "Lian Li Lancool 215",
    price: 3600,
    formFactor: "ATX Mid Tower",
    color: "Black"
  }
];

