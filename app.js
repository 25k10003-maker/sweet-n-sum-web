/**
 * Sweet n Sum - Home Cafe & Dimsum House
 * Interactive Web Application & Hybrid Order Calculator
 * Client: Ibu Irene Eka Juliani | Interviewer: Dustin Christian Basuki
 */

// --- 1. DATA PRODUK & KATALOG MENU ---
let MENU_ITEMS = [
  // BEST SELLERS (Wajib di bagian paling atas sesuai permintaan Ibu Irene)
  {
    id: 'dimsum-keju',
    name: 'Dimsum Goreng Keju Lumer',
    category: 'dimsum',
    price: 22000,
    portion: '4 Pcs / Porsi',
    description: 'Dimsum goreng krispi keemasan dengan isian daging ayam premium dan lelehan keju mozzarella melimpah yang lumer saat digigit hangat.',
    image: 'images/dimsum-keju.jpg',
    isBestSeller: true,
    badgeText: '⭐ BEST SELLER MAKANAN',
    flavorNotes: 'Gurih krispi, keju molor lumer, disajikan dengan mayo & saus sambal'
  },
  {
    id: 'bolen-coklat-keju',
    name: 'Pisang Bolen Coklat Keju',
    category: 'dessert',
    price: 6000,
    portion: '1 Pcs Jumbo',
    description: 'Pastry bolen renyah berlapis wangi butter khas Sweet n Sum, diisi pisang raja manis legit, dark chocolate meleleh, dan taburan keju cheddar gurih.',
    image: 'images/bolen-coklat-keju.jpg',
    isBestSeller: true,
    badgeText: '⭐ BEST SELLER DESSERT',
    flavorNotes: 'Kulit pastry buttery berlayer, coklat lumer & keju gurih'
  },
  {
    id: 'es-jeruk-peras',
    name: 'Es Jeruk Peras Segar',
    category: 'drinks',
    price: 7000,
    portion: 'Cup 16oz',
    description: '100% perasan jeruk peras asli segar pilihan tanpa pemanis buatan, perpaduan rasa asam manis alami kaya vitamin C yang super menyegarkan.',
    image: 'images/es-jeruk-peras.jpg',
    isBestSeller: true,
    badgeText: '⭐ BEST SELLER MINUMAN',
    flavorNotes: 'Perasan jeruk asli murni, dingin es batu segar'
  },

  // VARIAN DIMSUM LAINNYA
  {
    id: 'dimsum-original',
    name: 'Dimsum Original',
    category: 'dimsum',
    price: 10000,
    portion: '4 Pcs / Porsi',
    description: 'Dimsum ayam kukus lembut dengan adonan daging ayam dan udang segar bertekstur kenyal juicy, disajikan dengan chili oil pedas gurih dan saus asam manis.',
    image: 'images/dimsum-original.jpg',
    isBestSeller: false,
    badgeText: 'Favorit Klasik',
    flavorNotes: 'Kukus lembut, juicy, saus chili oil harum'
  },
  {
    id: 'dimsum-mentai',
    name: 'Dimsum Mentai Torch',
    category: 'dimsum',
    price: 15000,
    portion: '4 Pcs / Porsi',
    description: 'Dimsum ayam lembut diselimuti saus mentai gurih creamy bercampur telur ikan tobiko, lalu ditorch hingga beraroma panggangan smoky yang istimewa.',
    image: 'images/dimsum-mentai.jpg',
    isBestSeller: false,
    badgeText: 'Smoky & Creamy',
    flavorNotes: 'Creamy mentai mayo, smoky torched, gurih lezat'
  },

  // VARIAN DESSERT LAINNYA
  {
    id: 'fudgy-brownies',
    name: 'Fudgy Brownies Bite',
    category: 'dessert',
    price: 35000,
    priceMax: 65000,
    priceRange: 'Rp 35.000 - Rp 65.000',
    portion: 'Small (Isi 4) / Big (Isi 10)',
    description: 'Potongan dadu brownies coklat Belgia pekat dengan shiny crust crinkly renyah di atasnya dan tekstur dalam yang fudgy legit nyoklat banget. Tersedia ukuran Small isi 4 pcs (35K) dan Big isi 10 pcs (65K).',
    image: 'images/fudgy-brownies.jpg',
    isBestSeller: false,
    hasVariants: true,
    variantBadge: 'Small (4) • Big (10)',
    variantButtonText: 'Pilih Ukuran',
    variantModalTitle: 'Pilih Ukuran Brownies',
    variantModalIcon: '🍫',
    variants: [
      { name: 'Small (Isi 4 pcs)', price: 35000, desc: 'Isi 4 pcs bites coklat Belgia lezat — Rp 35.000' },
      { name: 'Big (Isi 10 pcs)', price: 65000, desc: 'Isi 10 pcs bites coklat Belgia melimpah — Rp 65.000' }
    ],
    badgeText: 'Choco Lovers',
    flavorNotes: 'Fudgy legit, dark chocolate premium, manis pas'
  },
  {
    id: 'donat-kentang',
    name: 'Donat Kentang Menul',
    category: 'dessert',
    price: 4000,
    portion: '1 Pcs',
    description: 'Donat kentang tradisional lembut menul-menul yang empuk tahan lama, dengan taburan gula halus salju dingin yang manis atau glaze coklat klasik.',
    image: 'images/donat-kentang.jpg',
    isBestSeller: false,
    badgeText: 'Empuk Menul',
    flavorNotes: 'Tekstur empuk kentang asli, manis salju lembut'
  },

  // VARIAN DRINKS LAINNYA
  {
    id: 'es-teh-jumbo',
    name: 'Es Teh Manis Jumbo',
    category: 'drinks',
    price: 4000,
    portion: 'Cup 22oz (Jumbo)',
    description: 'Racikan teh melati wangi khas diseduh pekat dan disajikan dingin menyegarkan dalam ukuran cup jumbo yang puas dan melegakan dahaga.',
    image: 'images/es-teh-jumbo.jpg',
    isBestSeller: false,
    badgeText: 'Super Segar',
    flavorNotes: 'Wangi teh melati klasik, manis dingin pas'
  },
  {
    id: 'matcha-latte',
    name: 'Creamy Matcha Latte',
    category: 'drinks',
    price: 12000,
    portion: 'Cup 16oz',
    description: 'Perpaduan teh hijau matcha murni aromatik khas Jepang dengan susu sapi segar creamy lembut yang menyatu hangat di tenggorokan.',
    image: 'images/matcha-latte.jpg',
    isBestSeller: false,
    badgeText: 'Japanese Style',
    flavorNotes: 'Matcha otentik berpadu susu creamy lembut'
  },
  {
    id: 'es-krim-gabin',
    name: 'Es Krim Gabin Sandwich',
    category: 'drinks',
    price: 10000,
    portion: '1 Sandwich Bar',
    description: 'Sandwich biskuit gabin renyah gurih manis berisi scoop es krim dingin lembut lumer. Dilengkapi pop-up pilihan varian rasa favorit!',
    image: 'images/es-krim-gabin.jpg',
    isBestSeller: false,
    hasVariants: true,
    variantBadge: '3 Varian Rasa',
    variantButtonText: 'Pilih Rasa',
    variantModalTitle: 'Pilih Varian Rasa Es Krim',
    variantModalIcon: '🍦',
    variants: [
      { name: 'Vanila Coklat', price: 10000, desc: 'Isian es krim lembut klasik rasa Vanila Coklat' },
      { name: 'Stroberi', price: 10000, desc: 'Isian es krim segar manis rasa Stroberi' },
      { name: 'Matcha', price: 10000, desc: 'Isian es krim otentik aroma teh hijau Matcha' }
    ],
    badgeText: '🎁 FREE 1 Donat (Dine-in)',
    flavorNotes: 'Biskuit gabin gurih crunchy + es krim manis dingin'
  },

  // PAKET BUNDLING PROMO
  {
    id: 'paket-sarapan-pagi',
    name: 'Paket Sarapan Pagi Hemat',
    category: 'promo',
    price: 18000,
    originalPrice: 23000,
    portion: '1 Set Bundling',
    description: 'Paket sarapan lengkap: Dimsum Mentai gurih creamy + Es Teh Jumbo dingin segar + 1 Donat Kentang manis empuk. Hemat Rp 5.000!',
    image: 'images/dimsum-mentai.jpg',
    isBestSeller: false,
    isBundle: true,
    bundleItems: ['Dimsum Mentai (Rp 15.000)', 'Es Teh Jumbo (Rp 4.000)', 'Donat Kentang (Rp 4.000)'],
    badgeText: '🔥 PROMO SARAPAN (HEMAT 5RB)',
    flavorNotes: 'Kombinasi sarapan mantap & mengenyangkan'
  }
];

// --- 1B. SECURITY HELPERS (XSS & URL SANITIZATION) ---
/**
 * Escape untrusted strings before interpolating into HTML templates.
 */
function escapeHTML(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Restrict image URLs to local images/ paths or safe https:// URLs.
 */
function sanitizeImageUrl(url, fallback = 'images/dimsum-mentai.jpg') {
  if (!url || typeof url !== 'string') return fallback;
  const trimmed = url.trim();
  if (/^images\/[a-zA-Z0-9._/-]+$/.test(trimmed)) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:') return parsed.href;
  } catch (e) {
    // Fallback below for invalid URLs
  }
  return fallback;
}

/**
 * Strip sensitive credentials before persisting user session in localStorage.
 */
function toSafeSessionUser(account) {
  return {
    username: account.username,
    role: account.role,
    name: account.name,
    shortName: account.shortName
  };
}

// --- 2. STATE MANAGEMENT & STORES ---
const STAFF_ACCOUNTS = {
  admin: {
    username: 'admin',
    password: 'admin123',
    role: 'admin',
    name: 'Ibu Irene Eka Juliani (Owner / Admin)',
    shortName: 'Ibu Irene'
  },
  kasir: {
    username: 'kasir',
    password: 'kasir123',
    role: 'kasir',
    name: 'Kasir Sweet \'n Sum (Shift Aktif)',
    shortName: 'Kasir Shift Aktif'
  }
};

const DEFAULT_EVENTS = [
  {
    regCode: 'REG-DONUT-401',
    childName: 'Ananda Alika Zahra',
    childCategory: 'Kategori Toddler (3-5 Tahun)',
    parentName: 'Ibu Rina Wulandari',
    parentWhatsapp: '081234567890',
    eventSession: 'Sesi 1: Pagi (10.00 - 11.30 WIB)',
    dietaryNotes: 'Alergi kacang (mohon topping donat bebas kacang/almond)',
    regDate: '16 Nov 2026 • 09:30 WIB',
    status: 'Terverifikasi'
  },
  {
    regCode: 'REG-DONUT-512',
    childName: 'Kenzo Pratama Basuki',
    childCategory: 'Kategori Kids (6-10 Tahun)',
    parentName: 'Pak Hendra Pratama',
    parentWhatsapp: '081987654321',
    eventSession: 'Sesi 2: Sore (15.30 - 17.00 WIB)',
    dietaryNotes: 'Request buttercream warna biru & meses pelangi',
    regDate: '16 Nov 2026 • 11:15 WIB',
    status: 'Menunggu'
  },
  {
    regCode: 'REG-DONUT-633',
    childName: 'Nadine Aurelia Putri',
    childCategory: 'Kategori Kids (6-10 Tahun)',
    parentName: 'Ibu Shinta Bella',
    parentWhatsapp: '085612348899',
    eventSession: 'Sesi 1: Pagi (10.00 - 11.30 WIB)',
    dietaryNotes: 'Tidak ada alergi / pantangan',
    regDate: '16 Nov 2026 • 13:40 WIB',
    status: 'Terverifikasi'
  }
];

const DEFAULT_ORDERS = [
  {
    id: 'ord_1',
    orderNumber: 'SNS-8102',
    dateTime: '16 Nov 2026 • 15:45 WIB',
    customerName: 'Kak Aurel & Teman',
    orderType: 'dine-in',
    tableNumber: 'Meja 02',
    notes: 'Dimsum goreng minta saus mentai dipisah',
    items: [
      { name: 'Dimsum Goreng Keju Lumer', portion: '4 Pcs / Porsi', price: 22000, quantity: 1, variant: null },
      { name: 'Es Jeruk Peras Segar', portion: 'Cup 16oz', price: 7000, quantity: 2, variant: null }
    ],
    totalAmount: 36000,
    status: 'menunggu',
    timestamp: Date.now() - 15 * 60 * 1000
  },
  {
    id: 'ord_2',
    orderNumber: 'SNS-8095',
    dateTime: '16 Nov 2026 • 15:20 WIB',
    customerName: 'Bunda Maya',
    orderType: 'dine-in',
    tableNumber: 'Meja 05',
    notes: 'Untuk anak-anak di reading corner, es batu sedikit saja',
    items: [
      { name: 'Paket Sarapan Pagi Hemat', portion: '1 Set Bundling', price: 18000, quantity: 1, variant: null },
      { name: 'Es Krim Gabin Sandwich', portion: '1 Sandwich Bar', price: 10000, quantity: 1, variant: 'Stroberi' }
    ],
    totalAmount: 28000,
    status: 'diproses',
    timestamp: Date.now() - 40 * 60 * 1000
  },
  {
    id: 'ord_3',
    orderNumber: 'SNS-8071',
    dateTime: '16 Nov 2026 • 14:30 WIB',
    customerName: 'Pak Danu Prasetyo',
    orderType: 'takeaway',
    tableNumber: 'Bungkus (Takeaway)',
    notes: 'Minta kantong terpisah untuk brownies & bolen',
    items: [
      { name: 'Pisang Bolen Coklat Keju', portion: '1 Pcs Jumbo', price: 6000, quantity: 2, variant: null },
      { name: 'Fudgy Brownies Bite', portion: 'Big (Isi 10)', price: 65000, quantity: 1, variant: 'Big (Isi 10 pcs)' }
    ],
    totalAmount: 77000,
    status: 'selesai',
    timestamp: Date.now() - 90 * 60 * 1000
  }
];

let currentUser = null;
let eventRegistrations = [];
let ordersStore = [];
let customMenus = [];
let kasirOrderFilter = 'all';

function loadStoredData() {
  try {
    const savedUser = localStorage.getItem('sweet_n_sum_current_user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      if (parsedUser && (parsedUser.role === 'admin' || parsedUser.role === 'kasir')) {
        currentUser = toSafeSessionUser(parsedUser);
        // Ensure legacy stored objects containing password are overwritten cleanly
        if ('password' in parsedUser) {
          localStorage.setItem('sweet_n_sum_current_user', JSON.stringify(currentUser));
        }
      }
    }
  } catch (e) {
    currentUser = null;
  }

  try {
    const savedEvents = localStorage.getItem('sweet_n_sum_events');
    const parsedEvents = savedEvents ? JSON.parse(savedEvents) : null;
    eventRegistrations = Array.isArray(parsedEvents) ? parsedEvents : [...DEFAULT_EVENTS];
  } catch (e) {
    eventRegistrations = [...DEFAULT_EVENTS];
  }

  try {
    const savedOrders = localStorage.getItem('sweet_n_sum_orders');
    const parsedOrders = savedOrders ? JSON.parse(savedOrders) : null;
    ordersStore = Array.isArray(parsedOrders) ? parsedOrders : [...DEFAULT_ORDERS];
  } catch (e) {
    ordersStore = [...DEFAULT_ORDERS];
  }

  try {
    const savedMenus = localStorage.getItem('sweet_n_sum_custom_menus');
    const parsedMenus = savedMenus ? JSON.parse(savedMenus) : null;
    customMenus = Array.isArray(parsedMenus) ? parsedMenus : [];
    customMenus.forEach(cm => {
      if (cm && cm.id && !MENU_ITEMS.some(item => item.id === cm.id)) {
        const safeMenu = { ...cm, image: sanitizeImageUrl(cm.image) };
        if (safeMenu.isBestSeller) {
          MENU_ITEMS.unshift(safeMenu);
        } else {
          MENU_ITEMS.push(safeMenu);
        }
      }
    });
  } catch (e) {
    customMenus = [];
  }
}

// User Cart & Filter State
let cart = [];
let currentCategoryFilter = 'all';
let searchQuery = '';
let orderType = 'dine-in'; // 'dine-in' or 'takeaway'
let tableNumber = 'Meja 01';
let customerName = '';
let customerNotes = '';
let isBirthdayPromoApplied = false;

// Pending variant item for modal
let pendingVariantItem = null;

// --- 3. INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
  loadStoredData();
  renderKatalog();
  updateCartUI();
  setupEventListeners();
  checkStoreStatus();
  updateStaffHeaderBadge();
});

// --- 4. FORMAT RUPIAH ---
function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(amount);
}

// --- 5. RENDER MENU CATALOG ---
function renderKatalog() {
  const catalogContainer = document.getElementById('catalogContainer');
  if (!catalogContainer) return;

  // Filter items
  let filtered = MENU_ITEMS.filter(item => {
    const matchCategory = currentCategoryFilter === 'all' 
      ? true 
      : (currentCategoryFilter === 'promo' ? item.category === 'promo' : item.category === currentCategoryFilter);
    
    const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        item.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchCategory && matchSearch;
  });

  // Sort: Best sellers strictly on top when in 'all' or default view
  filtered.sort((a, b) => {
    if (a.isBestSeller && !b.isBestSeller) return -1;
    if (!a.isBestSeller && b.isBestSeller) return 1;
    return 0;
  });

  if (filtered.length === 0) {
    catalogContainer.innerHTML = `
      <div class="col-span-full py-16 text-center">
        <div class="w-16 h-16 bg-pink-100 text-pink-500 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
          🔍
        </div>
        <h3 class="text-lg font-bold text-gray-800 mb-1">Menu Tidak Ditemukan</h3>
        <p class="text-sm text-gray-500">Coba ubah kata kunci pencarian atau pilih kategori lain.</p>
        <button onclick="resetFilters()" class="mt-4 px-4 py-2 bg-pink-500 text-white text-xs font-semibold rounded-full shadow hover:bg-pink-600 transition">
          Lihat Semua Menu
        </button>
      </div>
    `;
    return;
  }

  catalogContainer.innerHTML = filtered.map(item => {
    // Quantity in cart
    const cartCount = getCartItemQuantity(item.id);
    const safeId = escapeHTML(item.id);
    const safeName = escapeHTML(item.name);
    const safeDesc = escapeHTML(item.description);
    const safePortion = escapeHTML(item.portion);
    const safeFlavor = escapeHTML(item.flavorNotes);
    const safeImg = escapeHTML(sanitizeImageUrl(item.image));

    return `
      <div class="group bg-white rounded-2xl overflow-hidden border border-pink-100 shadow-card hover:shadow-soft transition-all duration-300 flex flex-col justify-between relative transform hover:-translate-y-1">
        
        <!-- Ribbon / Badge -->
        <div class="absolute top-3 left-3 z-10 flex flex-col gap-1 items-start">
          ${item.isBestSeller ? `
            <span class="badge-bestseller text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1">
              <span>⭐</span> BEST SELLER
            </span>
          ` : ''}
          ${item.category === 'promo' ? `
            <span class="bg-amber-500 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md flex items-center gap-1">
              <span>⚡</span> BUNDLE HEMAT
            </span>
          ` : ''}
          ${item.variantBadge ? `
            <span class="bg-purple-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow">
              ${escapeHTML(item.variantBadge)}
            </span>
          ` : (item.hasVariants ? `
            <span class="bg-purple-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow">
              Varian Pilihan
            </span>
          ` : '')}
        </div>

        <!-- Portion Badge on Top Right -->
        <div class="absolute top-3 right-3 z-10">
          <span class="glass-badge text-gray-700 text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-sm border border-white/60">
            ${safePortion}
          </span>
        </div>

        <!-- Food Image -->
        <div class="relative w-full h-48 sm:h-52 bg-pink-50 overflow-hidden">
          <img 
            src="${safeImg}" 
            alt="${safeName}" 
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=80'"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60"></div>
          
          <div class="absolute bottom-2 left-3 right-3 text-white text-[11px] font-medium drop-shadow flex items-center gap-1">
            <span class="text-pink-300">✦</span> ${safeFlavor}
          </div>
        </div>

        <!-- Food Detail Body -->
        <div class="p-4 sm:p-5 flex-1 flex flex-col justify-between">
          <div>
            <div class="flex items-start justify-between gap-2 mb-1.5">
              <h3 class="font-bold text-gray-900 text-base sm:text-lg leading-snug group-hover:text-rose-600 transition-colors">
                ${safeName}
              </h3>
            </div>
            
            <p class="text-xs text-gray-500 leading-relaxed line-clamp-3 mb-3">
              ${safeDesc}
            </p>

            ${item.bundleItems ? `
              <div class="bg-pink-50/80 rounded-xl p-2.5 mb-3 border border-pink-100">
                <span class="text-[11px] font-bold text-rose-700 block mb-1">Isi Paket Bundling:</span>
                <ul class="text-[11px] text-gray-600 space-y-0.5">
                  ${item.bundleItems.map(bi => `<li class="flex items-center gap-1.5"><span class="text-rose-500 text-[9px]">✔</span> ${escapeHTML(bi)}</li>`).join('')}
                </ul>
              </div>
            ` : ''}

            ${item.id === 'es-krim-gabin' ? `
              <div class="bg-amber-50 rounded-lg px-2.5 py-1.5 mb-3 border border-amber-200 text-[11px] text-amber-800 flex items-center gap-1.5">
                <span>🎁</span>
                <span><strong>Promo Dine-in:</strong> Otomatis Free 1 Donat Manis!</span>
              </div>
            ` : ''}
          </div>

          <!-- Price & Action Button -->
          <div class="pt-3 border-t border-pink-50 flex items-center justify-between gap-2 mt-auto">
            <div>
              ${item.originalPrice ? `
                <div class="text-[11px] text-gray-400 line-through">
                  ${formatRupiah(item.originalPrice)}
                </div>
              ` : ''}
              <div class="text-base sm:text-lg font-extrabold text-rose-600">
                ${item.priceRange ? escapeHTML(item.priceRange) : formatRupiah(item.price)}
              </div>
            </div>

            <!-- Cart Trigger Buttons -->
            <div>
              ${item.hasVariants ? `
                <button 
                  onclick="openVariantModal('${safeId}')"
                  class="px-4 py-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 active:scale-95"
                >
                  <span>${escapeHTML(item.variantButtonText || 'Pilih Varian')}</span>
                  <span class="text-[10px]">▼</span>
                </button>
              ` : (cartCount > 0 ? `
                <div class="flex items-center bg-rose-50 rounded-full border border-rose-200 p-0.5 shadow-sm">
                  <button 
                    onclick="updateItemQuantity('${safeId}', -1)"
                    class="w-7 h-7 rounded-full bg-white text-rose-600 font-bold hover:bg-rose-100 flex items-center justify-center text-sm shadow-sm transition"
                    title="Kurangi"
                  >−</button>
                  <span class="px-2.5 text-xs font-bold text-rose-800">${cartCount}</span>
                  <button 
                    onclick="updateItemQuantity('${safeId}', 1)"
                    class="w-7 h-7 rounded-full bg-rose-600 text-white font-bold hover:bg-rose-700 flex items-center justify-center text-sm shadow transition"
                    title="Tambah"
                  >+</button>
                </div>
              ` : `
                <button 
                  onclick="addToCart('${safeId}')"
                  class="px-4 py-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 active:scale-95"
                >
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4"></path></svg>
                  <span class="hidden sm:inline">Tambah ke Keranjang</span>
                  <span class="sm:hidden">Pesan Sekarang</span>
                </button>
              `)}
            </div>
          </div>

        </div>

      </div>
    `;
  }).join('');
}

// Helper: Count in cart for non-variant or base id
function getCartItemQuantity(itemId) {
  const item = cart.find(i => i.id === itemId && !i.variant);
  return item ? item.quantity : 0;
}

// Reset filters
window.resetFilters = function() {
  currentCategoryFilter = 'all';
  searchQuery = '';
  document.getElementById('searchInput').value = '';
  updateCategoryPillsUI();
  renderKatalog();
};

// Filter category handler
window.filterCategory = function(cat) {
  currentCategoryFilter = cat;
  updateCategoryPillsUI();
  renderKatalog();
};

function updateCategoryPillsUI() {
  const pills = document.querySelectorAll('.cat-pill');
  pills.forEach(pill => {
    const target = pill.getAttribute('data-cat');
    if (target === currentCategoryFilter) {
      pill.className = 'cat-pill px-4 py-2 rounded-full text-xs sm:text-sm font-bold bg-rose-600 text-white shadow-md transition-all scale-105';
    } else {
      pill.className = 'cat-pill px-4 py-2 rounded-full text-xs sm:text-sm font-medium bg-white text-gray-700 border border-pink-100 hover:bg-pink-50 transition-all';
    }
  });
}

// --- 6. MODAL PILIHAN VARIAN (ES KRIM GABIN & FUDGY BROWNIES) ---
window.openVariantModal = function(itemId) {
  const item = MENU_ITEMS.find(m => m.id === itemId);
  if (!item) return;
  pendingVariantItem = item;

  const modalTitle = document.getElementById('variantModalTitle');
  if (modalTitle) {
    modalTitle.textContent = item.variantModalTitle || 'Pilih Varian';
  }

  const modalIcon = document.getElementById('variantModalIcon');
  if (modalIcon) {
    modalIcon.textContent = item.variantModalIcon || '✨';
  }

  document.getElementById('variantModalItemName').textContent = item.name;
  document.getElementById('variantModalItemPrice').textContent = item.priceRange || formatRupiah(item.price);
  document.getElementById('variantModalItemImage').src = sanitizeImageUrl(item.image);

  // Bonus note for Gabin
  const bonusNote = document.getElementById('variantModalItemBonus');
  if (bonusNote) {
    if (item.id === 'es-krim-gabin') {
      bonusNote.textContent = '🎁 Free 1 Donat jika Dine-in';
      bonusNote.classList.remove('hidden');
    } else {
      bonusNote.textContent = '';
      bonusNote.classList.add('hidden');
    }
  }

  const optionsContainer = document.getElementById('variantOptionsContainer');
  optionsContainer.innerHTML = item.variants.map((v, idx) => {
    const vName = typeof v === 'object' ? v.name : v;
    const vPrice = typeof v === 'object' ? v.price : item.price;
    const vDesc = typeof v === 'object' ? v.desc : `Isian rasa ${v}`;
    const priceDisplay = formatRupiah(vPrice);

    return `
      <label class="flex items-center justify-between p-3 rounded-xl border border-pink-200 hover:bg-pink-50/70 cursor-pointer transition">
        <div class="flex items-center gap-3">
          <input type="radio" name="itemVariantOption" value="${idx}" ${idx === 0 ? 'checked' : ''} class="w-4 h-4 text-rose-600 focus:ring-rose-500">
          <div>
            <span class="text-sm font-bold text-gray-800">${escapeHTML(vName)}</span>
            <span class="block text-[11px] text-gray-500">${escapeHTML(vDesc)}</span>
          </div>
        </div>
        <span class="text-xs font-bold text-rose-600">${priceDisplay}</span>
      </label>
    `;
  }).join('');

  document.getElementById('variantModal').classList.remove('hidden');
};

window.closeVariantModal = function() {
  document.getElementById('variantModal').classList.add('hidden');
  pendingVariantItem = null;
};

window.confirmVariantSelection = function() {
  if (!pendingVariantItem) return;
  const selectedRadio = document.querySelector('input[name="itemVariantOption"]:checked');
  const selectedIndex = selectedRadio ? parseInt(selectedRadio.value, 10) : 0;
  const selected = pendingVariantItem.variants[selectedIndex];

  if (typeof selected === 'object') {
    addToCart(pendingVariantItem.id, selected.name, selected.price);
  } else {
    addToCart(pendingVariantItem.id, selected, pendingVariantItem.price);
  }

  closeVariantModal();
};

// --- 7. CART SYSTEM & PROMO ENGINE ---
window.addToCart = function(itemId, variant = null, customPrice = null) {
  const menuItem = MENU_ITEMS.find(m => m.id === itemId);
  if (!menuItem) return;

  const itemPrice = (customPrice !== null && customPrice !== undefined) ? customPrice : menuItem.price;
  const cartItemId = variant ? `${itemId}-${variant.toLowerCase().replace(/[^a-z0-9]+/g, '-')}` : itemId;
  const existingIndex = cart.findIndex(c => c.cartItemId === cartItemId);

  if (existingIndex > -1) {
    cart[existingIndex].quantity += 1;
  } else {
    cart.push({
      cartItemId: cartItemId,
      id: menuItem.id,
      name: menuItem.name,
      price: itemPrice,
      image: menuItem.image,
      category: menuItem.category,
      variant: variant,
      quantity: 1,
      isBundle: menuItem.isBundle || false
    });
  }

  showToast(`${menuItem.name} ${variant ? `(${variant})` : ''} ditambahkan ke keranjang!`);
  renderKatalog();
  updateCartUI();
};

window.updateItemQuantity = function(itemId, change, variant = null) {
  const cartItemId = variant ? `${itemId}-${variant.toLowerCase().replace(/\s+/g, '-')}` : itemId;
  const index = cart.findIndex(c => c.cartItemId === cartItemId);

  if (index > -1) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
      cart.splice(index, 1);
    }
  }

  renderKatalog();
  updateCartUI();
};

window.removeCartItem = function(cartItemId) {
  cart = cart.filter(c => c.cartItemId !== cartItemId);
  renderKatalog();
  updateCartUI();
};

// --- 8. PROMO CALCULATION ENGINE ---
function calculateCartTotals() {
  let subtotal = 0;
  let totalItemsCount = 0;
  let donutQuantity = 0;
  let esKrimGabinCount = 0;

  cart.forEach(item => {
    subtotal += item.price * item.quantity;
    totalItemsCount += item.quantity;

    if (item.id === 'donat-kentang') {
      donutQuantity += item.quantity;
    }
    if (item.id === 'es-krim-gabin') {
      esKrimGabinCount += item.quantity;
    }
  });

  // Promo 1: Promo Sarapan Pagi is already an economical bundle (Rp 18.000 vs 23.000)
  // Promo 2: Promo Ulang Tahun (Beli 4 Gratis 2 Donat via KTP)
  let birthdayDonutBonus = 0;
  if (isBirthdayPromoApplied && donutQuantity >= 4) {
    // Memberikan bonus 2 donat gratis untuk kelipatan 4 donat yang dibeli
    const bonusSets = Math.floor(donutQuantity / 4);
    birthdayDonutBonus = bonusSets * 2;
  }

  // Promo 3: Promo Dine-in (Free 1 Donat tiap beli Es Krim Gabin jika makan di tempat)
  let dineInGabinBonus = 0;
  if (orderType === 'dine-in' && esKrimGabinCount > 0) {
    dineInGabinBonus = esKrimGabinCount; // 1 Free donut per es krim gabin
  }

  return {
    subtotal,
    totalItemsCount,
    donutQuantity,
    esKrimGabinCount,
    birthdayDonutBonus,
    dineInGabinBonus,
    finalTotal: subtotal // Bonus promo berupa item fisik gratis bernilai Rp 0
  };
}

// --- 9. UPDATE CART UI & FLOATING BAR ---
function updateCartUI() {
  const totals = calculateCartTotals();
  const floatingBar = document.getElementById('floatingCartBar');
  const cartDrawerItems = document.getElementById('cartDrawerItems');
  const cartSubtotalEl = document.getElementById('cartSubtotal');
  const cartTotalBadge = document.getElementById('cartTotalBadge');
  const promoSection = document.getElementById('cartPromoSection');
  const emptyCartState = document.getElementById('emptyCartState');
  const cartContent = document.getElementById('cartContent');

  // Floating Bar (Mobile UX Priority)
  if (totals.totalItemsCount > 0) {
    floatingBar.classList.remove('translate-y-full', 'opacity-0');
    floatingBar.classList.add('translate-y-0', 'opacity-100');
    document.getElementById('floatingItemCount').textContent = `${totals.totalItemsCount} Item`;
    document.getElementById('floatingTotalPrice').textContent = formatRupiah(totals.finalTotal);
    
    // Add pulse effect when updated
    floatingBar.classList.add('scale-[1.02]');
    setTimeout(() => floatingBar.classList.remove('scale-[1.02]'), 200);
  } else {
    floatingBar.classList.add('translate-y-full', 'opacity-0');
    floatingBar.classList.remove('translate-y-0', 'opacity-100');
  }

  // Header Cart Badge
  if (cartTotalBadge) {
    if (totals.totalItemsCount > 0) {
      cartTotalBadge.textContent = totals.totalItemsCount;
      cartTotalBadge.classList.remove('hidden');
    } else {
      cartTotalBadge.classList.add('hidden');
    }
  }

  // Drawer Content
  if (cart.length === 0) {
    if (emptyCartState) emptyCartState.classList.remove('hidden');
    if (cartContent) cartContent.classList.add('hidden');
    return;
  } else {
    if (emptyCartState) emptyCartState.classList.add('hidden');
    if (cartContent) cartContent.classList.remove('hidden');
  }

  // Render items in cart drawer
  if (cartDrawerItems) {
    cartDrawerItems.innerHTML = cart.map(item => `
      <div class="flex items-center justify-between gap-3 p-3 bg-white rounded-xl border border-pink-100 shadow-sm">
        <img src="${escapeHTML(sanitizeImageUrl(item.image))}" alt="${escapeHTML(item.name)}" class="w-14 h-14 object-cover rounded-lg flex-shrink-0">
        <div class="flex-1 min-w-0">
          <h4 class="text-xs font-bold text-gray-900 truncate">${escapeHTML(item.name)}</h4>
          ${item.variant ? `<span class="inline-block text-[10px] font-semibold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md mt-0.5">Varian: ${escapeHTML(item.variant)}</span>` : ''}
          <div class="text-xs font-extrabold text-rose-600 mt-1">${formatRupiah(item.price)}</div>
        </div>
        
        <div class="flex items-center gap-1.5 bg-pink-50 rounded-lg p-1 border border-pink-200">
          <button onclick="updateCartItemCount('${escapeHTML(item.cartItemId)}', -1)" class="w-6 h-6 rounded bg-white text-gray-700 text-xs font-bold hover:bg-rose-50 flex items-center justify-center shadow-xs">−</button>
          <span class="w-6 text-center text-xs font-bold text-gray-800">${item.quantity}</span>
          <button onclick="updateCartItemCount('${escapeHTML(item.cartItemId)}', 1)" class="w-6 h-6 rounded bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 flex items-center justify-center shadow-xs">+</button>
        </div>
      </div>
    `).join('');
  }

  // Render Promo Badges in Cart
  if (promoSection) {
    let promoHTML = '';

    // Promo 3: Gabin Dine-in Bonus
    if (totals.esKrimGabinCount > 0) {
      if (orderType === 'dine-in') {
        promoHTML += `
          <div class="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-2.5 text-xs text-emerald-800">
            <span class="text-base">🎁</span>
            <div>
              <span class="font-bold block">Promo Dine-In Aktif!</span>
              <span>Dapat <strong>${totals.dineInGabinBonus}x Donat Gratis</strong> karena memesan Es Krim Gabin untuk makan di tempat!</span>
            </div>
          </div>
        `;
      } else {
        promoHTML += `
          <div class="p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-2.5 text-xs text-amber-800">
            <span class="text-base">💡</span>
            <div>
              <span class="font-bold block">Klaim Donat Gratis:</span>
              <span>Ubah tipe pesanan ke <strong>Makan di Tempat (Dine-in)</strong> untuk mendapatkan <strong>${totals.esKrimGabinCount}x Donat Gratis</strong>!</span>
            </div>
          </div>
        `;
      }
    }

    // Promo 2: Birthday Donut
    if (totals.donutQuantity >= 4) {
      promoHTML += `
        <div class="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-900">
          <div class="flex items-center justify-between mb-1.5">
            <span class="font-bold flex items-center gap-1.5">
              <span>🎂</span> Promo Ulang Tahun (Beli 4 Gratis 2)
            </span>
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" id="birthdayCheckbox" class="sr-only peer" ${isBirthdayPromoApplied ? 'checked' : ''} onchange="toggleBirthdayPromo(this.checked)">
              <div class="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-rose-600"></div>
            </label>
          </div>
          <p class="text-[11px] text-rose-700">
            ${isBirthdayPromoApplied 
              ? `🎉 <strong>Bonus ${totals.birthdayDonutBonus}x Donat Gratis diaktifkan!</strong> Mohon siapkan KTP asli saat di kasir.` 
              : 'Aktifkan jika Anda sedang berulang tahun untuk klaim gratis 2 donat (tunjukkan KTP di kasir).'}
          </p>
        </div>
      `;
    }

    promoSection.innerHTML = promoHTML;
  }

  // Update Drawer Subtotal
  if (cartSubtotalEl) {
    cartSubtotalEl.textContent = formatRupiah(totals.finalTotal);
  }
}

window.updateCartItemCount = function(cartItemId, change) {
  const index = cart.findIndex(c => c.cartItemId === cartItemId);
  if (index > -1) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
      cart.splice(index, 1);
    }
  }
  renderKatalog();
  updateCartUI();
};

window.toggleBirthdayPromo = function(checked) {
  isBirthdayPromoApplied = checked;
  updateCartUI();
};

window.claimBirthdayPromo = function() {
  const existingDonut = cart.find(i => i.id === 'donat-kentang');
  const menuItem = MENU_ITEMS.find(m => m.id === 'donat-kentang');
  if (!existingDonut) {
    cart.push({
      cartItemId: 'donat-kentang',
      id: menuItem.id,
      name: menuItem.name,
      price: menuItem.price,
      image: menuItem.image,
      category: menuItem.category,
      variant: null,
      quantity: 4,
      isBundle: false
    });
  } else if (existingDonut.quantity < 4) {
    existingDonut.quantity = 4;
  }
  isBirthdayPromoApplied = true;
  showToast('Promo Ultah Aktif! Beli 4 Gratis 2 Donat Kentang 🎉');
  renderKatalog();
  updateCartUI();
  openCartDrawer();
};

window.toggleMobileMenu = function() {
  const menu = document.getElementById('mobileNavMenu');
  if (menu) {
    menu.classList.toggle('hidden');
  }
};

window.setOrderType = function(type) {
  orderType = type;
  const btnDineIn = document.getElementById('btnOrderTypeDineIn');
  const btnTakeaway = document.getElementById('btnOrderTypeTakeaway');
  const tableInputWrapper = document.getElementById('tableInputWrapper');

  if (type === 'dine-in') {
    btnDineIn.className = 'flex-1 py-2 px-3 rounded-lg text-xs font-bold bg-rose-600 text-white shadow transition';
    btnTakeaway.className = 'flex-1 py-2 px-3 rounded-lg text-xs font-semibold bg-gray-100 text-gray-600 hover:bg-gray-200 transition';
    if (tableInputWrapper) tableInputWrapper.classList.remove('hidden');
  } else {
    btnTakeaway.className = 'flex-1 py-2 px-3 rounded-lg text-xs font-bold bg-rose-600 text-white shadow transition';
    btnDineIn.className = 'flex-1 py-2 px-3 rounded-lg text-xs font-semibold bg-gray-100 text-gray-600 hover:bg-gray-200 transition';
    if (tableInputWrapper) tableInputWrapper.classList.add('hidden');
  }

  updateCartUI();
};

// --- 10. DRAWER OPEN / CLOSE ---
window.openCartDrawer = function() {
  const drawer = document.getElementById('cartDrawer');
  const backdrop = document.getElementById('cartBackdrop');
  if (drawer && backdrop) {
    backdrop.classList.remove('hidden');
    setTimeout(() => {
      drawer.classList.remove('translate-x-full');
      backdrop.classList.remove('opacity-0');
    }, 10);
  }
};

window.closeCartDrawer = function() {
  const drawer = document.getElementById('cartDrawer');
  const backdrop = document.getElementById('cartBackdrop');
  if (drawer && backdrop) {
    drawer.classList.add('translate-x-full');
    backdrop.classList.add('opacity-0');
    setTimeout(() => backdrop.classList.add('hidden'), 300);
  }
};

// --- 11. HYBRID ORDER: KASIR DIGITAL RECEIPT GENERATOR ---
window.generateKasirReceipt = function() {
  if (cart.length === 0) {
    alert('Keranjang Anda masih kosong. Silakan pilih menu terlebih dahulu.');
    return;
  }

  const nameInput = document.getElementById('customerNameInput');
  customerName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : 'Pelanggan Home Cafe';
  
  const tableSelect = document.getElementById('tableSelect');
  tableNumber = (orderType === 'dine-in' && tableSelect) ? tableSelect.value : 'Bungkus (Takeaway)';

  const notesInput = document.getElementById('customerNotesInput');
  customerNotes = notesInput ? notesInput.value.trim() : '';

  const totals = calculateCartTotals();
  const orderNumber = 'SNS-' + Math.floor(1000 + Math.random() * 9000);
  const now = new Date();
  const formattedDate = now.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }) + ' • ' + now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';

  // Fill Receipt DOM
  document.getElementById('receiptOrderNumber').textContent = `#${orderNumber}`;
  document.getElementById('receiptDateTime').textContent = formattedDate;
  document.getElementById('receiptCustomerName').textContent = customerName;
  document.getElementById('receiptOrderType').textContent = orderType === 'dine-in' ? `Makan di Tempat (${tableNumber})` : 'Bungkus Pulang (Takeaway)';
  document.getElementById('receiptTotalAmount').textContent = formatRupiah(totals.finalTotal);

  // Items List
  const receiptItemsContainer = document.getElementById('receiptItemsContainer');
  let itemsHTML = cart.map(item => `
    <div class="flex items-start justify-between py-2 border-b border-dashed border-gray-200 text-xs">
      <div>
        <div class="font-bold text-gray-800">${item.quantity}x ${escapeHTML(item.name)}</div>
        ${item.variant ? `<div class="text-[11px] text-purple-700">Varian: ${escapeHTML(item.variant)}</div>` : ''}
        <div class="text-[10px] text-gray-400">${formatRupiah(item.price)} per pcs</div>
      </div>
      <div class="font-bold text-gray-900">${formatRupiah(item.price * item.quantity)}</div>
    </div>
  `).join('');

  // Append Free Bonus Items if applicable
  if (totals.dineInGabinBonus > 0) {
    itemsHTML += `
      <div class="flex items-start justify-between py-2 border-b border-dashed border-gray-200 text-xs bg-emerald-50/70 px-2 rounded-lg my-1">
        <div>
          <div class="font-bold text-emerald-800">🎁 ${totals.dineInGabinBonus}x Donat Manis (FREE)</div>
          <div class="text-[10px] text-emerald-600">Promo Dine-In Es Krim Gabin</div>
        </div>
        <div class="font-bold text-emerald-700">Rp 0</div>
      </div>
    `;
  }

  if (totals.birthdayDonutBonus > 0) {
    itemsHTML += `
      <div class="flex items-start justify-between py-2 border-b border-dashed border-gray-200 text-xs bg-rose-50 px-2 rounded-lg my-1">
        <div>
          <div class="font-bold text-rose-800">🎂 ${totals.birthdayDonutBonus}x Donat Kentang (FREE)</div>
          <div class="text-[10px] text-rose-600">Promo Ultah (Wajib Tunjuk KTP)</div>
        </div>
        <div class="font-bold text-rose-700">Rp 0</div>
      </div>
    `;
  }

  receiptItemsContainer.innerHTML = itemsHTML;

  // Notes
  const receiptNotesWrapper = document.getElementById('receiptNotesWrapper');
  const receiptNotesText = document.getElementById('receiptNotesText');
  if (customerNotes) {
    receiptNotesWrapper.classList.remove('hidden');
    receiptNotesText.textContent = customerNotes;
  } else {
    receiptNotesWrapper.classList.add('hidden');
  }

  // Setup WhatsApp Send link
  setupKasirWhatsAppButton(orderNumber, formattedDate, totals);

  // Close Drawer & Open Receipt Modal
  closeCartDrawer();
  document.getElementById('receiptModal').classList.remove('hidden');

  // Push order into Kasir ordersStore
  const newKasirOrder = {
    id: 'ord_' + Date.now(),
    orderNumber: orderNumber,
    dateTime: formattedDate,
    customerName: customerName,
    orderType: orderType,
    tableNumber: tableNumber,
    notes: customerNotes,
    items: cart.map(item => ({
      name: item.name,
      portion: item.portion,
      price: item.price,
      quantity: item.quantity,
      variant: item.selectedVariant ? item.selectedVariant.name : (item.variant || null)
    })),
    totalAmount: totals.finalTotal,
    status: 'menunggu',
    timestamp: Date.now()
  };
  ordersStore.unshift(newKasirOrder);
  try {
    localStorage.setItem('sweet_n_sum_orders', JSON.stringify(ordersStore));
  } catch (err) {
    console.error('Gagal menyimpan order ke storage:', err);
  }
  if (currentUser && currentUser.role === 'kasir') {
    renderKasirOrders();
  }
  showToast('Pesanan #' + orderNumber + ' berhasil dicatat & masuk antrean Kasir!');
};

function setupKasirWhatsAppButton(orderNum, dateStr, totals) {
  const waBtn = document.getElementById('btnSendToWhatsApp');
  if (!waBtn) return;

  let message = `Halo Kasir Sweet 'n Sum Plamongan Indah!\n`;
  message += `Saya ingin konfirmasi pesanan:\n`;
  message += `---------------------------------\n`;
  message += `Kode Pesanan : #${orderNum}\n`;
  message += `Nama Pemesan : ${customerName}\n`;
  message += `Jenis Pesanan: ${orderType === 'dine-in' ? `Dine In (${tableNumber})` : 'Takeaway (Bungkus)'}\n`;
  message += `Waktu : ${dateStr}\n`;
  message += `---------------------------------\n`;
  message += `DAFTAR MENU:\n`;
  
  cart.forEach(item => {
    message += `• ${item.quantity}x ${item.name} ${item.variant ? `(${item.variant})` : ''} - ${formatRupiah(item.price * item.quantity)}\n`;
  });

  if (totals.dineInGabinBonus > 0) {
    message += `• [BONUS PROMO] ${totals.dineInGabinBonus}x Donat Manis Gratis (Promo Dine-In Gabin)\n`;
  }
  if (totals.birthdayDonutBonus > 0) {
    message += `• [BONUS PROMO] ${totals.birthdayDonutBonus}x Donat Kentang Gratis (Promo Ultah - KTP siap)\n`;
  }

  if (customerNotes) {
    message += `Catatan Khusus: ${customerNotes}\n`;
  }

  message += `---------------------------------\n`;
  message += `TOTAL TAGIHAN: ${formatRupiah(totals.finalTotal)}\n`;
  message += `Metode Pembayaran di Kasir: Tunai (Cash) / Scan QRIS\n`;
  message += `Mohon segera diproses ya, terima kasih Sweet 'n Sum! 🌸`;

  const phone = '6281234567890'; // Representative cafe phone
  const encoded = encodeURIComponent(message);
  waBtn.onclick = () => {
    window.open(`https://api.whatsapp.com/send?phone=${phone}&text=${encoded}`, '_blank', 'noopener,noreferrer');
  };
}

window.closeReceiptModal = function() {
  document.getElementById('receiptModal').classList.add('hidden');
};

window.printReceipt = function() {
  window.print();
};

window.resetAndNewOrder = function() {
  if (confirm('Selesaikan pesanan dan mulai transaksi baru?')) {
    cart = [];
    isBirthdayPromoApplied = false;
    document.getElementById('customerNotesInput').value = '';
    closeReceiptModal();
    renderKatalog();
    updateCartUI();
    showToast('Terima kasih telah berkunjung ke Sweet n Sum! 🌸');
  }
};

// --- 12. SHOPEEFOOD HYBRID REDIRECT MODAL ---
window.openShopeeFoodModal = function() {
  document.getElementById('shopeeFoodModal').classList.remove('hidden');
};

window.closeShopeeFoodModal = function() {
  document.getElementById('shopeeFoodModal').classList.add('hidden');
};

window.proceedToShopeeFood = function() {
  // Redirect to Sweet n Sum official ShopeeFood store URL
  window.open('https://shopee.co.id/universal-link/now-food', '_blank', 'noopener,noreferrer');
  closeShopeeFoodModal();
};

// --- 13. EVENT FORMULIR: "DECORATING DONUT" UNTUK SISWA TK & SD ---
window.handleDonutEventSubmit = function(e) {
  e.preventDefault();
  
  const childName = document.getElementById('eventChildName').value.trim();
  const childCategory = document.getElementById('eventChildCategory').value;
  const parentName = document.getElementById('eventParentName').value.trim();
  const parentWhatsapp = document.getElementById('eventParentWhatsapp').value.trim();
  const eventSession = document.getElementById('eventSession').value;
  const dietaryNotes = document.getElementById('eventDietaryNotes').value.trim();

  if (!childName || !parentName || !parentWhatsapp) {
    alert('Mohon lengkapi nama anak, orang tua, dan nomor WhatsApp.');
    return false;
  }

  const regCode = 'REG-DONUT-' + Math.floor(100 + Math.random() * 900);

  // Fill digital ticket modal
  document.getElementById('ticketRegCode').textContent = regCode;
  document.getElementById('ticketChildName').textContent = childName;
  document.getElementById('ticketCategory').textContent = childCategory;
  document.getElementById('ticketParentName').textContent = parentName;
  document.getElementById('ticketSession').textContent = eventSession;
  
  // WhatsApp notification link for event coordinator
  const ticketWaBtn = document.getElementById('btnTicketWhatsApp');
  if (ticketWaBtn) {
    let msg = `Halo Tim Sweet 'n Sum!\nSaya ingin konfirmasi pendaftaran Event Decorating Donut:\n\n`;
    msg += `No. Registrasi: ${regCode}\n`;
    msg += `Nama Anak: ${childName} (${childCategory})\n`;
    msg += `Nama Orang Tua: ${parentName}\n`;
    msg += `No. WA: ${parentWhatsapp}\n`;
    msg += `Sesi: ${eventSession}\n`;
    msg += `Fasilitas: Apron, topi chef, donat, butter cream, topping donat dan box\n`;
    msg += `Sertifikat: by. Sweet 'n Sum\n`;
    if (dietaryNotes) msg += `Catatan: ${dietaryNotes}\n`;
    msg += `\nMohon informasi selanjutnya. Terima kasih! 🍩🎨`;

    ticketWaBtn.onclick = () => {
      window.open(`https://api.whatsapp.com/send?phone=6281234567890&text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    };
  }

  // Show ticket modal
  document.getElementById('donutEventModal').classList.remove('hidden');
  document.getElementById('donutEventForm').reset();

  // Push registration into Admin eventRegistrations
  const now = new Date();
  const formattedRegDate = now.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }) + ' • ' + now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';

  const newEventReg = {
    regCode: regCode,
    childName: childName,
    childCategory: childCategory,
    parentName: parentName,
    parentWhatsapp: parentWhatsapp,
    eventSession: eventSession,
    dietaryNotes: dietaryNotes || 'Tidak ada catatan khusus',
    regDate: formattedRegDate,
    status: 'Menunggu'
  };
  eventRegistrations.unshift(newEventReg);
  try {
    localStorage.setItem('sweet_n_sum_events', JSON.stringify(eventRegistrations));
  } catch (err) {
    console.error('Gagal menyimpan pendaftaran ke storage:', err);
  }
  if (currentUser && currentUser.role === 'admin') {
    renderAdminEvents();
  }
  showToast('Pendaftaran ' + childName + ' (' + regCode + ') tersimpan di database Admin!');

  return false;
};

window.closeDonutEventModal = function() {
  document.getElementById('donutEventModal').classList.add('hidden');
};

// --- 14. FACILITY GALLERY MODAL (READING & PLAYING CORNER) ---
window.openFacilityGallery = function(cornerType) {
  const modal = document.getElementById('facilityModal');
  const title = document.getElementById('facilityModalTitle');
  const desc = document.getElementById('facilityModalDesc');
  const img1 = document.getElementById('facilityModalImg1');
  const img2 = document.getElementById('facilityModalImg2');

  if (cornerType === 'reading') {
    title.textContent = '📖 Reading Corner & Rak Buku Lengkap';
    desc.textContent = 'Sudut baca keluarga nyaman yang dilengkapi rak buku estetik dengan koleksi buku cerita bergambar anak, majalah kuliner, serta novel santai. Suasana hening dan nyaman untuk orang tua bersantai sembari mendampingi si kecil.';
    img1.src = 'images/reading-corner-rak-buku.jpg';
    img2.src = 'images/rak-buku-cafe.jpg';
  } else {
    title.textContent = '🧸 Playing Corner & Perosotan Plastik Ramah Anak';
    desc.textContent = 'Area bermain bersih dan higienis yang dilengkapi perosotan plastik warna-warni ramah anak yang aman, karpet busa lembut anti-benturan, meja menggambar, dan mainan edukatif kayu sensori. Membuat si kecil betah dan ceria selama di Sweet n Sum!';
    img1.src = 'images/playing-corner-perosotan.jpg';
    img2.src = 'images/playground-slide.jpg';
  }

  modal.classList.remove('hidden');
};

window.closeFacilityModal = function() {
  document.getElementById('facilityModal').classList.add('hidden');
};

// --- 15. TOAST NOTIFICATION ---
function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'bg-gray-900/90 text-white text-xs font-semibold px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2 transform translate-y-3 opacity-0 transition-all duration-300';
  toast.innerHTML = `
    <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
    <span>${escapeHTML(message)}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.remove('translate-y-3', 'opacity-0');
  }, 10);

  setTimeout(() => {
    toast.classList.add('translate-y-3', 'opacity-0');
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// --- 16. STORE STATUS (OPEN/CLOSED) ---
function checkStoreStatus() {
  const statusBadge = document.getElementById('storeStatusBadge');
  if (!statusBadge) return;
  
  // Hours: 9 AM - 9 PM
  const now = new Date();
  const hours = now.getHours();
  
  if (hours >= 9 && hours < 21) {
    statusBadge.innerHTML = `
      <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
      <span class="font-bold text-emerald-800">Buka Hari Ini: 9 AM - 9 PM</span>
      <span class="text-gray-400">|</span>
      <span class="text-gray-600">Plamongan Indah, Semarang</span>
    `;
  } else {
    statusBadge.innerHTML = `
      <span class="w-2 h-2 rounded-full bg-amber-500"></span>
      <span class="font-bold text-amber-800">Tutup • Buka Jam 9 AM (09.00 WIB)</span>
      <span class="text-gray-400">|</span>
      <span class="text-gray-600">Plamongan Indah, Semarang</span>
    `;
  }
}

// --- 17. EVENT LISTENERS ---
function setupEventListeners() {
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderKatalog();
    });
  }
}


// --- 18. PORTAL STAF: AUTHENTICATION, ADMIN, & KASIR ---

function updateStaffHeaderBadge() {
  const staffBtn = document.getElementById('btnStaffPortal');
  if (!staffBtn) return;
  if (currentUser) {
    const icon = currentUser.role === 'admin' ? '👑' : '💳';
    staffBtn.innerHTML = `
      <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
      <span class="font-bold text-xs">${icon} ${escapeHTML(currentUser.shortName)}</span>
    `;
    staffBtn.className = 'relative px-3.5 py-2 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-emerald-200 transition active:scale-95 cursor-pointer';
  } else {
    staffBtn.innerHTML = `
      <span class="text-sm">🔐</span>
      <span class="font-bold text-xs">Portal Staf</span>
    `;
    staffBtn.className = 'relative px-3.5 py-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-rose-200 transition active:scale-95 cursor-pointer';
  }
}

window.initStaffPortalViews = function() {
  const loginView = document.getElementById('staffLoginView');
  const adminView = document.getElementById('adminDashboardView');
  const kasirView = document.getElementById('kasirDashboardView');
  const roleBadge = document.getElementById('staffRoleBadge');
  const userHeaderInfo = document.getElementById('staffUserHeaderInfo');
  const headerUserName = document.getElementById('staffHeaderUserName');
  const portalTitle = document.getElementById('staffPortalTitle');
  const portalSubtitle = document.getElementById('staffPortalSubtitle');

  if (currentUser && currentUser.role === 'admin') {
    // Show admin dashboard
    if (loginView) { loginView.classList.add('hidden'); loginView.style.display = 'none'; }
    if (adminView) { adminView.classList.remove('hidden'); adminView.style.display = 'block'; }
    if (kasirView) { kasirView.classList.add('hidden'); kasirView.style.display = 'none'; }
    if (roleBadge) {
      roleBadge.textContent = '👑 Admin Portal';
      roleBadge.className = 'px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-white text-rose-700 shadow-xs';
      roleBadge.classList.remove('hidden');
      roleBadge.style.display = 'inline-block';
    }
    if (userHeaderInfo) { userHeaderInfo.classList.remove('hidden'); userHeaderInfo.style.display = 'flex'; }
    if (headerUserName) headerUserName.textContent = currentUser.name;
    if (portalTitle) portalTitle.textContent = "Dashboard Admin Cafe";
    if (portalSubtitle) portalSubtitle.textContent = "Kelola Pendaftar Event Decorating Donut & Tambah Menu Baru";
    switchAdminTab('events');
    renderAdminEvents();
  } else if (currentUser && currentUser.role === 'kasir') {
    // Show kasir dashboard
    if (loginView) { loginView.classList.add('hidden'); loginView.style.display = 'none'; }
    if (adminView) { adminView.classList.add('hidden'); adminView.style.display = 'none'; }
    if (kasirView) { kasirView.classList.remove('hidden'); kasirView.style.display = 'block'; }
    if (roleBadge) {
      roleBadge.textContent = '💳 Kasir Portal';
      roleBadge.className = 'px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-white text-emerald-800 shadow-xs';
      roleBadge.classList.remove('hidden');
      roleBadge.style.display = 'inline-block';
    }
    if (userHeaderInfo) { userHeaderInfo.classList.remove('hidden'); userHeaderInfo.style.display = 'flex'; }
    if (headerUserName) headerUserName.textContent = currentUser.name;
    if (portalTitle) portalTitle.textContent = "POS & Antrean Kasir";
    if (portalSubtitle) portalSubtitle.textContent = "Pantau & Terima Pesanan Masuk Pengunjung Secara Real-Time";
    renderKasirOrders();
  } else {
    // Default to login view
    currentUser = null;
    try { localStorage.removeItem('sweet_n_sum_current_user'); } catch (e) {}
    if (loginView) { loginView.classList.remove('hidden'); loginView.style.display = 'block'; }
    if (adminView) { adminView.classList.add('hidden'); adminView.style.display = 'none'; }
    if (kasirView) { kasirView.classList.add('hidden'); kasirView.style.display = 'none'; }
    if (roleBadge) { roleBadge.classList.add('hidden'); roleBadge.style.display = 'none'; }
    if (userHeaderInfo) { userHeaderInfo.classList.add('hidden'); userHeaderInfo.style.display = 'none'; }
    if (portalTitle) portalTitle.textContent = "Portal Staf Sweet 'n Sum";
    if (portalSubtitle) portalSubtitle.textContent = "Sistem Terintegrasi Khusus Manajemen Cafe & Kasir";
  }
  updateStaffHeaderBadge();
};

window.openStaffPortal = function() {
  const modal = document.getElementById('staffPortalModal');
  if (!modal) return;
  modal.style.display = 'flex';
  modal.classList.remove('hidden');
  window.initStaffPortalViews();
};

window.closeStaffPortal = function() {
  const modal = document.getElementById('staffPortalModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.style.display = 'none';
  }
};

window.loginStaff = function(e) {
  if (e && e.preventDefault) e.preventDefault();
  
  const roleSelect = document.getElementById('staffRoleSelect');
  const usernameInput = document.getElementById('staffUsername');
  const passwordInput = document.getElementById('staffPassword');
  const errorBox = document.getElementById('staffLoginError');

  const selectedRole = roleSelect ? roleSelect.value : 'admin';
  const username = usernameInput ? usernameInput.value.trim().toLowerCase() : '';
  const password = passwordInput ? passwordInput.value.trim() : '';

  const account = STAFF_ACCOUNTS[selectedRole];
  if (!account || username !== account.username || password !== account.password) {
    if (errorBox) {
      errorBox.textContent = `Username atau password untuk peran ${selectedRole.toUpperCase()} salah. Silakan periksa kredensial demo.`;
      errorBox.classList.remove('hidden');
    }
    return false;
  }

  if (errorBox) errorBox.classList.add('hidden');
  currentUser = toSafeSessionUser(account);
  try {
    localStorage.setItem('sweet_n_sum_current_user', JSON.stringify(currentUser));
  } catch (err) {
    console.error('Gagal menyimpan user:', err);
  }

  showToast(`Selamat datang kembali, ${currentUser.shortName}!`);
  openStaffPortal();
  return false;
};

window.quickFillLogin = function(role) {
  const account = STAFF_ACCOUNTS[role];
  if (!account) return;

  const roleSelect = document.getElementById('staffRoleSelect');
  const usernameInput = document.getElementById('staffUsername');
  const passwordInput = document.getElementById('staffPassword');
  const errorBox = document.getElementById('staffLoginError');

  if (roleSelect) roleSelect.value = role;
  if (usernameInput) usernameInput.value = account.username;
  if (passwordInput) passwordInput.value = account.password;
  if (errorBox) errorBox.classList.add('hidden');

  currentUser = toSafeSessionUser(account);
  try {
    localStorage.setItem('sweet_n_sum_current_user', JSON.stringify(currentUser));
  } catch (err) {
    console.error('Gagal menyimpan user:', err);
  }

  showToast(`Masuk sebagai ${account.shortName}`);
  openStaffPortal();
};

window.logoutStaff = function() {
  currentUser = null;
  try {
    localStorage.removeItem('sweet_n_sum_current_user');
  } catch (err) {
    console.error('Gagal menghapus user:', err);
  }
  showToast('Anda telah keluar dari Portal Staf.');
  openStaffPortal();
};

// --- ADMIN FEATURES ---

window.switchAdminTab = function(tabName) {
  const tabEvents = document.getElementById('adminSubtabEvents');
  const tabAddMenu = document.getElementById('adminSubtabAddMenu');
  const tabMenuList = document.getElementById('adminSubtabMenuList');

  const btnEvents = document.getElementById('adminTabBtnEvents');
  const btnAddMenu = document.getElementById('adminTabBtnAddMenu');
  const btnMenuList = document.getElementById('adminTabBtnMenuList');

  const activeBtnClass = 'px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 text-white shadow-xs transition cursor-pointer';
  const inactiveBtnClass = 'px-4 py-2 rounded-xl text-xs font-bold bg-white text-gray-700 hover:bg-rose-50 border border-gray-200 transition cursor-pointer';

  if (btnEvents) btnEvents.className = tabName === 'events' ? activeBtnClass : inactiveBtnClass;
  if (btnAddMenu) btnAddMenu.className = tabName === 'add-menu' ? activeBtnClass : inactiveBtnClass;
  if (btnMenuList) btnMenuList.className = tabName === 'menu-list' ? activeBtnClass : inactiveBtnClass;

  if (tabEvents) tabEvents.classList.toggle('hidden', tabName !== 'events');
  if (tabAddMenu) tabAddMenu.classList.toggle('hidden', tabName !== 'add-menu');
  if (tabMenuList) tabMenuList.classList.toggle('hidden', tabName !== 'menu-list');

  if (tabName === 'events') renderAdminEvents();
  if (tabName === 'add-menu') updateMenuPreview();
  if (tabName === 'menu-list') renderAdminMenuList();
};

window.renderAdminEvents = function() {
  const container = document.getElementById('adminEventsListContainer');
  if (!container) return;

  const searchInput = document.getElementById('adminEventSearchInput');
  const filterSession = document.getElementById('adminEventFilterSession');

  const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
  const sessionVal = filterSession ? filterSession.value : 'all';

  // Filter registrations
  const filtered = eventRegistrations.filter(reg => {
    const matchSearch = reg.childName.toLowerCase().includes(query) ||
                        reg.parentName.toLowerCase().includes(query) ||
                        reg.regCode.toLowerCase().includes(query) ||
                        reg.parentWhatsapp.includes(query);
    const matchSession = sessionVal === 'all' || reg.eventSession === sessionVal;
    return matchSearch && matchSession;
  });

  // Calculate stats
  const total = eventRegistrations.length;
  const verified = eventRegistrations.filter(r => r.status === 'Terverifikasi').length;
  const pending = total - verified;
  const quotaTotal = 40; // 20 per session * 2 sessions
  const remaining = Math.max(0, quotaTotal - total);

  const statTotal = document.getElementById('adminStatTotalEvents');
  const statVerified = document.getElementById('adminStatVerifiedEvents');
  const statPending = document.getElementById('adminStatPendingEvents');
  const statRemaining = document.getElementById('adminStatRemainingQuota');

  if (statTotal) statTotal.textContent = total;
  if (statVerified) statVerified.textContent = verified;
  if (statPending) statPending.textContent = pending;
  if (statRemaining) statRemaining.textContent = remaining;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="bg-white p-8 rounded-2xl border border-gray-100 text-center space-y-2">
        <div class="text-3xl">🍩</div>
        <div class="font-bold text-gray-700 text-sm">Tidak ada pendaftar event yang cocok</div>
        <p class="text-xs text-gray-400">Pendaftaran baru yang diinput via website akan otomatis muncul di sini.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(reg => {
    const isVerified = reg.status === 'Terverifikasi';
    const statusBadge = isVerified 
      ? `<span class="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-200">✅ Terverifikasi</span>`
      : `<span class="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-800 border border-amber-200">⏳ Menunggu Verifikasi</span>`;

    const cleanWA = String(reg.parentWhatsapp || '').replace(/[^0-9]/g, '');
    const waLink = cleanWA.startsWith('0') ? '62' + cleanWA.slice(1) : cleanWA;
    const waMsg = encodeURIComponent(`Halo Ibu/Bapak ${reg.parentName}, kami dari Manajemen Sweet 'n Sum ingin konfirmasi pendaftaran workshop Decorating Donut untuk ${reg.childName} (${reg.regCode}).`);

    const safeRegCode = escapeHTML(reg.regCode);
    const safeChildName = escapeHTML(reg.childName);
    const safeChildCat = escapeHTML(reg.childCategory);
    const safeParentName = escapeHTML(reg.parentName);
    const safeParentWA = escapeHTML(reg.parentWhatsapp);
    const safeSession = escapeHTML(reg.eventSession);
    const safeRegDate = escapeHTML(reg.regDate);
    const safeNotes = escapeHTML(reg.dietaryNotes || 'Tidak ada alergi');

    return `
      <div class="bg-white p-4 sm:p-5 rounded-2xl border border-pink-100 shadow-2xs hover:shadow-xs transition space-y-3">
        <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-gray-100 pb-2.5">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="font-mono text-xs font-bold px-2 py-0.5 rounded-lg bg-pink-50 text-rose-700 border border-pink-200">${safeRegCode}</span>
            <h5 class="font-bold text-sm text-gray-900">${safeChildName}</h5>
            <span class="text-[11px] text-gray-500 bg-stone-100 px-2 py-0.5 rounded-md font-medium">${safeChildCat}</span>
          </div>
          <div>${statusBadge}</div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-gray-600">
          <div>
            <div class="text-[10px] uppercase font-bold text-gray-400">Orang Tua / Wali</div>
            <div class="font-semibold text-gray-800">${safeParentName}</div>
            <div class="text-[11px] text-gray-500 font-mono">${safeParentWA}</div>
          </div>
          <div>
            <div class="text-[10px] uppercase font-bold text-gray-400">Sesi Workshop</div>
            <div class="font-semibold text-gray-800">${safeSession}</div>
            <div class="text-[11px] text-gray-400">${safeRegDate}</div>
          </div>
          <div>
            <div class="text-[10px] uppercase font-bold text-gray-400">Catatan Khusus / Alergi</div>
            <div class="font-medium text-amber-800 bg-amber-50/80 px-2 py-1 rounded-lg border border-amber-100 text-[11px]">
              ${safeNotes}
            </div>
          </div>
        </div>

        <div class="flex items-center justify-between pt-2 border-t border-gray-100 flex-wrap gap-2">
          <div class="flex items-center gap-1.5">
            <button 
              onclick="toggleEventStatus('${safeRegCode}')" 
              class="px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${isVerified ? 'bg-amber-100 hover:bg-amber-200 text-amber-800' : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs'}"
            >
              ${isVerified ? '↩️ Batal Verifikasi' : '✅ Verifikasi Pendaftar'}
            </button>
            <a 
              href="https://wa.me/${waLink}?text=${waMsg}" 
              target="_blank" 
              rel="noopener noreferrer"
              class="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 transition flex items-center gap-1"
            >
              <span>💬 Chat WhatsApp</span>
            </a>
          </div>

          <button 
            onclick="deleteEventRegistration('${safeRegCode}')" 
            class="px-2.5 py-1.5 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 transition cursor-pointer"
          >
            🗑️ Hapus
          </button>
        </div>
      </div>
    `;
  }).join('');
};

window.toggleEventStatus = function(regCode) {
  const reg = eventRegistrations.find(r => r.regCode === regCode);
  if (!reg) return;

  reg.status = reg.status === 'Terverifikasi' ? 'Menunggu' : 'Terverifikasi';
  try {
    localStorage.setItem('sweet_n_sum_events', JSON.stringify(eventRegistrations));
  } catch (err) {
    console.error('Gagal update event:', err);
  }
  renderAdminEvents();
  showToast(`Status pendaftaran ${reg.childName} diubah menjadi: ${reg.status}`);
};

window.deleteEventRegistration = function(regCode) {
  const reg = eventRegistrations.find(r => r.regCode === regCode);
  if (!reg) return;

  if (confirm(`Apakah Anda yakin ingin menghapus pendaftaran atas nama ${reg.childName} (${regCode})?`)) {
    eventRegistrations = eventRegistrations.filter(r => r.regCode !== regCode);
    try {
      localStorage.setItem('sweet_n_sum_events', JSON.stringify(eventRegistrations));
    } catch (err) {
      console.error('Gagal hapus event:', err);
    }
    renderAdminEvents();
    showToast(`Pendaftaran ${reg.childName} telah dihapus.`);
  }
};

window.updateMenuPreview = function() {
  const name = document.getElementById('newMenuName')?.value.trim() || 'Nama Menu Baru';
  const desc = document.getElementById('newMenuDescription')?.value.trim() || 'Deskripsi lezat menu baru Anda akan tampil di sini.';
  const price = document.getElementById('newMenuPrice')?.value || 18000;
  const portion = document.getElementById('newMenuPortion')?.value.trim() || '4 Pcs / Porsi';
  const flavor = document.getElementById('newMenuFlavor')?.value.trim() || 'Catatan rasa lezat khas menu';
  const image = sanitizeImageUrl(document.getElementById('newMenuImage')?.value.trim() || 'images/dimsum-mentai.jpg');
  const isBestSeller = document.getElementById('newMenuIsBestSeller')?.checked || false;

  const prevName = document.getElementById('prevName');
  const prevDesc = document.getElementById('prevDesc');
  const prevPrice = document.getElementById('prevPrice');
  const prevPortion = document.getElementById('prevPortion');
  const prevFlavor = document.getElementById('prevFlavor');
  const prevImg = document.getElementById('prevImg');
  const prevBadge = document.getElementById('prevBadge');

  if (prevName) prevName.textContent = name;
  if (prevDesc) prevDesc.textContent = desc;
  if (prevPrice) prevPrice.textContent = formatRupiah(Number(price) || 0);
  if (prevPortion) prevPortion.textContent = portion;
  if (prevFlavor) prevFlavor.textContent = flavor;
  if (prevImg) prevImg.src = image;
  if (prevBadge) prevBadge.classList.toggle('hidden', !isBestSeller);
};

window.setNewMenuImagePreset = function(src) {
  const imgInput = document.getElementById('newMenuImage');
  if (imgInput) {
    imgInput.value = src;
    updateMenuPreview();
  }
};

window.handleAddNewMenu = function(e) {
  if (e && e.preventDefault) e.preventDefault();

  const name = document.getElementById('newMenuName')?.value.trim();
  const category = document.getElementById('newMenuCategory')?.value || 'dimsum';
  const price = Number(document.getElementById('newMenuPrice')?.value) || 0;
  const portion = document.getElementById('newMenuPortion')?.value.trim() || '1 Porsi';
  const description = document.getElementById('newMenuDescription')?.value.trim();
  const flavorNotes = document.getElementById('newMenuFlavor')?.value.trim() || 'Lezat khas Sweet n Sum';
  const image = sanitizeImageUrl(document.getElementById('newMenuImage')?.value.trim() || 'images/dimsum-mentai.jpg');
  const isBestSeller = document.getElementById('newMenuIsBestSeller')?.checked || false;

  if (!name || !Number.isFinite(price) || price <= 0 || !description) {
    alert('Mohon lengkapi nama menu, harga valid, dan deskripsi menu.');
    return false;
  }

  const newMenuItem = {
    id: 'menu-custom-' + Date.now(),
    name: name,
    category: category,
    price: price,
    portion: portion,
    description: description,
    image: image,
    isBestSeller: isBestSeller,
    badgeText: isBestSeller ? '⭐ BEST SELLER ADMIN' : 'Menu Baru Cafe',
    flavorNotes: flavorNotes,
    isCustom: true
  };

  // Add to active MENU_ITEMS
  if (isBestSeller) {
    MENU_ITEMS.unshift(newMenuItem);
  } else {
    MENU_ITEMS.push(newMenuItem);
  }

  // Add to customMenus and persist
  customMenus.push(newMenuItem);
  try {
    localStorage.setItem('sweet_n_sum_custom_menus', JSON.stringify(customMenus));
  } catch (err) {
    console.error('Gagal simpan menu baru:', err);
  }

  // Refresh website catalog
  renderKatalog();

  // Reset form
  const form = document.getElementById('addNewMenuForm');
  if (form) form.reset();
  setNewMenuImagePreset('images/dimsum-mentai.jpg');

  showToast(`Menu "${name}" berhasil ditambahkan & langsung tayang di katalog!`);
  switchAdminTab('menu-list');
  return false;
};

window.deleteCustomMenu = function(menuId) {
  const item = MENU_ITEMS.find(m => m.id === menuId);
  if (!item) return;

  if (confirm(`Apakah Anda yakin ingin menghapus menu "${item.name}" dari katalog?`)) {
    MENU_ITEMS = MENU_ITEMS.filter(m => m.id !== menuId);
    customMenus = customMenus.filter(m => m.id !== menuId);
    try {
      localStorage.setItem('sweet_n_sum_custom_menus', JSON.stringify(customMenus));
    } catch (err) {
      console.error('Gagal hapus menu kustom:', err);
    }
    renderKatalog();
    renderAdminMenuList();
    showToast(`Menu "${item.name}" berhasil dihapus dari katalog.`);
  }
};

window.renderAdminMenuList = function() {
  const container = document.getElementById('adminMenuCatalogList');
  if (!container) return;

  container.innerHTML = MENU_ITEMS.map(item => {
    const safeId = escapeHTML(item.id);
    const safeName = escapeHTML(item.name);
    const safeCat = escapeHTML(item.category);
    const safePortion = escapeHTML(item.portion);
    const safeImg = escapeHTML(sanitizeImageUrl(item.image));

    return `
      <div class="bg-white p-3.5 rounded-2xl border border-gray-100 shadow-2xs flex items-center justify-between gap-3">
        <div class="flex items-center gap-3 min-w-0">
          <img src="${safeImg}" alt="${safeName}" class="w-14 h-14 rounded-xl object-cover shrink-0 border border-pink-100" />
          <div class="min-w-0">
            <div class="font-bold text-xs text-gray-900 truncate">${safeName}</div>
            <div class="text-[11px] font-bold text-rose-600">${formatRupiah(item.price)}</div>
            <div class="text-[10px] text-gray-400 capitalize">${safeCat} • ${safePortion}</div>
          </div>
        </div>

        <div class="shrink-0 text-right">
          ${item.isCustom ? `
            <button 
              onclick="deleteCustomMenu('${safeId}')" 
              class="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold border border-rose-200 transition cursor-pointer"
            >
              🗑️ Hapus
            </button>
          ` : `
            <span class="px-2 py-0.5 rounded-md bg-stone-100 text-gray-500 text-[10px] font-medium">Bawaan</span>
          `}
        </div>
      </div>
    `;
  }).join('');
};

// --- KASIR FEATURES ---

window.setKasirOrderFilter = function(filter) {
  kasirOrderFilter = filter;

  const btnAll = document.getElementById('kasirFilterBtn_all');
  const btnMenunggu = document.getElementById('kasirFilterBtn_menunggu');
  const btnDiproses = document.getElementById('kasirFilterBtn_diproses');
  const btnSelesai = document.getElementById('kasirFilterBtn_selesai');

  const activeClass = 'px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-600 text-white shadow-xs transition cursor-pointer';
  const inactiveClass = 'px-3 py-1.5 rounded-xl text-xs font-bold bg-white text-gray-700 hover:bg-stone-50 border border-gray-200 transition cursor-pointer';

  if (btnAll) btnAll.className = filter === 'all' ? activeClass : inactiveClass;
  if (btnMenunggu) btnMenunggu.className = filter === 'menunggu' ? activeClass : inactiveClass;
  if (btnDiproses) btnDiproses.className = filter === 'diproses' ? activeClass : inactiveClass;
  if (btnSelesai) btnSelesai.className = filter === 'selesai' ? activeClass : inactiveClass;

  renderKasirOrders();
};

window.renderKasirOrders = function() {
  const container = document.getElementById('kasirOrdersListContainer');
  if (!container) return;

  const searchInput = document.getElementById('kasirOrderSearchInput');
  const query = searchInput ? searchInput.value.trim().toLowerCase() : '';

  // Stats calculation
  const countAll = ordersStore.length;
  const countMenunggu = ordersStore.filter(o => o.status === 'menunggu').length;
  const countDiproses = ordersStore.filter(o => o.status === 'diproses').length;
  const countSelesai = ordersStore.filter(o => o.status === 'selesai').length;
  const totalRevenue = ordersStore
    .filter(o => o.status === 'selesai')
    .reduce((sum, o) => sum + (o.totalAmount || 0), 0);

  // Update counts in DOM
  const elCountAll = document.getElementById('countFilterAll');
  const elCountMenunggu = document.getElementById('countFilterMenunggu');
  const elCountDiproses = document.getElementById('countFilterDiproses');
  const elCountSelesai = document.getElementById('countFilterSelesai');

  const statPending = document.getElementById('kasirStatPending');
  const statProcessing = document.getElementById('kasirStatProcessing');
  const statCompleted = document.getElementById('kasirStatCompleted');
  const statRevenue = document.getElementById('kasirStatRevenue');

  if (elCountAll) elCountAll.textContent = countAll;
  if (elCountMenunggu) elCountMenunggu.textContent = countMenunggu;
  if (elCountDiproses) elCountDiproses.textContent = countDiproses;
  if (elCountSelesai) elCountSelesai.textContent = countSelesai;

  if (statPending) statPending.textContent = countMenunggu;
  if (statProcessing) statProcessing.textContent = countDiproses;
  if (statCompleted) statCompleted.textContent = countSelesai;
  if (statRevenue) statRevenue.textContent = formatRupiah(totalRevenue);

  // Filter orders
  const filtered = ordersStore.filter(order => {
    const matchFilter = kasirOrderFilter === 'all' || order.status === kasirOrderFilter;
    const matchSearch = order.orderNumber.toLowerCase().includes(query) ||
                        order.customerName.toLowerCase().includes(query) ||
                        (order.tableNumber && order.tableNumber.toLowerCase().includes(query));
    return matchFilter && matchSearch;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="bg-white p-8 rounded-2xl border border-gray-100 text-center space-y-2">
        <div class="text-3xl">☕</div>
        <div class="font-bold text-gray-700 text-sm">Tidak ada pesanan pada kategori ini</div>
        <p class="text-xs text-gray-400">Pesanan baru dari keranjang kasir website akan muncul di sini secara real-time.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(order => {
    let statusBadgeHTML = '';
    let actionButtonsHTML = '';
    const safeOrderId = escapeHTML(order.id);
    const safeOrderNumber = escapeHTML(order.orderNumber);
    const safeCustomerName = escapeHTML(order.customerName);
    const safeDateTime = escapeHTML(order.dateTime);
    const safeTableNumber = escapeHTML(order.tableNumber || 'Dine-In');
    const safeOrderNotes = escapeHTML(order.notes);

    if (order.status === 'menunggu') {
      statusBadgeHTML = `<span class="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-800 border border-amber-200 animate-pulse">⏳ Menunggu Konfirmasi Kasir</span>`;
      actionButtonsHTML = `
        <button 
          onclick="acceptKasirOrder('${safeOrderId}')" 
          class="px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-xs transition flex items-center gap-1.5 cursor-pointer"
        >
          <span>🍳 Terima Pesanan</span>
        </button>
        <button 
          onclick="cancelKasirOrder('${safeOrderId}')" 
          class="px-3 py-2 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 transition cursor-pointer"
        >
          ❌ Batalkan
        </button>
      `;
    } else if (order.status === 'diproses') {
      statusBadgeHTML = `<span class="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-blue-100 text-blue-800 border border-blue-200">🍳 Sedang Diproses Dapur</span>`;
      actionButtonsHTML = `
        <button 
          onclick="completeKasirOrder('${safeOrderId}')" 
          class="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs transition flex items-center gap-1.5 cursor-pointer"
        >
          <span>✅ Selesaikan & Tandai Lunas</span>
        </button>
        <button 
          onclick="reprintKasirOrder('${safeOrderId}')" 
          class="px-3 py-2 rounded-xl text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-700 transition cursor-pointer"
        >
          🖨️ Cetak Struk
        </button>
      `;
    } else if (order.status === 'selesai') {
      statusBadgeHTML = `<span class="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-200">✅ Selesai & Lunas</span>`;
      actionButtonsHTML = `
        <button 
          onclick="reprintKasirOrder('${safeOrderId}')" 
          class="px-3 py-1.5 rounded-xl text-xs font-bold bg-gray-100 hover:bg-gray-200 text-gray-700 transition flex items-center gap-1 cursor-pointer"
        >
          <span>🖨️ Buka Struk Kasir</span>
        </button>
      `;
    }

    const itemsSummaryHTML = order.items.map(it => `
      <div class="flex items-center justify-between text-xs py-1 border-b border-stone-100">
        <div class="text-gray-700">
          <span class="font-bold text-gray-900">${Number(it.quantity) || 0}x</span> ${escapeHTML(it.name)}
          ${it.variant ? `<span class="text-[11px] text-purple-700 font-medium">(${escapeHTML(it.variant)})</span>` : ''}
        </div>
        <div class="font-semibold text-gray-800">${formatRupiah(it.price * it.quantity)}</div>
      </div>
    `).join('');

    const isDineIn = order.orderType === 'dine-in';
    const typeBadge = isDineIn
      ? `<span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">🍽️ ${safeTableNumber}</span>`
      : `<span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">🛍️ Bungkus (Takeaway)</span>`;

    return `
      <div class="bg-white p-4 sm:p-5 rounded-2xl border border-pink-100 shadow-2xs hover:shadow-xs transition space-y-3">
        <!-- Order Header -->
        <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-gray-100 pb-2.5">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="font-mono text-xs font-extrabold px-2 py-0.5 rounded-lg bg-gray-900 text-white">#${safeOrderNumber}</span>
            <span class="font-bold text-sm text-gray-900">${safeCustomerName}</span>
            ${typeBadge}
            <span class="text-[11px] text-gray-400 font-medium">${safeDateTime}</span>
          </div>
          <div>${statusBadgeHTML}</div>
        </div>

        <!-- Order Items Detail -->
        <div class="bg-stone-50/70 p-3 rounded-xl border border-stone-200/60 space-y-1">
          <div class="text-[10px] uppercase font-bold text-gray-400 mb-1">Rincian Menu Pesanan</div>
          ${itemsSummaryHTML}
          ${order.notes ? `
            <div class="pt-1.5 text-xs text-amber-800 flex items-start gap-1">
              <span class="font-bold">Catatan:</span>
              <span>"${safeOrderNotes}"</span>
            </div>
          ` : ''}
        </div>

        <!-- Order Footer & Actions -->
        <div class="flex items-center justify-between pt-2 border-t border-gray-100 flex-wrap gap-2">
          <div class="flex items-baseline gap-1.5">
            <span class="text-xs text-gray-500">Total Tagihan:</span>
            <span class="font-heading text-base font-extrabold text-rose-600">${formatRupiah(order.totalAmount)}</span>
          </div>

          <div class="flex items-center gap-2">
            ${actionButtonsHTML}
          </div>
        </div>
      </div>
    `;
  }).join('');
};

window.acceptKasirOrder = function(orderId) {
  const order = ordersStore.find(o => o.id === orderId);
  if (!order) return;

  order.status = 'diproses';
  try {
    localStorage.setItem('sweet_n_sum_orders', JSON.stringify(ordersStore));
  } catch (err) {
    console.error('Gagal update order:', err);
  }

  renderKasirOrders();
  showToast(`Pesanan #${order.orderNumber} (${order.customerName}) DITERIMA & masuk dapur!`);
};

window.completeKasirOrder = function(orderId) {
  const order = ordersStore.find(o => o.id === orderId);
  if (!order) return;

  order.status = 'selesai';
  try {
    localStorage.setItem('sweet_n_sum_orders', JSON.stringify(ordersStore));
  } catch (err) {
    console.error('Gagal update order:', err);
  }

  renderKasirOrders();
  showToast(`Pesanan #${order.orderNumber} SELESAI & ditandai Lunas!`);
};

window.cancelKasirOrder = function(orderId) {
  const order = ordersStore.find(o => o.id === orderId);
  if (!order) return;

  if (confirm(`Apakah Anda yakin ingin membatalkan pesanan #${order.orderNumber} (${order.customerName})?`)) {
    ordersStore = ordersStore.filter(o => o.id !== orderId);
    try {
      localStorage.setItem('sweet_n_sum_orders', JSON.stringify(ordersStore));
    } catch (err) {
      console.error('Gagal hapus order:', err);
    }
    renderKasirOrders();
    showToast(`Pesanan #${order.orderNumber} telah dibatalkan.`);
  }
};

window.reprintKasirOrder = function(orderId) {
  const order = ordersStore.find(o => o.id === orderId);
  if (!order) return;

  // Populate receipt modal
  document.getElementById('receiptOrderNumber').textContent = `#${order.orderNumber}`;
  document.getElementById('receiptDateTime').textContent = order.dateTime;
  document.getElementById('receiptCustomerName').textContent = order.customerName;
  document.getElementById('receiptOrderType').textContent = order.orderType === 'dine-in' ? `Makan di Tempat (${order.tableNumber})` : 'Bungkus Pulang (Takeaway)';
  document.getElementById('receiptTotalAmount').textContent = formatRupiah(order.totalAmount);

  const receiptItemsContainer = document.getElementById('receiptItemsContainer');
  if (receiptItemsContainer) {
    receiptItemsContainer.innerHTML = order.items.map(it => `
      <div class="flex items-start justify-between py-2 border-b border-dashed border-gray-200 text-xs">
        <div>
          <div class="font-bold text-gray-800">${Number(it.quantity) || 0}x ${escapeHTML(it.name)}</div>
          ${it.variant ? `<div class="text-[11px] text-purple-700">Varian: ${escapeHTML(it.variant)}</div>` : ''}
          <div class="text-[10px] text-gray-400">${formatRupiah(it.price)} per pcs</div>
        </div>
        <div class="font-bold text-gray-900">${formatRupiah(it.price * it.quantity)}</div>
      </div>
    `).join('');
  }

  const receiptNotesWrapper = document.getElementById('receiptNotesWrapper');
  const receiptNotesText = document.getElementById('receiptNotesText');
  if (order.notes) {
    if (receiptNotesWrapper) receiptNotesWrapper.classList.remove('hidden');
    if (receiptNotesText) receiptNotesText.textContent = order.notes;
  } else {
    if (receiptNotesWrapper) receiptNotesWrapper.classList.add('hidden');
  }

  // Open receipt modal
  const receiptModal = document.getElementById('receiptModal');
  if (receiptModal) receiptModal.classList.remove('hidden');
};
