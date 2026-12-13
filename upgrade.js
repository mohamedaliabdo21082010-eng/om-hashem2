// إضافات فوق الكود القديم: Checkout + Animations
const WHATSAPP_NUMBER = "201060808085";
const DELIVERY_FEE = 20;
let orderMode = 'delivery';
const $ = id => document.getElementById(id);
const show = (id, on) => $(id).classList.toggle('hidden', !on);
const subtotal = () => cart.reduce((s, i) => s + i.price * i.quantity, 0);
const fee = () => orderMode === 'delivery' ? DELIVERY_FEE : 0;

document.body.insertAdjacentHTML('beforeend', `<div id="checkout-modal" class="sheet fixed inset-0 bg-black/80 z-50 flex items-end sm:items-center justify-center">
  <div class="panel bg-white dark:bg-neutral-900 w-full max-w-lg max-h-full overflow-y-auto rounded-t-2xl sm:rounded-2xl p-4 space-y-3">
    <div class="flex justify-between"><h2 id="chk-title" class="text-xl font-black"></h2><button onclick="closeCheckout()" aria-label="إغلاق">✕</button></div>
    <div class="flex gap-2"><div class="h-1.5 flex-1 rounded bg-primary"></div><div id="bar-2" class="h-1.5 flex-1 rounded bg-gray-300"></div></div>

    <div id="step-1" class="step space-y-3">
      <div class="flex gap-2">
        <button id="tab-delivery" onclick="toggleOrderMode('delivery')" class="flex-1 py-3 rounded-lg font-bold border border-primary bg-primary text-white">🛵 دليفري</button>
        <button id="tab-pickup" onclick="toggleOrderMode('pickup')" class="flex-1 py-3 rounded-lg font-bold border border-primary">🏃 استلام من المطعم</button>
      </div>
      <div><input id="chk-name" placeholder="الاسم بالكامل *" autocomplete="name" class="form-input"><p id="err-chk-name" class="text-red-500 text-sm font-bold"></p></div><div><input type="tel" id="chk-phone" placeholder="رقم الموبايل *" autocomplete="tel" class="form-input"><p id="err-chk-phone" class="text-red-500 text-sm font-bold"></p></div>
      <div id="fields-delivery" class="step space-y-3">
        <select id="chk-area" class="form-input"><option>مدينة بدر</option><option>الشروق</option><option>هليوبوليس الجديدة</option></select>
        <div><textarea id="chk-address" placeholder="العنوان بالتفصيل (عمارة، دور، شقة) *" class="form-input"></textarea><p id="err-chk-address" class="text-red-500 text-sm font-bold"></p></div>
      </div>
      <p id="fields-pickup" class="step hidden text-sm font-bold">📍 الاستلام من: مدينة بدر، بجوار الخزان</p>
      <div class="flex gap-4 font-bold">
        <label><input type="radio" name="when" value="asap" checked onchange="toggleTimeMode('asap')"> في أسرع وقت</label>
        <label><input type="radio" name="when" value="scheduled" onchange="toggleTimeMode('scheduled')"> وقت محدد النهارده</label>
      </div>
      <div><input type="time" id="chk-time-input" class="form-input hidden"><p id="err-chk-time-input" class="text-red-500 text-sm font-bold"></p></div>
      <button onclick="goStep(2)" class="w-full bg-primary text-white py-4 rounded-xl font-bold">مراجعة الطلب ←</button>
    </div>

    <div id="step-2" class="step space-y-3 hidden">
      <div id="chk-items" class="space-y-2"></div>
      <textarea id="chk-notes" placeholder="ملاحظات على الطلب (اختياري)" maxlength="300" class="form-input"></textarea>
      <div class="bg-gray-100 dark:bg-gray-800 p-3 rounded-xl space-y-1">
        <div class="flex justify-between"><span>المجموع الفرعي</span><span id="chk-subtotal"></span></div>
        <div class="flex justify-between"><span>التوصيل</span><span id="chk-fee"></span></div>
        <div class="flex justify-between font-black text-lg"><span>الإجمالي</span><span id="chk-total"></span></div>
      </div>
      <p id="send-error" role="alert" class="text-red-500 font-bold text-center"></p>
      <button id="btn-send" onclick="validateAndSend()" class="w-full bg-green-600 text-white py-4 rounded-xl font-bold text-lg">تأكيد وإرسال عبر واتساب 💬</button>
      <button onclick="goStep(1)" class="w-full py-2 font-bold">→ تعديل البيانات</button>
    </div>

    <div id="step-3" class="step hidden text-center space-y-4 py-6">
      <div class="text-6xl bump">✅</div>
      <p class="font-bold">طلبك جاهز في واتساب، اضغط «إرسال» هناك عشان يوصلنا.</p>
      <a id="wa-link" target="_blank" rel="noopener" class="block bg-green-600 text-white py-3 rounded-xl font-bold">فتح واتساب تاني</a>
      <button onclick="finishOrder()" class="w-full py-3 font-bold border rounded-xl">بعت الطلب، فضّي السلة</button>
    </div>
  </div>
</div>

`);
$('search-input').parentElement.insertAdjacentHTML('beforebegin', `<section class="reveal relative rounded-2xl overflow-hidden mb-5 h-48"><img src="./food.jpg.png" class="w-full h-full object-cover" alt="أم هاشم"><div class="absolute inset-0 bg-black/50 flex flex-col justify-end p-4 text-white"><h2 class="text-3xl font-black">الخبرة تكفي</h2><p class="font-bold text-gold">مشويات وبروست • مدينة بدر</p></div></section>`);

// نموذج السلة القديم بيتخفي، وبداله زرار يفتح شاشة إتمام الطلب الجديدة
const oldForm = $('cust-name').parentElement;
oldForm.classList.add('hidden');
oldForm.insertAdjacentHTML('afterend', '<button onclick="openCheckout()" class="w-full bg-primary text-white py-4 rounded-lg font-bold text-xl">إتمام الطلب 🚀</button>');

function openCheckout() {
    if (!cart.length) return alert('برجاء إضافة منتجات للسلة أولاً');
    $('cart-modal').classList.add('hidden-screen');
    goStep(1, true);
    $('checkout-modal').classList.add('open');
    document.body.classList.add('no-scroll');
}
function closeCheckout() {
    $('checkout-modal').classList.remove('open');
    document.body.classList.remove('no-scroll');
}
function toggleOrderMode(mode) {
    orderMode = mode;
    ['delivery', 'pickup'].forEach(m => {
        $('tab-' + m).classList.toggle('bg-primary', m === mode);
        $('tab-' + m).classList.toggle('text-white', m === mode);
        show('fields-' + m, m === mode);
    });
    updateCheckoutTotal();
}
function toggleTimeMode(mode) { show('chk-time-input', mode === 'scheduled'); setError('chk-time-input', ''); }
function updateCheckoutTotal() {
    $('chk-subtotal').innerText = `${subtotal()} ج.م`;
    $('chk-fee').innerText = `${fee()} ج.م`;
    $('chk-total').innerText = `${subtotal() + fee()} ج.م`;
}

const val = id => $(id).value.trim();
const phoneValue = () => val('chk-phone').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[\s-]/g, '').replace(/^\+?20/, '0');
const isScheduled = () => document.querySelector('input[name="when"]:checked').value === 'scheduled';

function setError(id, msg) {
    $('err-' + id).innerText = msg;
    $(id).classList.toggle('bad', !!msg);
}
function validate() {
    const now = new Date().toTimeString().slice(0, 5);
    const checks = {
        'chk-name': val('chk-name').length < 3 ? 'اكتب الاسم (3 حروف على الأقل)' : '',
        'chk-phone': /^01[0125]\d{8}$/.test(phoneValue()) ? '' : 'اكتب رقم موبايل مصري صحيح (11 رقم)',
        'chk-address': orderMode === 'delivery' && val('chk-address').length < 10 ? 'اكتب العنوان بالتفصيل' : '',
        'chk-time-input': isScheduled() && !(val('chk-time-input') > now) ? 'اختار وقت بعد دلوقتي' : ''
    };
    Object.entries(checks).forEach(([id, msg]) => setError(id, msg));
    const first = Object.keys(checks).find(id => checks[id]);
    if (first) $(first).focus();
    return !first;
}

function goStep(n, force) {
    if (n === 2 && !force && (!cart.length || !validate())) return;
    [1, 2, 3].forEach(s => show('step-' + s, s === n));
    $('chk-title').innerText = ['بيانات الطلب', 'مراجعة الطلب', 'تم تجهيز الطلب'][n - 1];
    $('bar-2').classList.toggle('bg-primary', n > 1);
    $('send-error').innerText = '';
    $('chk-items').innerHTML = cart.map(i => `<div class="flex justify-between gap-2 text-sm font-bold"><span>${i.quantity} × ${i.name}<br><small>${i.price} ج.م للواحد</small></span><span>${i.price * i.quantity} ج.م</span></div>`).join('');
    updateCheckoutTotal();
}

function buildMessage() {
    const lines = ['*طلب جديد - أم هاشم*', `العميل: ${val('chk-name')}`, `الموبايل: ${phoneValue()}`,
        `نوع الطلب: ${orderMode === 'delivery' ? 'دليفري' : 'استلام من المطعم'}`,
        `الوقت: ${isScheduled() ? val('chk-time-input') : 'في أسرع وقت'}`];
    if (orderMode === 'delivery') lines.push(`المنطقة: ${val('chk-area')}`, `العنوان: ${val('chk-address')}`);
    lines.push('', ...cart.map(i => `▪️ ${i.quantity}x ${i.name} = ${i.price * i.quantity} ج.م`), '', `المجموع: ${subtotal()} ج.م`);
    if (orderMode === 'delivery') lines.push(`التوصيل: ${fee()} ج.م`);
    lines.push(`*الإجمالي: ${subtotal() + fee()} ج.م*`);
    if (val('chk-notes')) lines.push('', `ملاحظات: ${val('chk-notes')}`);
    return lines.join('\n');
}

function validateAndSend() {
    if (!cart.length) return closeCheckout();
    if (!validate()) return goStep(1, true);
    if (!navigator.onLine) return $('send-error').innerText = 'مفيش إنترنت، اتأكد من النت وحاول تاني';
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage())}`;
    const btn = $('btn-send');
    btn.disabled = true;
    $('sand-loader-overlay').classList.remove('hidden-screen');
    btn.innerText = 'جاري فتح واتساب...';
    $('wa-link').href = url;
    const win = window.open(url, '_blank');
    setTimeout(() => {
        btn.disabled = false;
        $('sand-loader-overlay').classList.add('hidden-screen');
        btn.innerText = 'تأكيد وإرسال عبر واتساب 💬';
        if (win) goStep(3);
        else window.location.href = url; // المتصفح منع النافذة
    }, 450);
}
function finishOrder() { cart = []; saveCart(); updateCartBadge(); closeCheckout(); }


const observer = new IntersectionObserver(entries => entries.filter(e => e.isIntersecting).forEach((e, n) => {
    e.target.style.transitionDelay = Math.min(n, 5) * 50 + 'ms';
    e.target.classList.add('in');
    observer.unobserve(e.target);
    setTimeout(() => e.target.style.transitionDelay = '', 700);
}));

const oldRenderMenu = renderMenu;
renderMenu = function () {
    oldRenderMenu();
    document.querySelectorAll('#menu-container .grid > div').forEach(c => { c.classList.add('card'); observer.observe(c); });
};

const oldSetCategory = setCategory;
let skeletonTimer;
setCategory = function (cat) {
    $('menu-container').innerHTML = '<div class="grid grid-cols-1 md:grid-cols-2 gap-6">' + '<div class="h-72 rounded-xl bg-gray-200 dark:bg-gray-800 animate-pulse"></div>'.repeat(4) + '</div>';
    clearTimeout(skeletonTimer);
    skeletonTimer = setTimeout(() => oldSetCategory(cat), 250);
};

const oldAddToCart = addToCart;
addToCart = function (id) {
    oldAddToCart(id);
    const badge = $('cart-badge');
    badge.classList.remove('bump'); void badge.offsetWidth; badge.classList.add('bump');
};

// خروج ناعم للنوافذ القديمة
function fadeOut(id) {
    $(id).classList.add('closing');
    setTimeout(() => { $(id).classList.add('hidden-screen'); $(id).classList.remove('closing'); }, 250);
}
closeCart = () => fadeOut('cart-modal');
const oldToggleSettings = toggleSettings;
toggleSettings = () => $('settings-modal').classList.contains('hidden-screen') ? oldToggleSettings() : fadeOut('settings-modal');
                
