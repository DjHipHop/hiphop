const $ = s => document.querySelector(s);
const chosen = new Set();
const money = p => p ? Number(p).toLocaleString('fa-IR') + ' تومان' : 'تماس بگیرید';
PRODUCTS.forEach((p, i) => {
  const li = document.createElement('li');
  const name = document.createElement('span'), price = document.createElement('b'), btn = document.createElement('button');
  name.textContent = p.name; price.textContent = money(p.price); btn.textContent = 'انتخاب';
  btn.setAttribute('aria-pressed', 'false');
  btn.onclick = () => {
    chosen.has(i) ? chosen.delete(i) : chosen.add(i);
    const on = chosen.has(i);
    btn.textContent = on ? 'حذف' : 'انتخاب'; btn.setAttribute('aria-pressed', on);
    draw();
  };
  li.append(name, price, btn); $('#list').append(li);
});
function summary() {
  const items = [...chosen].map(i => PRODUCTS[i]);
  const total = items.reduce((s, p) => s + Number(p.price || 0), 0);
  let text = items.map(p => `- ${p.name}: ${money(p.price)}`).join('\n');
  if (total) text += `\nجمع موارد قیمت‌دار: ${money(total)}`;
  return text;
}
function draw() { $('#cart').textContent = chosen.size ? summary() : 'هنوز خدمتی انتخاب نشده است.'; }
$('#order').onsubmit = e => {
  e.preventDefault();
  if (!chosen.size) { $('#msg').textContent = 'اول حداقل یک خدمت را انتخاب کنید.'; return; }
  const f = new FormData(e.target);
  const text = `سفارش جدید DjHipHop\n${summary()}\nنام: ${f.get('name')}\nتماس: ${f.get('phone')}\nتاریخ: ${f.get('date')}\nتوضیحات: ${f.get('note')}`;
  $('#msg').textContent = 'در واتس‌اپ دکمه ارسال را بزنید.';
  location.href = 'https://wa.me/989036544713?text=' + encodeURIComponent(text);
};
draw();
