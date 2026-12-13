// اكتب رقم واتساب المطعم هنا بكود الدولة من غير + (مثال: 2010xxxxxxxx)
const WHATSAPP_NUMBER = "";

const foodImg = "./food.jpg.png";
let currentLang = localStorage.getItem('omHashemLang') || 'ar';
let activeCategory = 'All';
let searchQuery = '';

const translations = {
    ar: {
        addCart: "أضف للسلة", emptyCart: "السلة فارغة حالياً", total: "الإجمالي:",
        delivery: "دليفري", pickup: "استلام من المطعم", namePlace: "الاسم بالكامل",
        phonePlace: "رقم الهاتف", addressPlace: "العنوان بالتفصيل (للدليفري فقط)",
        confirmBtn: "تأكيد وإرسال الطلب عبر واتساب", toastMsg: "تمت الإضافة إلى السلة بنجاح",
        currency: "ج.م", addressTitle: "📍 عنوان المطعم:", addressText: "مطعم أم هاشم - مدينة بدر، بجوار الخزان", 
        mapBtn: "🗺️ عرض على الخريطة", all: "الكل", searchPlace: "ابحث عن صنف الأكل هنا..."
    },
    en: {
        addCart: "Add to Cart", emptyCart: "Cart is empty", total: "Total:",
        delivery: "Delivery", pickup: "Pickup", namePlace: "Full Name",
        phonePlace: "Phone Number", addressPlace: "Detailed Address (Delivery only)",
        confirmBtn: "Confirm & Send via WhatsApp", toastMsg: "Added to cart successfully",
        currency: "EGP", addressTitle: "📍 Restaurant Address:", addressText: "Om Hashem - Badr City, Next to the tank", 
        mapBtn: "🗺️ View on Map", all: "All", searchPlace: "Search for food here..."
    }
};

const menuData = [
    { id: 1, category: "المحاشي", name: "ربع كيلو محاشي مشكل / ورق عنب", price: 40, img: foodImg },
    { id: 2, category: "المحاشي", name: "نصف كيلو محاشي مشكل / ورق عنب", price: 80, img: foodImg },
    { id: 3, category: "المحاشي", name: "كيلو محاشي مشكل / ورق عنب", price: 160, img: foodImg },
    { id: 4, category: "الحواوشي", name: "رغيف حواوشي عادي", price: 25, img: foodImg },
    { id: 5, category: "الحواوشي", name: "رغيف حواوشي وسط", price: 30, img: foodImg },
    { id: 6, category: "الحواوشي", name: "رغيف حواوشي خصوصي كندوز", price: 50, img: foodImg },
    { id: 7, category: "الحواوشي", name: "رغيف حواوشي ضاني", price: 60, img: foodImg },
    { id: 8, category: "الساندوتشات", name: "ساندوتش لحمة", price: 75, img: foodImg },
    { id: 9, category: "الساندوتشات", name: "ساندوتش طرب", price: 65, img: foodImg },
    { id: 10, category: "الساندوتشات", name: "ساندوتش كفتة كندوز", price: 35, img: foodImg },
    { id: 11, category: "الساندوتشات", name: "ساندوتش كفتة ضاني", price: 40, img: foodImg },
    { id: 12, category: "طواجن اللحوم", name: "طاجن صغير (كندوز)", price: 60, img: foodImg },
    { id: 13, category: "طواجن اللحوم", name: "طاجن صغير (ضاني)", price: 70, img: foodImg },
    { id: 14, category: "طواجن اللحوم", name: "طاجن وسط (كندوز)", price: 110, img: foodImg },
    { id: 15, category: "طواجن اللحوم", name: "طاجن وسط (ضاني)", price: 125, img: foodImg },
    { id: 16, category: "طواجن اللحوم", name: "طاجن كبير (كندوز)", price: 165, img: foodImg },
    { id: 17, category: "طواجن اللحوم", name: "طاجن كبير (ضاني)", price: 175, img: foodImg },
    { id: 18, category: "طواجن اللحوم", name: "طاجن عكاوى / فواكه السعادة (كندوز)", price: 200, img: foodImg },
    { id: 19, category: "طواجن اللحوم", name: "طاجن عكاوى / فواكه السعادة (ضاني)", price: 225, img: foodImg },
    { id: 20, category: "طواجن اللحوم", name: "طاجن لحمة برأس والقلب السمين (كندوز)", price: 400, img: foodImg },
    { id: 21, category: "طواجن اللحوم", name: "طاجن لحمة برأس والقلب السمين (ضاني)", price: 450, img: foodImg },
    { id: 22, category: "الطرب", name: "ربع كيلو طرب (كندوز)", price: 110, img: foodImg },
    { id: 23, category: "الطرب", name: "نصف كيلو طرب (كندوز)", price: 200, img: foodImg },
    { id: 24, category: "الطرب", name: "نصف كيلو طرب (ضاني)", price: 400, img: foodImg },
    { id: 25, category: "الطرب", name: "كيلو طرب (كندوز)", price: 300, img: foodImg },
    { id: 26, category: "الطرب", name: "كيلو طرب (ضاني)", price: 800, img: foodImg },
    { id: 27, category: "الطرب", name: "طاجن طرب", price: 600, img: foodImg },
    { id: 28, category: "مشاوى اللحوم البلدي", name: "ثمن كيلو لحمة بلدي أو كباب (كندوز)", price: 110, img: foodImg },
    { id: 29, category: "مشاوى اللحوم البلدي", name: "ربع كيلو ريش أو كباب (كندوز)", price: 200, img: foodImg },
    { id: 30, category: "مشاوى اللحوم البلدي", name: "ربع كيلو ريش أو كباب (ضاني)", price: 400, img: foodImg },
    { id: 31, category: "مشاوى اللحوم البلدي", name: "نصف كيلو ريش أو كباب (كندوز)", price: 400, img: foodImg },
    { id: 32, category: "مشاوى اللحوم البلدي", name: "نصف كيلو ريش أو كباب (ضاني)", price: 800, img: foodImg },
    { id: 33, category: "الكفتة", name: "ثمن كيلو كفتة بلدي + سلطات (كندوز)", price: 60, img: foodImg },
    { id: 34, category: "الكفتة", name: "ربع كيلو كفتة بلدي (كندوز)", price: 110, img: foodImg },
    { id: 35, category: "الكفتة", name: "ربع كيلو كفتة بلدي (ضاني)", price: 125, img: foodImg },
    { id: 36, category: "الكفتة", name: "ثلث كيلو كفتة بلدي (كندوز)", price: 165, img: foodImg },
    { id: 37, category: "الكفتة", name: "ثلث كيلو كفتة بلدي (ضاني)", price: 175, img: foodImg },
    { id: 38, category: "الكفتة", name: "نصف كيلو كفتة بلدي (كندوز)", price: 200, img: foodImg },
    { id: 39, category: "الكفتة", name: "نصف كيلو كفتة بلدي (ضاني)", price: 225, img: foodImg },
    { id: 40, category: "الكفتة", name: "كيلو كفتة بلدي (كندوز)", price: 400, img: foodImg },
    { id: 41, category: "الكفتة", name: "كيلو كفتة بلدي (ضاني)", price: 450, img: foodImg },
    { id: 42, category: "المشكلات", name: "ربع كيلو لحمة + ثمن كيلو كفتة (كندوز)", price: 250, img: foodImg },
    { id: 43, category: "المشكلات", name: "نصف كيلو لحمة + ربع كيلو كفتة مشكل (كندوز)", price: 330, img: foodImg },
    { id: 44, category: "المشكلات", name: "كيلو مشكل (كندوز)", price: 660, img: foodImg },
    { id: 45, category: "صينية الأصدقاء", name: "صينية الأصدقاء (ربع لحمة + ربع كفتة + نصف فرخة)", price: 500, img: foodImg },
    { id: 46, category: "المكسات", name: "ربع مشوي + ثمن كفتة كندوز (ورك)", price: 140, img: foodImg },
    { id: 47, category: "المكسات", name: "ربع مشوي + ثمن كفتة كندوز (صدر)", price: 150, img: foodImg },
    { id: 48, category: "المكسات", name: "ربع مشوي + نصف كفتة ضاني (ورك)", price: 150, img: foodImg },
    { id: 49, category: "المكسات", name: "ربع مشوي + نصف كفتة ضاني (صدر)", price: 160, img: foodImg },
    { id: 50, category: "المكسات", name: "ربع مشوي + ثمن كفتة ضاني (ورك)", price: 150, img: foodImg },
    { id: 51, category: "المكسات", name: "ربع مشوي + ثمن كفتة ضاني (صدر)", price: 160, img: foodImg },
    { id: 52, category: "المكسات", name: "ربع مشوي + ربع كفتة كندوز (ورك)", price: 160, img: foodImg },
    { id: 53, category: "المكسات", name: "ربع مشوي + ربع كفتة كندوز (صدر)", price: 170, img: foodImg },
    { id: 54, category: "المكسات", name: "ربع مشوي + ربع كفتة ضاني (ورك)", price: 190, img: foodImg },
    { id: 55, category: "المكسات", name: "ربع مشوي + ربع كفتة ضاني (صدر)", price: 200, img: foodImg },
    { id: 56, category: "المكسات", name: "ربع مشوي + ربع كفتة طرب (ورك)", price: 200, img: foodImg },
    { id: 57, category: "المكسات", name: "ربع مشوي + ربع كفتة طرب (صدر)", price: 210, img: foodImg },
    { id: 58, category: "المكسات", name: "نصف مشوي + ربع كفتة كندوز (ورك)", price: 225, img: foodImg },
    { id: 59, category: "المكسات", name: "نصف مشوي + ربع كفتة ضاني (ورك)", price: 235, img: foodImg },
    { id: 60, category: "المكسات", name: "نصف مشوي + ثمن كفتة ضاني (ورك)", price: 135, img: foodImg },
    { id: 61, category: "المكسات", name: "نصف فرخة + ثمن كفتة ضاني (ورك)", price: 150, img: foodImg },
    { id: 62, category: "المكسات", name: "1 قطعة بروست + ثمن كفتة كندوز (ورك)", price: 180, img: foodImg },
    { id: 63, category: "عروض صواني أم هاشم", name: "رغيف لحمة بلدي + ربع كيلو طرب + نصف فرخة", price: 850, img: foodImg },
    { id: 64, category: "عروض صواني أم هاشم", name: "نصف كيلو لحمة بلدي + نصف كيلو طرب + نصف فرخة", price: 1650, img: foodImg },
    { id: 65, category: "عروض صواني أم هاشم", name: "كيلو لحمة بلدي + كيلو كفتة بلدي + فرخة + كيلو وربع محشي", price: 2450, img: foodImg },
    { id: 66, category: "عروض صواني أم هاشم", name: "كيلو وربع لحمة بلدي + فرخة + ورقة لحم + كيلو محشي", price: 3250, img: foodImg },
    { id: 67, category: "الفراخ", name: "ربع صدر (إن وجد)", price: 90, img: foodImg },
    { id: 68, category: "الفراخ", name: "ربع ورك", price: 100, img: foodImg },
    { id: 69, category: "الفراخ", name: "نصف فرخة", price: 175, img: foodImg },
    { id: 70, category: "الفراخ", name: "فرخة مشوية كاملة", price: 350, img: foodImg },
    { id: 71, category: "الفراخ", name: "فرخة كاملة (بدون إضافات)", price: 300, img: foodImg },
    { id: 72, category: "الفراخ", name: "فرخة كاملة + ربع كيلو كفتة", price: 280, img: foodImg },
    { id: 73, category: "وجبات البروست", name: "وجبة 1 قطعة", price: 100, img: foodImg },
    { id: 74, category: "وجبات البروست", name: "وجبة 2 قطعة", price: 130, img: foodImg },
    { id: 75, category: "وجبات البروست", name: "وجبة 3 قطع", price: 190, img: foodImg },
    { id: 76, category: "وجبات البروست", name: "وجبة 4 قطع", price: 255, img: foodImg },
    { id: 77, category: "وجبات البروست", name: "وجبة 6 قطع", price: 390, img: foodImg },
    { id: 78, category: "وجبات البروست", name: "وجبة عائلي 8 قطع", price: 500, img: foodImg },
    { id: 79, category: "وجبات البروست", name: "وجبة عائلي 12 قطعة", price: 750, img: foodImg },
    { id: 80, category: "وجبات البروست", name: "وجبة عائلي 16 قطعة", price: 1000, img: foodImg },
    { id: 81, category: "السلطات والإضافات", name: "كول سلو (صغير)", price: 10, img: foodImg },
    { id: 82, category: "السلطات والإضافات", name: "كول سلو (وسط)", price: 15, img: foodImg },
    { id: 83, category: "السلطات والإضافات", name: "كول سلو (كبير)", price: 20, img: foodImg },
    { id: 84, category: "السلطات والإضافات", name: "سلطة تركي (صغير)", price: 10, img: foodImg },
    { id: 85, category: "السلطات والإضافات", name: "سلطة تركي (وسط)", price: 15, img: foodImg },
    { id: 86, category: "السلطات والإضافات", name: "سلطة تركي (كبير)", price: 20, img: foodImg },
    { id: 87, category: "السلطات والإضافات", name: "ثومية (صغير)", price: 10, img: foodImg },
    { id: 88, category: "السلطات والإضافات", name: "ثومية (وسط)", price: 15, img: foodImg },
    { id: 89, category: "السلطات والإضافات", name: "ثومية (كبير)", price: 20, img: foodImg },
    { id: 90, category: "السلطات والإضافات", name: "بطاطس (صغير)", price: 20, img: foodImg },
    { id: 91, category: "السلطات والإضافات", name: "بطاطس (وسط)", price: 40, img: foodImg },
    { id: 92, category: "السلطات والإضافات", name: "بطاطس (كبير)", price: 60, img: foodImg }
];

let cart = JSON.parse(localStorage.getItem('omHashemCart')) || [];

// تم إيقاف تخزين الـ Service Worker مؤقتاً عشان التحديثات تظهر فوراً
// if ('serviceWorker' in navigator) {
//     window.addEventListener('load', () => { navigator.serviceWorker.register('./sw.js'); });
// }

function skipAd() {
    console.log("Skip Ad Clicked!");
    document.getElementById('ad-screen').classList.add('hidden-screen');
    document.getElementById('splash-screen').classList.remove('hidden-screen');
    setTimeout(() => {
        document.getElementById('splash-screen').classList.add('hidden-screen');
        document.getElementById('main-app').classList.remove('hidden-screen');
        applyLanguage();
        renderCategories();
        renderMenu();
        updateCartBadge();
    }, 2000);
}

function toggleLanguage() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('omHashemLang', currentLang);
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLang;
    applyLanguage();
    renderCategories();
    renderMenu();
    renderCartItems();
}

function applyLanguage() {
    const t = translations[currentLang];
    const langSwitch = document.getElementById('lang-switch-text');
    if(langSwitch) langSwitch.innerText = currentLang === 'ar' ? 'عربي' : 'English';
    
    if(document.getElementById('lbl-delivery')) document.getElementById('lbl-delivery').innerText = t.delivery;
    if(document.getElementById('lbl-pickup')) document.getElementById('lbl-pickup').innerText = t.pickup;
    if(document.getElementById('cust-name')) document.getElementById('cust-name').placeholder = t.namePlace;
    if(document.getElementById('cust-phone')) document.getElementById('cust-phone').placeholder = t.phonePlace;
    if(document.getElementById('cust-address')) document.getElementById('cust-address').placeholder = t.addressPlace;
    if(document.getElementById('confirm-btn-text')) document.getElementById('confirm-btn-text').innerText = t.confirmBtn;
    if(document.getElementById('toast')) document.getElementById('toast').innerText = t.toastMsg;
    
    if(document.getElementById('address-title')) document.getElementById('address-title').innerText = t.addressTitle;
    if(document.getElementById('address-text')) document.getElementById('address-text').innerText = t.addressText;
    if(document.getElementById('map-btn-text')) document.getElementById('map-btn-text').innerText = t.mapBtn;
    if(document.getElementById('search-input')) document.getElementById('search-input').placeholder = t.searchPlace;
}

function toggleRockerTheme() {
    const isDark = document.getElementById('rocker-theme').checked;
    if(isDark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
}

function renderCategories() {
    const t = translations[currentLang];
    const container = document.getElementById('category-filters');
    const categories = ['All', ...new Set(menuData.map(item => item.category))];
    
    container.innerHTML = categories.map(cat => {
        const isSelected = cat === activeCategory;
        const catName = cat === 'All' ? t.all : cat;
        const activeClass = isSelected 
            ? 'bg-primary dark:bg-gold text-white dark:text-black border-transparent scale-105 shadow-md' 
            : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border-gray-200 dark:border-gray-700';
        return `<button onclick="setCategory('${cat}')" class="whitespace-nowrap px-6 py-2 rounded-full font-bold transition-all border ${activeClass}">${catName}</button>`;
    }).join('');
}

function setCategory(cat) {
    activeCategory = cat;
    renderCategories();
    renderMenu();
}

function handleSearch(val) {
    searchQuery = val.toLowerCase();
    renderMenu();
}

function renderMenu() {
    const t = translations[currentLang];
    const container = document.getElementById('menu-container');
    
    let filteredData = menuData.filter(item => {
        const matchCat = activeCategory === 'All' || item.category === activeCategory;
        const matchSearch = item.name.toLowerCase().includes(searchQuery);
        return matchCat && matchSearch;
    });

    if (filteredData.length === 0) {
        container.innerHTML = `<div class="w-full text-center py-10 text-gray-500 font-bold text-xl">لا توجد نتائج / No results found</div>`;
        return;
    }

    const categories = {};
    filteredData.forEach(item => {
        if (!categories[item.category]) categories[item.category] = [];
        categories[item.category].push(item);
    });

    let html = '';
    for (const category in categories) {
        html += `
        <div class="mb-10 w-full animate-fade-in">
            <h2 class="text-2xl md:text-3xl font-black text-primary dark:text-gold border-b-2 border-primary dark:border-gold pb-2 mb-6 inline-block">${category}</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        `;
        
        html += categories[category].map(item => `
            <div class="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700 flex flex-col relative z-0 hover:-translate-y-1 transition-transform duration-300">
                <img src="${item.img}" class="w-full h-48 object-cover" loading="lazy">
                <div class="p-4 flex-grow flex flex-col justify-between">
                    <div>
                        <h3 class="text-lg font-bold mt-2">${item.name}</h3>
                    </div>
                    <div class="flex justify-between items-center mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                        <span class="text-xl font-black text-gray-900 dark:text-white">${item.price} ${t.currency}</span>
                        <button onclick="addToCart(${item.id})" class="bg-primary hover:bg-red-800 text-white px-4 py-2 rounded-lg font-bold transition shadow-md">${t.addCart}</button>
                    </div>
                </div>
            </div>
        `).join('');
        
        html += `
            </div>
        </div>
        `;
    }
    
    container.innerHTML = html;
}

function addToCart(id) {
    const item = menuData.find(i => i.id === id);
    const existing = cart.find(i => i.id === id);
    if (existing) existing.quantity++;
    else cart.push({ ...item, quantity: 1 });
    saveCart(); updateCartBadge(); showToast();
}

function saveCart() { localStorage.setItem('omHashemCart', JSON.stringify(cart)); }

function updateCartBadge() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-badge').innerText = count;
}

function showToast() {
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
}

function openCart() {
    renderCartItems();
    document.getElementById('cart-modal').classList.remove('hidden-screen');
    document.getElementById('toast').classList.remove('show');
}

function closeCart() { document.getElementById('cart-modal').classList.add('hidden-screen'); }

function renderCartItems() {
    const t = translations[currentLang];
    const container = document.getElementById('cart-items');
    let total = 0;
    
    if (cart.length === 0) {
        container.innerHTML = `<p class="text-center text-gray-500 py-4 font-bold">${t.emptyCart}</p>`;
        document.getElementById('cart-total').innerText = `0 ${t.currency}`;
        return;
    }

    container.innerHTML = cart.map(item => {
        total += item.price * item.quantity;
        return `
        <div class="flex justify-between items-center bg-gray-50 dark:bg-gray-800 p-3 rounded border border-gray-200 dark:border-gray-700">
            <div class="flex-grow">
                <h4 class="font-bold text-sm sm:text-base">${item.name}</h4>
                <span class="text-sm text-gold">${item.price} ${t.currency}</span>
            </div>
            <div class="flex items-center gap-2 sm:gap-3 bg-white dark:bg-gray-900 rounded p-1">
                <button onclick="updateQty(${item.id}, -1)" class="w-8 h-8 font-bold text-red-500 bg-gray-100 dark:bg-gray-800 rounded">-</button>
                <span class="font-bold w-4 text-center">${item.quantity}</span>
                <button onclick="updateQty(${item.id}, 1)" class="w-8 h-8 font-bold text-green-500 bg-gray-100 dark:bg-gray-800 rounded">+</button>
            </div>
        </div>`;
    }).join('');
    
    document.getElementById('cart-total').innerText = `${total} ${t.currency}`;
}

function updateQty(id, change) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) cart = cart.filter(i => i.id !== id);
        saveCart(); updateCartBadge(); renderCartItems();
    }
}

function toggleOrderType() {
    const isDelivery = document.querySelector('input[name="orderType"]:checked').value === 'delivery';
    document.getElementById('cust-address').style.display = isDelivery ? 'block' : 'none';
}

function sendOrderToWhatsApp() {
    if (cart.length === 0) return alert('برجاء إضافة منتجات للسلة أولاً');
    
    const name = document.getElementById('cust-name').value.trim();
    const phone = document.getElementById('cust-phone').value.trim();
    const type = document.querySelector('input[name="orderType"]:checked').value;
    const address = document.getElementById('cust-address').value.trim();

    if (!name || !phone || (type === 'delivery' && !address)) return alert('برجاء إكمال البيانات');
    if (!WHATSAPP_NUMBER) return alert('لم يتم إضافة رقم واتساب المطعم بعد');

    const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const lines = cart.map(i => `- ${i.name} × ${i.quantity} = ${i.price * i.quantity} ج.م`);
    const msg = [
        'طلب جديد من مطعم أم هاشم',
        `الاسم: ${name}`,
        `الهاتف: ${phone}`,
        type === 'delivery' ? `دليفري - العنوان: ${address}` : 'استلام من المطعم',
        '', ...lines, '',
        `الإجمالي: ${total} ج.م`
    ].join('\n');

    document.getElementById('sand-loader-overlay').classList.remove('hidden-screen');
    window.location.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

function hideSandLoader() {
    document.getElementById('sand-loader-overlay').classList.add('hidden-screen');
}

function toggleSettings() {
    document.getElementById('settings-modal').classList.toggle('hidden-screen');
}

let installPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    installPrompt = e;
    document.getElementById('dl-ring-container').style.display = 'flex';
});

async function installPWA() {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    document.getElementById('dl-ring-container').style.display = 'none';
                            }
