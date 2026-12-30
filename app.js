const navButtons = document.querySelectorAll('[data-view]');
const pageName = document.getElementById('pageName');
const pageTitle = document.getElementById('pageTitle');
const pageSubtitle = document.getElementById('pageSubtitle');
const sidebar = document.getElementById('sidebar');
const toast = document.getElementById('toast');

const views = {
  dashboard: ['پیشخوان', 'سلام، روزت بخیر! 🌷', 'اینجا نمای کلی فروشگاهت را می‌بینی.'],
  products: ['محصولات', 'مدیریت محصولات فروشگاه', 'در این بخش محصولات را اضافه و مدیریت می‌کنی.'],
  orders: ['سفارش‌ها', 'مدیریت سفارش‌ها', 'سفارش‌های مشتریان را بررسی و پیگیری کن.'],
  customers: ['مشتریان', 'مشتریان فروشگاه', 'فهرست مشتریان ثبت‌نام‌شده در فروشگاه.'],
  discounts: ['کدهای تخفیف', 'تخفیف‌های فروشگاه', 'کدهای تخفیف مشتریان را مدیریت کن.'],
  banners: ['بنرهای صفحه اصلی', 'مدیریت بنرها', 'تصاویر و ترتیب نمایش بنرهای صفحه اصلی.'],
  payments: ['اطلاعات پرداخت', 'تنظیمات کارت‌به‌کارت', 'اطلاعات پرداخت فروشگاه در این بخش قرار می‌گیرد.'],
  appearance: ['ظاهر فروشگاه', 'شخصی‌سازی ظاهر', 'رنگ‌بندی اولیه فروشگاه صورتی و سفید است.'],
  settings: ['تنظیمات', 'تنظیمات فروشگاه', 'تنظیمات عمومی فروشگاه را مدیریت کن.']
};

let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

function openView(view) {
  const data = views[view];
  if (!data) return;
  document.querySelectorAll('.nav-link').forEach(button => button.classList.toggle('active', button.dataset.view === view));
  pageName.textContent = data[0];
  pageTitle.textContent = data[1];
  pageSubtitle.textContent = data[2];
  if (view !== 'dashboard') showToast(`پیش‌نمایش بخش «${data[0]}»؛ اطلاعات این نسخه نمونه است.`);
  sidebar.classList.remove('open');
}

navButtons.forEach(button => {
  button.addEventListener('click', () => openView(button.dataset.view));
});

document.getElementById('menuToggle').addEventListener('click', () => {
  sidebar.classList.toggle('open');
});

document.querySelector('.icon-btn').addEventListener('click', () => showToast('اعلان جدیدی در پیش‌نمایش وجود ندارد.'));
document.querySelectorAll('.row-more').forEach(button => {
  button.addEventListener('click', () => showToast('جزئیات سفارش در نسخه نمایشی فعال نیست.'));
});
