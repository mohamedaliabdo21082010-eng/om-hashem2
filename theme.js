// الهوية الجديدة: بتستخدم نفس المنيو والسلة من غير تغيير
window.tailwind && (tailwind.config = { darkMode: 'class', theme: { extend: { colors: { primary: '#a84a2a', gold: '#b08d3e', darkBg: '#1e2116' } } } });
document.documentElement.classList.remove('dark');
$('rocker-theme').checked = false;

const hero = document.querySelector('#main-app main section');
hero.className = 'hero reveal';
hero.innerHTML = '<div><h2>الخبرة<br>تكفي</h2><p>مشويات وبروست<br>مدينة بدر</p></div><img src="./food.jpg.png" alt="صينية مشويات وبروست">';

const addBtn = (i, t) => `<button class="add" onclick="addToCart(${i.id})">+ ${t.addCart}</button>`;
const price = (i, t) => `<span class="price">${i.price} ${t.currency}</span>`;
const row = (i, t) => `<article class="dish row"><h3>${i.name}</h3>${price(i, t)}${addBtn(i, t)}</article>`;
const crops = ['50% 70%', '10% 40%', '85% 60%', '50% 20%'];

renderMenu = function () {
    const t = translations[currentLang];
    const groups = {};
    menuData.filter(i => (activeCategory === 'All' || i.category === activeCategory) && i.name.toLowerCase().includes(searchQuery))
        .forEach(i => (groups[i.category] = groups[i.category] || []).push(i));
    $('menu-container').innerHTML = Object.entries(groups).map(([cat, items], n) => {
        let body;
        if (/صواني|صينية/.test(cat)) {
            body = `<div class="trays">${items.map((i, k) => `<article class="dish tray"><img loading="lazy" src="${i.img}" alt="" style="object-position:${crops[k % 4]}"><h3>${i.name}</h3>${price(i, t)}${addBtn(i, t)}</article>`).join('')}</div>`;
        } else if (/السلطات/.test(cat)) {
            body = `<div class="sides">${items.map(i => `<article class="dish side"><h3>${i.name}</h3>${price(i, t)}${addBtn(i, t)}</article>`).join('')}</div>`;
        } else if (/البروست/.test(cat)) {
            body = `<div class="pieces">${items.map(i => `<article class="dish piece"><b>${(i.name.match(/\d+/) || [''])[0]}</b><h3>${i.name}</h3>${price(i, t)}${addBtn(i, t)}</article>`).join('')}</div>`;
        } else if (/طواجن|الكفتة|المكسات/.test(cat)) {
            body = `<div class="board"><div class="list">${items.map(i => row(i, t)).join('')}</div></div>`;
        } else if (/الساندوتشات|الفراخ/.test(cat) && items.length > 1) {
            body = `<div class="duo">${items.slice(0, 2).map((i, k) => `<article class="dish arch"><img loading="lazy" src="${i.img}" alt="" style="object-position:${crops[(n + k) % 4]}"><h3>${i.name}</h3>${price(i, t)}${addBtn(i, t)}</article>`).join('')}</div><div class="list">${items.slice(2).map(i => row(i, t)).join('')}</div>`;
        } else {
            const [first, ...rest] = items;
            body = `<article class="dish lead"><img loading="lazy" src="${first.img}" alt="" style="object-position:${crops[n % 4]}"><div><h3>${first.name}</h3>${price(first, t)}${addBtn(first, t)}</div></article><div class="list">${rest.map(i => row(i, t)).join('')}</div>`;
        }
        return `<section class="sec card"><h2>${cat}</h2>${body}</section>`;
    }).join('') || '<p class="text-center py-10 font-bold">لا توجد نتائج / No results found</p>';
    document.querySelectorAll('.sec').forEach(s => { observer.observe(s); });
};

document.body.insertAdjacentHTML('beforeend', '<div id="mtoast" role="status"><button class="go"></button><button class="x" aria-label="إغلاق">✕</button></div>');
let toastTimer;
const hideToast = () => { clearTimeout(toastTimer); $('mtoast').classList.remove('on'); };
$('mtoast').querySelector('.go').onclick = () => { hideToast(); openCart(); };
$('mtoast').querySelector('.x').onclick = hideToast;
showToast = () => {};
const cartAdd = addToCart;
addToCart = function (id) {
    cartAdd(id);
    const i = menuData.find(m => m.id === id), t = translations[currentLang];
    $('mtoast').querySelector('.go').innerHTML = `<span class="text-2xl">✅</span><span><b>${currentLang === 'ar' ? 'تمت الإضافة للسلة' : t.toastMsg}</b><br>${i.name} • ${i.price} ${t.currency}<br><small style="color:#e6cf8f">${currentLang === 'ar' ? 'اضغط لعرض السلة ←' : 'Tap to view cart →'}</small></span>`;
    $('mtoast').classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, 3000);
};
const cartOpen = openCart;
openCart = function () { hideToast(); cartOpen(); };

// ===== Final polish =====
const icon = d => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const [gearBtn, cartBtn] = document.querySelectorAll('#main-app header button');
gearBtn.innerHTML = icon('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>');
gearBtn.setAttribute('aria-label', 'الإعدادات');
cartBtn.setAttribute('aria-label', 'السلة');
cartBtn.childNodes.forEach(n => { if (n.nodeType === 3) n.textContent = ''; });
cartBtn.insertAdjacentHTML('afterbegin', icon('<path d="M5 8h14l-1.2 12H6.2L5 8Z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>'));

const header = document.querySelector('#main-app header');
new ResizeObserver(() => header.offsetHeight && document.documentElement.style.setProperty('--head', header.offsetHeight + 'px')).observe(header);

// القسم المختار يفضل ظاهر في نص الشريط
const oldCategories = renderCategories;
renderCategories = function () {
    const bar = $('category-filters'), x = bar.scrollLeft;
    oldCategories();
    bar.scrollLeft = x;
    const on = bar.querySelector('.bg-primary');
    if (!on || !bar.offsetWidth) return;
    const a = on.getBoundingClientRect(), b = bar.getBoundingClientRect();
    bar.scrollBy({ left: a.left + a.width / 2 - b.left - b.width / 2, behavior: 'smooth' });
};
const pickCategory = setCategory;
setCategory = function (cat) {
    pickCategory(cat);
    const menu = $('menu-container');
    if (menu.getBoundingClientRect().top < header.offsetHeight + 60) menu.scrollIntoView();
};

// ===== ظهور الأصناف مع السكرول =====
const dishObserver = new IntersectionObserver(entries => entries.filter(e => e.isIntersecting).forEach((e, n) => {
    const el = e.target;
    dishObserver.unobserve(el);
    setTimeout(() => {
        el.classList.add('seen');
        setTimeout(() => el.classList.remove('soft', 'seen'), 700); // يرجع طبيعي
    }, Math.min(n, 6) * 110);
}), { rootMargin: '0px 0px -40px 0px' });

const plainRender = renderMenu;
renderMenu = function () {
    plainRender();
    document.querySelectorAll('#menu-container .dish').forEach(d => { d.classList.add('soft'); dishObserver.observe(d); });
};

// ===== العمل من غير نت =====
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js');
    
