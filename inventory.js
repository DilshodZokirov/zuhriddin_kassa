/* KassaPulse frontend-only inventory module. Data stays in this browser's localStorage. */
(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmt = n => new Intl.NumberFormat('uz-UZ',{maximumFractionDigits:2}).format(Number(n)||0);
  const isRu = () => (localStorage.getItem('shop_lang') || 'ru') !== 'uz';
  const tr = (uz, ru) => isRu() ? ru : uz;
  const invDict = {
    '📦 Tovarlar ombori':'📦 Склад товаров','Tovarlar, narxlar va qoldiqni boshqaring.':'Управляйте товарами, ценами и остатками.',
    'CSV eksport':'Экспорт CSV','CSV import':'Импорт CSV','Jami tovarlar':'Всего товаров','Jami qoldiq':'Общий остаток',
    'Ombor qiymati (xarid narxida)':'Стоимость склада (по закупочной цене)','Kam qolgan tovarlar':'Мало товаров',
    'Yangi tovar qo‘shish':'Добавить товар','Tovar nomi *':'Название товара *','Shtrix-kod':'Штрихкод','Kategoriya':'Категория',
    'Xarid narxi *':'Закупочная цена *','Sotish narxi *':'Цена продажи *','Qoldiq *':'Остаток *',
    'Kam qoldi chegarasi':'Порог низкого остатка','Tovarni saqlash':'Сохранить товар','Bekor qilish':'Отмена',
    'Tovarlar ro‘yxati':'Список товаров','Tovar':'Товар','Xarid narxi':'Закупочная цена','Sotish narxi':'Цена продажи',
    'Qoldiq':'Остаток','Holat':'Статус','Amallar':'Действия','Hozircha tovar yo‘q.':'Пока нет товаров.',
    'Eslatma: ma’lumotlar localStorage’da saqlanadi; serverga yoki boshqa qurilmaga sinxronlanmaydi. CSV eksportdan muntazam foydalaning.':'Примечание: данные хранятся в localStorage и не синхронизируются с сервером или другими устройствами. Регулярно экспортируйте CSV.',
    'Nom, shtrix-kod yoki kategoriya':'Название, штрихкод или категория','Kategoriyani tanlang yoki yozing':'Выберите или введите категорию',
    'Meva va sabzavotlar':'Фрукты и овощи','Go‘sht va sut mahsulotlari':'Мясо и молочные продукты','Shirinliklar':'Сладости',
    'Maishiy kimyo':'Бытовая химия','Shaxsiy gigiyena':'Личная гигиена','Uy-ro‘zg‘or buyumlari':'Товары для дома',
    'Kanselyariya':'Канцелярия','Kiyim-kechak':'Одежда','Boshqa':'Другое','Oziq-ovqat':'Продукты питания','Ichimliklar':'Напитки',
    'Kam qoldi':'Мало','Yetarli':'Достаточно','Tahrir':'Изменить','O‘chirish':'Удалить','Tovarni tahrirlash':'Редактировать товар',
    'O‘zgarishni saqlash':'Сохранить изменения','Saqlash amalga oshmadi. Brauzer xotirasini tekshiring.':'Не удалось сохранить. Проверьте хранилище браузера.',
    'Narxlar manfiy bo‘lmasin, qoldiq va chegara butun son bo‘lsin.':'Цены не могут быть отрицательными; остаток и порог должны быть целыми числами.',
    'Bu shtrix-kod allaqachon mavjud.':'Этот штрихкод уже существует.','Yangi qoldiq:':'Новый остаток:',
    'Qoldiq 0 yoki undan katta butun son bo‘lishi kerak.':'Остаток должен быть целым числом не меньше 0.',
    'CSV fayl bo‘sh.':'CSV-файл пуст.','CSV ustunlari: name,cost,price,stock bo‘lishi shart.':'CSV должен содержать столбцы name,cost,price,stock.',
    'Yaroqli tovar topilmadi.':'Не найдено корректных товаров.',' ta tovar import qilinsinmi?':' товаров импортировать?',
    ' ta tovar import qilindi.':' товаров импортировано.'
  };
  function translateInventory(){
    const root=$('#kpInventoryPanel'); if(!root)return;
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
    const translate = value => {
      const dict = isRu() ? invDict : Object.fromEntries(Object.entries(invDict).map(([a,b])=>[b,a]));
      const trimmed=String(value).trim();
      if(dict[trimmed]) return String(value).replace(trimmed,dict[trimmed]);
      return String(value).replace(/Tovar topilmadi\. Ombor bo‘limida tovar qo‘shing\./g, tr('Tovar topilmadi. Ombor bo‘limida tovar qo‘shing.','Товар не найден. Добавьте товар в разделе «Склад».'));
    };
    nodes.forEach(n=>{n.nodeValue=translate(n.nodeValue)});
    root.querySelectorAll('input[placeholder]').forEach(el=>{el.placeholder=translate(el.placeholder)});
    root.querySelectorAll('option').forEach(el=>{el.textContent=translate(el.textContent)});
    const formTitle=$('#kpInvFormTitle');if(formTitle&&formTitle.textContent==='Tovarni tahrirlash')formTitle.textContent=invDict['Tovarni tahrirlash'];
    const save=$('#kpInvSave');if(save&&save.textContent==='Tovarni saqlash')save.textContent=invDict['Tovarni saqlash'];
  }

  const key = () => 'kassapulse_inventory_v1_' + ((localStorage.getItem('shop_current_user') || 'demo').trim().toLowerCase().replace(/[^a-z0-9._-]/g,'_') || 'demo');
  let items = [], editId = null;
  const load = () => {
    try {
      const k=key(), raw=localStorage.getItem(k);
      if((raw===null || (Array.isArray(JSON.parse(raw||'null')) && JSON.parse(raw||'null').length===0)) && localStorage.getItem(k+'_demo_seeded')!=='1'){
        const demo=[
          {id:'kp-demo-001',name:'Coca-Cola 1.5L',barcode:'4780012345011',category:'Ichimliklar',cost:9000,price:12000,stock:24,min:5},
          {id:'kp-demo-002',name:'Mineral suv 1L',barcode:'4780012345012',category:'Ichimliklar',cost:2500,price:4000,stock:40,min:8},
          {id:'kp-demo-003',name:'Shakar 1 kg',barcode:'4780012345013',category:'Oziq-ovqat',cost:11000,price:14000,stock:18,min:5},
          {id:'kp-demo-004',name:'Guruch 1 kg',barcode:'4780012345014',category:'Oziq-ovqat',cost:14000,price:18000,stock:12,min:5},
          {id:'kp-demo-005',name:'Shokolad',barcode:'4780012345015',category:'Shirinliklar',cost:6000,price:8500,stock:3,min:5},
          {id:'kp-demo-006',name:'Idish yuvish geli',barcode:'4780012345016',category:'Maishiy kimyo',cost:15000,price:20000,stock:9,min:3}
        ];
        localStorage.setItem(k,JSON.stringify(demo));
        localStorage.setItem(k+'_demo_seeded','1');
      }
      const v=JSON.parse(localStorage.getItem(k)||'[]'); items=Array.isArray(v)?v:[];
    } catch { items=[]; }
  };
  const save = () => { try { localStorage.setItem(key(),JSON.stringify(items)); window.dispatchEvent(new Event('kassapulse:inventory-updated')); } catch { alert('Saqlash amalga oshmadi. Brauzer xotirasini tekshiring.'); } };
  const auditKey = () => 'kassapulse_inventory_audit_v1_' + ((localStorage.getItem('shop_current_user') || 'demo').trim().toLowerCase().replace(/[^a-z0-9._-]/g,'_') || 'demo');
  function logMove(action,p,before,after,value){try{const k=auditKey(),a=JSON.parse(localStorage.getItem(k)||'[]');a.push({at:new Date().toISOString(),action,name:p.name,before,after,value:Number(value)||0});localStorage.setItem(k,JSON.stringify(a.slice(-2000)))}catch{}}
  function init(){
    const app=$('#appScreen'); if(!app || $('#kpInventoryPanel')) return;
    const nav=null;
    const panel=document.createElement('section'); panel.id='kpInventoryPanel'; panel.className='kp-inv-panel'; panel.hidden=true; panel.dataset.viewSection='inventory';
    panel.innerHTML=`
      <div class="kp-inv-head"><div><h2>📦 Tovarlar ombori</h2><p>Tovarlar, narxlar va qoldiqni boshqaring.</p></div><div class="kp-inv-actions"><button type="button" class="btn-secondary" id="kpInvExport">CSV eksport</button><button type="button" class="btn-secondary" id="kpInvImportBtn">CSV import</button><input id="kpInvFile" type="file" accept=".csv,text/csv" hidden></div></div>
      <div class="kp-inv-stats"><div><small>Jami tovarlar</small><strong id="kpInvCount">0</strong></div><div><small>Jami qoldiq</small><strong id="kpInvUnits">0</strong></div><div><small>Ombor qiymati (xarid narxida)</small><strong id="kpInvValue">0</strong></div><div><small>Kam qolgan tovarlar</small><strong id="kpInvLow">0</strong></div></div>
      <form id="kpInvForm"><h3 id="kpInvFormTitle">Yangi tovar qo‘shish</h3><div class="kp-inv-fields">
      <label>Tovar nomi *<input id="kpInvName" required maxlength="120"></label><label>Shtrix-kod<input id="kpInvBarcode" maxlength="80"></label><label>Kategoriya<input id="kpInvCategory" list="kpInvCategoryOptions" maxlength="80" placeholder="Kategoriyani tanlang yoki yozing"><datalist id="kpInvCategoryOptions"><option value="Oziq-ovqat"><option value="Ichimliklar"><option value="Meva va sabzavotlar"><option value="Go‘sht va sut mahsulotlari"><option value="Shirinliklar"><option value="Maishiy kimyo"><option value="Shaxsiy gigiyena"><option value="Uy-ro‘zg‘or buyumlari"><option value="Kanselyariya"><option value="Elektronika"><option value="Kiyim-kechak"><option value="Boshqa"></datalist></label>
      <label>Xarid narxi *<input id="kpInvCost" type="number" min="0" step=".01" required></label><label>Sotish narxi *<input id="kpInvPrice" type="number" min="0" step=".01" required></label><label>Qoldiq *<input id="kpInvStock" type="number" min="0" step="1" required></label><label>Kam qoldi chegarasi<input id="kpInvMin" type="number" min="0" step="1" value="5"></label></div><div class="kp-inv-actions"><button class="btn-submit" type="submit" id="kpInvSave">Tovarni saqlash</button><button class="btn-secondary" type="button" id="kpInvCancel" hidden>Bekor qilish</button></div><p id="kpInvError" role="alert"></p></form>
      <div class="kp-inv-head"><h3>Tovarlar ro‘yxati</h3><input id="kpInvSearch" type="search" placeholder="Nom, shtrix-kod yoki kategoriya"></div><div class="table-wrap"><table class="kp-inv-table"><thead><tr><th>Tovar</th><th>Kategoriya</th><th>Xarid narxi</th><th>Sotish narxi</th><th>Qoldiq</th><th>Holat</th><th>Amallar</th></tr></thead><tbody id="kpInvRows"></tbody></table></div><p id="kpInvEmpty" class="kp-inv-empty">Hozircha tovar yo‘q.</p><p class="kp-inv-warning">Eslatma: ma’lumotlar localStorage’da saqlanadi; serverga yoki boshqa qurilmaga sinxronlanmaydi. CSV eksportdan muntazam foydalaning.</p>`;
    const main=$('.kp-main',app) || app; main.append(panel);
    load(); render();
    window.addEventListener('kassapulse:view-changed', e => { if(e.detail==='inventory'){load();render();} });
    window.addEventListener('kassapulse:user-changed', () => { load(); render(); });
    window.addEventListener('kassapulse:inventory-updated', () => { load(); render(); });
    window.addEventListener('kassapulse:language-changed', () => { render(); translateInventory(); });
    $('#kpInvForm').onsubmit=submit; $('#kpInvCancel').onclick=reset; $('#kpInvSearch').oninput=renderRows;
    $('#kpInvRows').onclick=actions; $('#kpInvExport').onclick=exportCSV; $('#kpInvImportBtn').onclick=()=>$('#kpInvFile').click(); $('#kpInvFile').onchange=importCSV;
  }
  function submit(e){e.preventDefault(); const name=$('#kpInvName').value.trim(),barcode=$('#kpInvBarcode').value.trim(),cost=Number($('#kpInvCost').value),price=Number($('#kpInvPrice').value),stock=Number($('#kpInvStock').value),min=Number($('#kpInvMin').value||0); const err=$('#kpInvError');err.textContent='';
    if(!name||![cost,price,stock,min].every(Number.isFinite)||cost<0||price<0||stock<0||min<0||!Number.isInteger(stock)||!Number.isInteger(min)){err.textContent='Narxlar manfiy bo‘lmasin, qoldiq va chegara butun son bo‘lsin.';return;}
    if(items.some(p=>p.barcode&&barcode&&p.barcode.toLowerCase()===barcode.toLowerCase()&&p.id!==editId)){err.textContent='Bu shtrix-kod allaqachon mavjud.';return;}
    const p={id:editId||((crypto.randomUUID&&crypto.randomUUID())||String(Date.now())),name,barcode,category:$('#kpInvCategory').value.trim(),cost,price,stock,min};
    const previous=editId?items.find(x=>x.id===editId):null;items=editId?items.map(x=>x.id===editId?p:x):[...items,p];save();logMove(editId?'edit':'add',p,previous?previous.stock:0,p.stock,p.cost*p.stock);window.dispatchEvent(new Event('kassapulse:inventory-updated'));reset();render();
  }
  function reset(){editId=null;$('#kpInvForm').reset();$('#kpInvMin').value=5;$('#kpInvFormTitle').textContent='Yangi tovar qo‘shish';$('#kpInvSave').textContent='Tovarni saqlash';$('#kpInvCancel').hidden=true;$('#kpInvError').textContent='';}
  function actions(e){const b=e.target.closest('button[data-action]');if(!b)return;const p=items.find(x=>x.id===b.dataset.id);if(!p)return;
    if(b.dataset.action==='edit'){editId=p.id;$('#kpInvName').value=p.name;$('#kpInvBarcode').value=p.barcode||'';$('#kpInvCategory').value=p.category||'';$('#kpInvCost').value=p.cost;$('#kpInvPrice').value=p.price;$('#kpInvStock').value=p.stock;$('#kpInvMin').value=p.min||0;$('#kpInvFormTitle').textContent='Tovarni tahrirlash';$('#kpInvSave').textContent='O‘zgarishni saqlash';$('#kpInvCancel').hidden=false;$('#kpInvForm').scrollIntoView({behavior:'smooth'});}
    if(b.dataset.action==='delete'&&confirm('“'+p.name+'” tovarini o‘chirasizmi?')){logMove('delete',p,p.stock,0,p.cost*p.stock);items=items.filter(x=>x.id!==p.id);save();window.dispatchEvent(new Event('kassapulse:inventory-updated'));render();}
    if(b.dataset.action==='stock'){const v=prompt('Yangi qoldiq:',String(p.stock));if(v===null)return;const n=Number(v);if(!Number.isInteger(n)||n<0){alert('Qoldiq 0 yoki undan katta butun son bo‘lishi kerak.');return;}const before=p.stock;p.stock=n;logMove('stock',p,before,n,p.cost*n);save();window.dispatchEvent(new Event('kassapulse:inventory-updated'));render();}
  }
  function render(){ $('#kpInvCount').textContent=items.length;$('#kpInvUnits').textContent=fmt(items.reduce((s,p)=>s+p.stock,0));$('#kpInvValue').textContent=fmt(items.reduce((s,p)=>s+p.stock*p.cost,0))+' so‘m';$('#kpInvLow').textContent=items.filter(p=>p.stock<=(p.min||0)).length;renderRows(); }
  function renderRows(){const q=($('#kpInvSearch')?.value||'').trim().toLowerCase(), list=items.filter(p=>[p.name,p.barcode,p.category].some(v=>String(v||'').toLowerCase().includes(q)));
    $('#kpInvRows').innerHTML=list.map(p=>{const low=p.stock<=(p.min||0);return '<tr><td><strong>'+esc(p.name)+'</strong>'+(p.barcode?'<small># '+esc(p.barcode)+'</small>':'')+'</td><td>'+esc(p.category||'—')+'</td><td>'+fmt(p.cost)+'</td><td>'+fmt(p.price)+'</td><td><strong>'+p.stock+'</strong></td><td><span class="kp-inv-badge '+(low?'low':'ok')+'">'+(low?'Kam qoldi':'Yetarli')+'</span></td><td class="kp-inv-row-actions"><button type="button" class="btn-secondary" data-action="stock" data-id="'+esc(p.id)+'">Qoldiq</button> <button type="button" class="btn-secondary" data-action="edit" data-id="'+esc(p.id)+'">Tahrir</button> <button type="button" class="btn-secondary" data-action="delete" data-id="'+esc(p.id)+'">O‘chirish</button></td></tr>';}).join('');
    $('#kpInvEmpty').hidden=list.length>0;
    translateInventory();
  }
  function exportCSV(){const cols=['name','barcode','category','cost','price','stock','min'];const lines=[cols.join(','),...items.map(p=>cols.map(k=>'"'+String(p[k]??'').replace(/"/g,'""')+'"').join(','))];const blob=new Blob(['\uFEFF'+lines.join('\r\n')],{type:'text/csv;charset=utf-8;'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='kassapulse-ombor.csv';a.click();URL.revokeObjectURL(url);}
  async function importCSV(e){const file=e.target.files?.[0];e.target.value='';if(!file)return;const lines=(await file.text()).replace(/^\uFEFF/,'').split(/\r?\n/).filter(Boolean);if(lines.length<2){alert('CSV fayl bo‘sh.');return;}
    const parse=line=>{const a=[];let s='',q=false;for(let i=0;i<line.length;i++){const c=line[i];if(c==='"'&&line[i+1]==='"'&&q){s+='"';i++;}else if(c==='"')q=!q;else if(c===','&&!q){a.push(s);s='';}else s+=c;}a.push(s);return a;};
    const heads=parse(lines[0]).map(x=>x.trim().toLowerCase());if(!['name','cost','price','stock'].every(k=>heads.includes(k))){alert('CSV ustunlari: name,cost,price,stock bo‘lishi shart.');return;}
    const incoming=[];for(const line of lines.slice(1)){const v=parse(line),o={};heads.forEach((h,i)=>o[h]=v[i]??'');const cost=Number(o.cost),price=Number(o.price),stock=Number(o.stock),min=Number(o.min||0);if(!o.name?.trim()||![cost,price,stock,min].every(Number.isFinite)||cost<0||price<0||stock<0||min<0||!Number.isInteger(stock)||!Number.isInteger(min))continue;incoming.push({id:(crypto.randomUUID&&crypto.randomUUID())||String(Date.now()+incoming.length),name:o.name.trim(),barcode:(o.barcode||'').trim(),category:(o.category||'').trim(),cost,price,stock,min});}
    if(!incoming.length){alert('Yaroqli tovar topilmadi.');return;}if(!confirm(incoming.length+' ta tovar import qilinsinmi?'))return;const map=new Map(items.filter(p=>p.barcode).map(p=>[p.barcode.toLowerCase(),p]));incoming.forEach(p=>{const old=p.barcode?map.get(p.barcode.toLowerCase()):null;if(old){const before=old.stock;Object.assign(old,p,{id:old.id});logMove('import',old,before,old.stock,old.cost*old.stock)}else{items.push(p);logMove('import',p,0,p.stock,p.cost*p.stock)}});save();window.dispatchEvent(new Event('kassapulse:inventory-updated'));render();alert(incoming.length+' ta tovar import qilindi.');
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();