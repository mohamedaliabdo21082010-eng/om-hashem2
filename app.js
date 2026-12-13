const foodImg = "./food.jpg.png";
const WHATSAPP_NUMBER = "201060808085";
const DELIVERY_FEE = 20;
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
let activeCategory = 'All';
let searchQuery = '';
let orderMode = 'delivery';
let cart = [];
try { cart = JSON.parse(localStorage.getItem('omHashemCart')) || []; } catch (e) {}

const $ = id => document.getElementById(id);
const subtotal = () => cart.reduce((s, i) => s + i.price * i.quantity, 0);
const fee = () => orderMode === 'delivery' ? DELIVERY_FEE : 0;

function renderCategories() {
    const cats = ['All', ...new Set(menuData.map(i => i.category))];
    $('category-filters').innerHTML = cats.map(c => `<button onclick="setCategory('${c}')" class="whitespace-nowrap px-6 py-2 rounded-full font-bold ${c === activeCategory ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-gray-800'}">${c === 'All' ? 'الكل' : c}</button>`).join('');
}
function setCategory(c) { activeCategory = c; renderCategories(); renderMenu(); }
function handleSearch(v) { searchQuery = v.trim().toLowerCase(); renderMenu(); }

function renderMenu() {
    const items = menuData.filter(i => (activeCategory === 'All' || i.category === activeCategory) && i.name.toLowerCase().includes(searchQuery));
    const groups = {};
    items.forEach(i => (groups[i.category] = groups[i.category] || []).push(i));
    $('menu-container').innerHTML = Object.keys(groups).map(cat => `
        <div class="mb-10"><h2 class="text-2xl font-black text-primary dark:text-gold border-b-2 border-primary pb-2 mb-6 inline-block">${cat}</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">${groups[cat].map(i => `
            <div class="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg flex flex-col">
                <img src="${i.img}" class="w-full h-48 object-cover" loading="lazy">
                <div class="p-4 flex-grow flex flex-col justify-between">
                    <h3 class="text-lg font-bold">${i.name}</h3>
                    <div class="flex justify-between items-center mt-4">
                        <span class="text-xl font-black">${i.price} ج.م</span>
                        <button onclick="addToCart(${i.id})" class="bg-primary text-white px-4 py-2 rounded-lg font-bold active:scale-95">أضف للسلة</button>
                    </div>
                </div>
            </div>`).join('')}
        </div></div>`).join('') || '<p class="text-center py-10 font-bold">لا توجد نتائج</p>';
}

function saveCart() {
    try { localStorage.setItem('omHashemCart', JSON.stringify(cart)); } catch (e) {}
    $('cart-badge').innerText = cart.reduce((s, i) => s + i.quantity, 0);
}
function addToCart(id) {
    const found = cart.find(i => i.id === id);
    if (found) found.quantity++;
    else cart.push({ ...menuData.find(i => i.id === id), quantity: 1 });
    saveCart();
    $('toast').classList.add('show');
    setTimeout(() => $('toast').classList.remove('show'), 1500);
}
function updateQty(id, change) {
    const item = cart.find(i => i.id === id);
    item.quantity += change;
    cart = cart.filter(i => i.quantity > 0);
    saveCart(); renderCartItems();
}
function renderCartItems() {
    $('cart-items').innerHTML = cart.map(i => `
        <div class="flex justify-between items-center bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
            <div><h4 class="font-bold text-sm">${i.name}</h4><span class="text-gold font-bold text-sm">${i.price} ج.م</span></div>
            <div class="flex items-center gap-3">
                <button onclick="updateQty(${i.id}, -1)" class="w-8 h-8 font-bold text-red-500 bg-white dark:bg-gray-900 rounded">-</button>
                <span class="font-bold">${i.quantity}</span>
                <button onclick="updateQty(${i.id}, 1)" class="w-8 h-8 font-bold text-green-500 bg-white dark:bg-gray-900 rounded">+</button>
            </div>
        </div>`).join('') || '<p class="text-center py-10 font-bold">السلة فارغة</p>';
    $('cart-total').innerText = `${subtotal()} ج.م`;
    $('btn-checkout').disabled = !cart.length;
    $('btn-checkout').classList.toggle('opacity-50', !cart.length);
}
function openCart() { renderCartItems(); $('cart-overlay').classList.remove('hidden'); }
function closeCart() { $('cart-overlay').classList.add('hidden'); }
function openCheckout() { if (!cart.length) return; closeCart(); updateCheckoutTotal(); $('checkout-modal').classList.remove('hidden'); }
function closeCheckout() { $('checkout-modal').classList.add('hidden'); }
function toggleRockerTheme() { document.documentElement.classList.toggle('dark'); }

function toggleOrderMode(mode) {
    orderMode = mode;
    ['delivery', 'pickup'].forEach(m => {
        $('tab-' + m).classList.toggle('bg-primary', m === mode);
        $('tab-' + m).classList.toggle('text-white', m === mode);
        $('fields-' + m).classList.toggle('hidden', m !== mode);
    });
    updateCheckoutTotal();
}
function toggleTimeMode(mode) { $('chk-time-input').classList.toggle('hidden', mode !== 'scheduled'); }
function updateCheckoutTotal() {
    $('chk-subtotal').innerText = `${subtotal()} ج.م`;
    $('chk-fee').innerText = `${fee()} ج.م`;
    $('chk-total').innerText = `${subtotal() + fee()} ج.م`;
}

function validateAndSend() {
    const val = id => $(id).value.trim();
    const name = val('chk-name'), phone = val('chk-phone'), notes = val('chk-notes');
    if (!name || phone.length < 10) return alert('برجاء إدخال الاسم ورقم هاتف صحيح');
    const lines = ['*طلب جديد من تطبيق أم هاشم*', `العميل: ${name}`, `الهاتف: ${phone}`];
    if (orderMode === 'delivery') {
        if (!val('chk-address')) return alert('برجاء إدخال العنوان بالتفصيل');
        lines.push('نوع الطلب: دليفري', `المنطقة: ${val('chk-area')}`, `العنوان: ${val('chk-address')}`);
    } else {
        const scheduled = document.querySelector('input[name="pickupTime"]:checked').value === 'scheduled';
        if (scheduled && !val('chk-time-input')) return alert('برجاء تحديد وقت الاستلام');
        lines.push('نوع الطلب: استلام من المطعم', `الوقت: ${scheduled ? val('chk-time-input') : 'في أسرع وقت'}`);
    }
    if (notes) lines.push(`ملاحظات: ${notes}`);
    lines.push('', ...cart.map(i => `▪️ ${i.quantity}x ${i.name} (${i.price * i.quantity} ج.م)`), '');
    if (orderMode === 'delivery') lines.push(`رسوم التوصيل: ${fee()} ج.م`);
    lines.push(`*الإجمالي: ${subtotal() + fee()} ج.م*`);
    window.location.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

renderCategories();
renderMenu();
saveCart();
        
