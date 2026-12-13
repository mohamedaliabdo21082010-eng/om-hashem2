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
  
