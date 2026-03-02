// ====================== مطعم جنّش - النسخة المصلحة النهائية ======================
const WA_NUMBER = "201004978498";

let cart = [];
let activeCategory = 0;

// ====================== المنيو - ضع منيوك هنا ======================
const categoriesData = [
  // 1. كايزر تشيكن
  { id: "kaiser-chicken", title: "🍔 كايزر تشيكن", icon: "fa-burger", items: [
    { name: "تشيكن برجر كلاسيك", price: 70, desc: "قطع برجر فراخ - كابوتشا - طماطم - خيار - صوصات - بطاطس" },
    { name: "مينى زنجر", price: 70, desc: "قطع زنجر - بيض - طماطم - خيار - صوصات - كابوتشا - بطاطس" },
    { name: "سبيشيال تشيكن", price: 100, desc: "صدور فراخ مقرمشة - موتزريلا استيكس - جبن شيدر - طماطم - خيار - صوصات - بطاطس" },
    { name: "كينج رانش", price: 80, desc: "صدور فراخ مقرمشة - صوص رانش - طماطم - خيار - صوصات - كابوتشا - بطاطس" },
    { name: "ار بي جي", price: 120, desc: "صدور الفراخ المشوية - قطعة برجر - كابوتشا - طماطم - خيار - صوصات - بطاطس" },
    { name: "تركي تشيكن", price: 80, desc: "صدور الفراخ المقرمشة - تركي مدخن - كابوتشا - طماطم - خيار - صوصات - بطاطس" },
    { name: "تاور تشيكن", price: 80, desc: "صدور الفراخ المقرمشة - حلقات البصل المقرمشة - كابوتشا - طماطم - خيار - صوصات - بطاطس" },
  ]},

  { id: "beef", title: "🥩كايزر بيف", icon: "fa-drumstick-bite", items: [
    { name: "كلاسيك برجر", price: 70, desc: "قطع برجر كابوتشا - طماطم - خيار - صوصات - بطاطس" },
    { name: "برجر بيض", price: 80, desc: "قطع برجر - بيض - طماطم - خيار - صوصات - كابوتشا - بطاطس" },
    { name: "تشيز برجر", price: 90, desc: "قطع برجر - جبن شيدر - طماطم - خيار - صوصات - كابوتشا - بطاطس" },
    { name: "سبيشيال بيف", price: 100, desc: "قطع برجر - موتزريلا - طماطم - خيار - صوصات - كابوتشا - بطاطس" },
    { name: "بيف مدخن", price: 80, desc: "قطع برجر - بيف مدخن - طماطم - خيار - صوصات - كابوتشا - بطاطس" },
    { name: "بلانت برجر", price: 100, desc: "قطع برجر - قطع سجق - طماطم - خيار - صوصات - كابوتشا - بطاطس" },
    { name: "ديناميت", price: 120, desc: "قطع برجر - بيض - سوسيس - موتزريلا - طماطم - خيار - كابوتشا - صوصات - بطاطس" },
  ]},

  // 3. كريب فراخ (اسعار مزدوجة)
  { id: "crepe-chicken", title: "🐔 كريب فراخ", icon: "fa-layer-group", items: [
    { name: "كريب برجر فراخ", options: [{label: "M", price: 60}, {label: "L", price: 80}] },
    { name: "كريب بانيه", options: [{label: "M", price: 60}, {label:"L", price: 80}] },
    { name: "كريب استربس", options: [{label: "M", price: 70}, {label: "L", price: 90}] },
    { name: "كريب زنجر", options: [{label: "M", price: 70}, {label: "L", price: 90}] },
    { name: "كريب شاورما", options: [{label: "M", price: 70}, {label: "L", price: 90}] },
    { name: "كريب كرسبي", options: [{label: "M", price: 70}, {label: "L", price: 90}] },
    { name: "كريب فاهيتا", options: [{label: "M", price: 80}, {label: "L", price: 100}] },
    { name: "كريب شيش طاووق", options: [{label: "M", price: 70}, {label: "L", price: 90}] },
    { name: "كريب استيك فراخ", options: [{label: "M", price: 90}, {label: "L", price: 120}] },
    { name: "كريب مسحب دجاج", options: [{label: "M", price: 70}, {label: "L", price: 90}] },
  ]},

  // 4. كريب لحوم (اسعار مزدوجة)
  { id: "crepe-meat", title: "🍖 كريب لحوم", icon: "fa-bacon", items: [
    { name: "كريب برجر لحمة", options: [{label: "M", price: 60}, {label: "L", price: 80}] },
    { name: "كريب برجر دبل", price: 90 },
    { name: "كريب كفتة سيخ", options: [{label: "M", price: 70}, {label: "L", price: 90}] },
    { name: "كريب سجق", options: [{label: "M", price: 60}, {label: "L", price: 80}] },
    { name: "كريب سوسيس", options: [{label: "M", price: 60}, {label: "L", price: 80}] },
    { name: "كريب كبدة", options: [{label: "M", price: 60}, {label: "L", price: 80}] },
  ]},

  // 5. كريب ميكسات
  { id: "crepe-mix", title: "🌯 كريب ميكسات", icon: "fa-utensils", items: [
    { name: "كريب ميكس فراخ", price: 100, desc: "بانيه - استربس - شاورما - روستو رومي - بيف مدخن - مكس صوصات" },
    { name: "كريب ميكس لحوم", price: 100, desc: "برجر - سجق - كفتة - بقري مدخن - مكس صوصات" },
    { name: "كريب برجر كرانشي", price: 100, desc: "برجر - استربس - مكس صوصات" },
    { name: "كريب سموكد رانش", price: 90, desc: "موتزريلا - استربس - روستو رومي مدخن - هالبينو - صوص رانش" },
    { name: "كريب دونر كباب", price: 120, desc: "موتزريلا - دونر كباب - فلفل الوان - تكساس صوص" },
    { name: "كريب دونر كرانشي", price: 120, desc: "موتزريلا - دونر كباب - استربس - فلفل الوان - ميكس صوصات" },
    { name: "كريب سافانا", price: 120, desc: "شاورما فراخ - موتزريلا - زنجر - روستو رومي - ميكس صوصات" },
    { name: "كريب دبل شوت", price: 120, desc: "استربس - سوسيس - رومي مدخن - موتزريلا - ميكس صوصات" },
    { name: "كريب تشيكن دوريتوس", price: 90, desc: "استربس - موتزريلا - كابوتشا - دوريتوس - ميكس صوصات" },
  ]},

  // 6. كريب متنوع
  { id: "crepe-variety", title: "🧀 كريب متنوع", icon: "fa-cheese", items: [
    { name: "كريب بطاطس", price: 50 },
    { name: "كريب موتزريلا", price: 50 },
    { name: "كريب رومي", price: 50 },
    { name: "كريب شيدر", price: 50 },
    { name: "كريب ميكس جبن", price: 70 },
  ]},

  // 7. الوجبات
  { id: "meals", title: "🍽️ الوجبات", icon: "fa-plate-wheat", items: [
    { name: "وجبة زنجر", price: 120, desc: "4 قطع زنجر - ارز بسمتي - تومية - كولسلو - خبز - كاتشب - بطاطس" },
    { name: "وجبة استربس", price: 120, desc: "4 قطع استربس - ارز بسمتي - تومية - كولسلو - خبز - كاتشب - بطاطس" },
    { name: "وجبة مسحب", price: 120, desc: "5 قطع مسحب + ارز بسمتي + تومية + كولسلو + خبز + بطاطس" },
    { name: "وجبة استيك فراخ", price: 120, desc: "قطع استيك فراخ - مخلل - تومية - خبز - بطاطس - ارز بسمتي" },
    { name: "وجبة شيش طاووق", price: 120, desc: "قطع شيش طاووق - مخلل - تومية - خبز - بطاطس - ارز بسمتي" },
    { name: "وجبة شاورما فراخ", price: 120, desc: "قطع شاورما - مخلل - تومية - خبز - بطاطس - ارز بسمتي" },
    { name: "وجبة فاهيتا فراخ", price: 120, desc: "شرائح فاهيتا فراخ - مخلل - تومية - خبز - بطاطس - ارز بسمتي" },
    { name: "وجبة ربع فراخ", price: 100, desc: "ربع فراخ - ارز - سلطة - خبز - طحينة - بطاطس" },
    { name: "وجبة كفتة", price: 100, desc: "ربع كفتة - ارز - سلطة - خبز - طحينة - بطاطس" },
    { name: "وجبة فراخ وكفتة", price: 125, desc: "ربع فراخ - سيخ كفتة - ارز - سلطة - خبز - طحينة - بطاطس" },
    { name: "وجبة كبدة", price: 100, desc: "قطع كبدة - ارز - مخلل - خبز - طحينة - بطاطس" },
    { name: "وجبة سجق", price: 100, desc: "قطع سجق - ارز - مخلل - خبز - طحينة - بطاطس" },
  ]},

  // 8. المشويات
  { id: "grills", title: "🔥 المشويات", icon: "fa-fire-flame-curved", items: [
    { name: "كيلو كفتة مشوي علي الفحم", price: 400, desc: "ارز + سلطة + طحينة + خبز + بطاطس" },
    { name: "فرخة مشوية علي الفحم", price: 400, desc: "ارز + سلطة + طحينة + خبز + بطاطس" },
    { name: "نصف كيلو كفتة مشوي علي الفحم", price: 200, desc: "ارز + سلطة + طحينة + خبز + بطاطس" },
    { name: "نصف فرخة مشوية علي الفحم", price: 200, desc: "ارز + سلطة + طحينة + خبز + بطاطس" },
    { name: "ربع كفتة مشوي علي الفحم", price: 100, desc: "ارز + سلطة + طحينة + خبز + بطاطس" },
    { name: "ربع فرخة مشوية علي الفحم", price: 100, desc: "ارز + سلطة + طحينة + خبز + بطاطس" },
    { name: "ربع فرخة + سيخ كفتة مشوي علي الفحم", price: 125, desc: "ارز + سلطة + طحينة + خبز + بطاطس" },
  ]},

  // 9. الفتة
  { id: "fatta", title: "🍛 الفتة", icon: "fa-bowl-rice", items: [
    { name: "فتة زنجر", price: 80 },
    { name: "فتة كرسبي", price: 80 },
    { name: "فتة شاورما", price: 80 },
    { name: "فتة شيش طاووق", price: 80 },
    { name: "فتة سوسيس", price: 70 },
    { name: "فتة دجاج مشوي", price: 80 },
    { name: "فتة فاهيتا", price: 90 },
    { name: "فتة سجق", price: 70 },
    { name: "فتة كبدة", price: 70 },
  ]},

  // 10. الفرنساوي
  { id: "french", title: "🥖 الفرنساوي", icon: "fa-bread-slice", items: [
    { name: "كبدة فرنساوى", price: 35 },
    { name: "سجق فرنساوى", price: 35 },
    { name: "هوت دوج فرنساوى", price: 40 },
    { name: "هوت دوج جبنه فرنساوى", price: 50 },
    { name: "بانية فرنساوى", price: 50 },
    { name: "زنجر فرنساوى", price: 60 },
    { name: "استربس فرنساوى", price: 60 },
    { name: "شاورما فرنساوى", price: 60 },
    { name: "كفتة فرنساوى", price: 60 },
    { name: "بطاطس فرنساوى", price: 30 },
  ]},

  // 11. السوري
  { id: "syrian", title: "🌯 السوري", icon: "fa-scroll", items: [
    { name: "شاورما فراخ سورى", price: 50 },
    { name: "استربس سورى", price: 50 },
    { name: "زنجر سورى", price: 50 },
    { name: "كرسبي سورى", price: 50 },
    { name: "كفتة سيخ سورى", price: 50 },
    { name: "برجر لحمة سورى", price: 50 },
    { name: "بانية سورى", price: 50 },
    { name: "كبدة سورى", price: 35 },
    { name: "سجق سورى", price: 35 },
    { name: "بطاطس سورى", price: 15 },
    { name: "بطاطس موتزريلا سورى", price: 25 },
    { name: "سندوتش كبدة علي بطاطس سورى", price: 30 },
    { name: "سندوتش سجق علي بطاطس سورى", price: 30 },
    { name: "سندوتش بانيه علي بطاطس سورى", price: 30 },
    { name: "سندوتش برجر علي بطاطس سورى", price: 30 },
  ]},

  // 12. وجبات عربي
  { id: "arabic-meals", title: "🥘 وجبات عربي", icon: "fa-star", items: [
    { name: "وجبة شاورما عربي", price: 80 },
    { name: "وجبة كفتة عربي", price: 80 },
    { name: "وجبة زنجر عربي", price: 80 },
    { name: "وجبة كرسبي عربي", price: 80 },
  ]},

  // 13. الحواوشي
  { id: "hawawshi", title: "🥯 الحواوشي", icon: "fa-pizza-slice", items: [
    { name: "حواوشي عادي", price: 20 },
    { name: "حواوشي مخصوص", price: 35 },
    { name: "حواوشي مخصوص بالموتزريلا", price: 50 },
    { name: "حواوشي ميكس جبن", price: 60 },
    { name: "حواوشي كفتة", price: 50 },
    { name: "حواوشي بالبسطرمة", price: 50 },
    { name: "حواوشي بالسجق", price: 50 },
    { name: "حواوشي بالسجق موتزريلا", price: 60 },
    { name: "حواوشي بالبسطرمة موتزريلا", price: 60 },
  ]},

  // 14. السندوتشات
  { id: "sandwiches", title: "🌭 السندوتشات", icon: "fa-hotdog", items: [
    { name: "سندوتش كبدة", price: 20 },
    { name: "سندوتش سجق", price: 20 },
    { name: "سندوتش سوسيس", price: 20 },
    { name: "سندوتش كفتة سيخ", price: 25 },
    { name: "سندوتش كبدة كيزر", price: 20 },
  ]},

  // 15. كريب حلو
  { id: "crepe-sweet", title: "🍫 كريب حلو", icon: "fa-ice-cream", items: [
    { name: "نوتيلا سادة", price: 40 },
    { name: "نوتيلا مكسرات", price: 50 },
    { name: "نوتيلا اوريو", price: 50 },
    { name: "نوتيلا هوهوز", price: 50 },
    { name: "سكر و زبده", price: 40 },
  ]},

  // 16. كريب اطفال
  { id: "crepe-kids", title: "👶 كريب اطفال", icon: "fa-child", items: [
    { name: "كريب بانيه", price: 40 },
    { name: "كريب برجر", price: 40 },
    { name: "كريب سوسيس", price: 40 },
    { name: "كريب بطاطس", price: 40 },
  ]},

  // 17. الفرايز
  { id: "fries", title: "🍟 الفرايز", icon: "fa-fire", items: [
    { name: "باكت بطاطس", price: 20 },
    { name: "فرايز شيدر", price: 45 },
    { name: "فرايز شيدر هالبينو", price: 50 },
    { name: "فرايز شيدر اتشكين", price: 75 },
    { name: "فرايز شيدر سجق", price: 70 },
  ]},

  // 18. اضافات
  { id: "extras", title: "🧂 اضافات", icon: "fa-plus", items: [
    { name: "صوص شيدر", price: 15 },
    { name: "صوص باربيكيو", price: 15 },
    { name: "صوص رانش", price: 15 },
    { name: "صوص الف الجزيرة", price: 15 },
    { name: "صوص تكساس", price: 15 },
    { name: "صوص مايونيز", price: 15 },
    { name: "صوص حار", price: 15 },
    { name: "اصابع موتزريلا", price: 25 },
    { name: "حلقات بصل", price: 25 },
    { name: "كولسلو", price: 15 },
    { name: "تومية", price: 15 },
    { name: "طحينة", price: 15 },
    { name: "سلطة", price: 5 },
    { name: "مخلل", price: 5 },
    { name: "خيار مخلل", price: 5 },
    { name: "هالبينو", price: 5 },
    { name: "ارز بسمتي", price: 25 },
    { name: "ارز بالشعرية", price:25 },
  ]},
  
  // 19. اضافات كريب
  { id: "crepe-extras", title: "🥞 اضافات كريب", icon: "fa-plus-circle", items: [
    { name: "تركي مدخن", price: 15 },
    { name: "رومي مدخن", price: 15 },
    { name: "صوابع موتزريلا", price: 20 },
    { name: "دبل لقمة", price: 10 },
    { name: "ميكس صوصات", price: 20 },
    { name: "بطاطس", price: 15 },
    { name: "موتزريلا", price: 20 },
    { name: "وش كونو", price: 20 },
    { name: "حلقات بصل", price: 10 },
    { name: "شيدر", price: 15 },
    { name: "هالبينو", price: 5 },
    { name: "رومي", price: 15 },
  ]},
];
// ====================== الدوال الأساسية ======================
function playBeep() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 800;
    osc.type = 'sine';
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  } catch(e) {}
}

function flyToCart(startEl) {
  const flyItem = document.getElementById('fly-item');
  const fabCart = document.getElementById('fab-cart');
  const startRect = startEl.getBoundingClientRect();
  const endRect = fabCart.getBoundingClientRect();
  
  flyItem.innerHTML = '<i class="fas fa-plus"></i>';
  flyItem.style.left = startRect.left + 'px';
  flyItem.style.top = startRect.top + 'px';
  flyItem.style.opacity = '1';
  flyItem.style.transform = 'scale(1)';
  
  setTimeout(() => {
    flyItem.style.left = (endRect.left + 10) + 'px';
    flyItem.style.top = (endRect.top + 10) + 'px';
    flyItem.style.transform = 'scale(0.5)';
    flyItem.style.opacity = '0';
  }, 10);

  setTimeout(() => {
    fabCart.classList.add('shake');
    setTimeout(() => fabCart.classList.remove('shake'), 300);
  }, 600);
}

window.addToCart = function(name, price, btnElement) {
  const existing = cart.find(item => item.name === name);
  if (existing) existing.qty++;
  else cart.push({ name, price, qty: 1 });
  
  updateCartUI();
  playBeep();
  if (btnElement) flyToCart(btnElement);
};

window.changeQty = function(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  updateCartUI();
};

window.removeItem = function(index) {
  cart.splice(index, 1);
  updateCartUI();
};

function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  
  document.getElementById('fab-count').textContent = totalQty;
  document.getElementById('cart-badge').textContent = totalQty;
  document.getElementById('total-price').textContent = totalPrice;

  const emptyCartMsg = document.getElementById('empty-cart-msg');
  const cartItemsEl = document.getElementById('cart-items');

  if (cart.length === 0) {
    cartItemsEl.hidden = true;
    emptyCartMsg.hidden = false;
  } else {
    cartItemsEl.hidden = false;
    emptyCartMsg.hidden = true;
    renderCartItems();
  }
}

function renderCartItems() {
  const cartItemsEl = document.getElementById('cart-items');
  cartItemsEl.innerHTML = cart.map((item, index) => `
    <li class="cart-item">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <div class="item-price">${item.price} ج.م</div>
      </div>
      <div class="cart-item-actions">
        <button class="qty-btn" onclick="changeQty(${index}, -1)">-</button>
        <span class="item-qty">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${index}, 1)">+</button>
        <button class="delete-btn" onclick="removeItem(${index})">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    </li>
  `).join('');
}

function openPriceSelector(product, btnElement) {
  const modal = document.createElement('div');
  modal.className = "price-select-modal";
  modal.innerHTML = `
    <div class="price-select-card">
      <h4>${product.name}</h4>
      ${product.options.map(opt => `
        <div class="price-option" data-price="${opt.price}" data-label="${opt.label}">
          <span>${opt.label}</span>
          <span class="option-price">${opt.price} ج.م</span>
        </div>
      `).join('')}
      <button class="close-price-select">إلغاء</button>
    </div>
  `;
  document.body.appendChild(modal);

  modal.querySelectorAll('.price-option').forEach(opt => {
    opt.addEventListener('click', () => {
      const fullName = `${product.name} (${opt.dataset.label})`;
      addToCart(fullName, parseFloat(opt.dataset.price), btnElement);
      modal.remove();
    });
  });

  modal.querySelector('.close-price-select').addEventListener('click', () => modal.remove());
  modal.addEventListener('click', (e) => { if(e.target === modal) modal.remove(); });
}

// ====================== تهيئة التطبيق (كل الكود هنا بعد تحميل الصفحة) ======================
document.addEventListener("DOMContentLoaded", function () {
  const welcome = document.getElementById("welcome");
  const app = document.getElementById("app");
  const startBtn = document.getElementById("start-btn");
  const tabsContainer = document.getElementById("category-tabs");
  const productsGrid = document.getElementById("products-grid");
  const searchInput = document.getElementById("menu-search");
  const fabCart = document.getElementById("fab-cart");
  const cartSheet = document.getElementById("cart-sheet");
  const cartOverlay = document.getElementById("cart-overlay");
  const openCartBtn = document.getElementById("open-cart");
  const closeCartBtn = document.getElementById("close-cart");
  const btnCheckout = document.getElementById("btn-checkout");
  const orderModal = document.getElementById("order-modal");
  // ✅ هنا نقوم بتعريف orderForm قبل ما نستخدمه
  const orderForm = document.getElementById("order-form");
  const cancelOrderBtn = document.getElementById("cancel-order");
  const deliverySelect = document.getElementById("delivery-method");
  const addressGroup = document.getElementById("address-group");

  startBtn.addEventListener("click", () => {
    welcome.hidden = true;
    app.hidden = false;
    initApp();
  });

  function initApp() {
    renderTabs();
    renderProducts(0);
    updateCartUI();
  }

  function renderTabs() {
    tabsContainer.innerHTML = categoriesData.map((cat, index) => `
      <button class="tab-btn ${index === 0 ? 'active' : ''}" data-index="${index}">
        <i class="fas ${cat.icon}"></i> ${cat.title}
      </button>
    `).join('');

    tabsContainer.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const index = parseInt(e.currentTarget.dataset.index);
        setActiveTab(index);
      });
    });
  }

  function setActiveTab(index) {
    activeCategory = index;
    tabsContainer.querySelectorAll('.tab-btn').forEach((btn, i) => {
      btn.classList.toggle('active', i === index);
    });
    renderProducts(index);
    tabsContainer.children[index].scrollIntoView({ behavior: 'smooth', inline: 'center' });
  }

  function renderProducts(categoryIndex, searchTerm = "") {
    let items = [];
    if (searchTerm) {
      items = categoriesData.flatMap(cat => cat.items).filter(item => 
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    } else {
      items = categoriesData[categoryIndex].items;
    }

    productsGrid.innerHTML = items.map((item, idx) => `
      <div class="product-card" style="animation-delay: ${idx * 0.05}s">
        <h3 class="product-title">${item.name}</h3>
        ${item.desc ? `<p class="product-desc">${item.desc}</p>` : '<div style="flex-grow:1;"></div>'}
        <div class="product-footer">
          <span class="product-price">${item.options ? `${item.options[0].price} - ${item.options.at(-1).price} ج.م` : `${item.price} ج.م`}</span>
          <button class="btn-add" data-product='${JSON.stringify(item).replaceAll("'", "&apos;")}' title="أضف للسلة">
            <i class="fas fa-plus"></i>
          </button>
        </div>
      </div>
    `).join('');

    productsGrid.querySelectorAll('.btn-add').forEach(btn => {
      btn.addEventListener('click', function() {
        const product = JSON.parse(this.dataset.product);
        if (product.options) {
          openPriceSelector(product, this);
        } else {
          addToCart(product.name, product.price, this);
        }
      });
    });
  }

  searchInput.addEventListener('input', (e) => {
    const term = e.target.value.trim();
    if (term) renderProducts(null, term);
    else renderProducts(activeCategory);
  });

  function openCart() {
    cartOverlay.hidden = false;
    cartSheet.hidden = false;
    setTimeout(() => {
      cartOverlay.classList.add('show');
      cartSheet.classList.add('show');
    }, 10);
    document.body.style.overflow = 'hidden';
    renderCartItems();
  }

  function closeCart() {
    cartOverlay.classList.remove('show');
    cartSheet.classList.remove('show');
    setTimeout(() => {
      cartOverlay.hidden = true;
      cartSheet.hidden = true;
      document.body.style.overflow = '';
    }, 300);
  }

  openCartBtn.addEventListener('click', openCart);
  fabCart.addEventListener('click', openCart);
  closeCartBtn.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  btnCheckout.addEventListener('click', () => {
    if (cart.length === 0) {
      alert('السلة فاضية يا معلم!');
      return;
    }
    orderModal.hidden = false;
    closeCart();
  });

  cancelOrderBtn.addEventListener('click', () => orderModal.hidden = true);

  deliverySelect.addEventListener('change', (e) => {
    addressGroup.hidden = e.target.value !== 'delivery';
  });

  // ✅ ✅ ✅ هنا كود إرسال الطلب (اللي كان يسبب الخطأ قبل كده)
  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name     = document.getElementById('customer-name').value.trim();
    const phone    = document.getElementById('customer-phone').value.trim();
    const delivery = document.getElementById('delivery-method').value;
    const payment  = document.getElementById('payment-method').value;
    const address  = document.getElementById('customer-address').value.trim();
    const notes    = document.getElementById('customer-notes').value.trim();

    if (!name || !phone) {
      alert('من فضلك اكتب الاسم ورقم التليفون');
      return;
    }

    if (delivery === 'delivery' && !address) {
      alert('اكتب العنوان يا معلم');
      return;
    }

    const orderId = 'GN-' + Math.floor(10000 + Math.random() * 90000);
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    let msg = `🍔 *طلب جديد من مطعم جنّش* 🍔\n\n`;
    msg += `🆔 *رقم الطلب:* ${orderId}\n`;
    msg += `👤 *الاسم:* ${name}\n`;
    msg += `📱 *التليفون:* ${phone}\n`;
    msg += `🚚 *الاستلام:* ${delivery === 'delivery' ? 'توصيل للعنوان' : 'استلام من المطعم'}\n`;
    if (delivery === 'delivery') msg += `📍 *العنوان:* ${address}\n`;
    msg += `💳 *الدفع:* ${payment}\n`;
    if (notes) msg += `📝 *ملاحظات:* ${notes}\n\n`;

    msg += `📋 *الطلبات:*\n`;
    cart.forEach(item => {
      msg += `• ${item.name} × ${item.qty} = ${item.price * item.qty} ج\n`;
    });
    msg += `\n💰 *الإجمالي:* ${total} ج.م`;

    const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, '_blank');

    cart = [];
    updateCartUI();
    orderModal.hidden = true;
    orderForm.reset();
    addressGroup.hidden = true;
  });
});