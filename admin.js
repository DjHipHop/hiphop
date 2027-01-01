const rows = document.getElementById('rows');
const latin = s => s.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g, '');
function addRow(p = { name: '', price: '' }) {
  const div = document.createElement('div'); div.className = 'row';
  const n = document.createElement('input'), v = document.createElement('input'), x = document.createElement('button');
  n.value = p.name; n.placeholder = 'نام خدمت'; v.value = p.price; v.placeholder = 'قیمت'; v.inputMode = 'numeric';
  x.textContent = 'حذف'; x.className = 'ghost'; x.onclick = () => div.remove();
  div.append(n, v, x); rows.append(div);
}
PRODUCTS.forEach(addRow);
document.getElementById('add').onclick = () => addRow();
document.getElementById('save').onclick = () => {
  const list = [...rows.children].map(r => {
    const [n, v] = r.querySelectorAll('input');
    return { name: n.value.trim(), price: latin(v.value) };
  }).filter(p => p.name);
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['const PRODUCTS = ' + JSON.stringify(list, null, 2) + ';\n'], { type: 'text/javascript' }));
  a.download = 'products.js'; a.click();
};
