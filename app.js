const byId=id=>document.getElementById(id);
function fallbackImage(img){const f=img.dataset.fallback;if(f&&img.src!==new URL(f,document.baseURI).href)img.src=f;}
document.querySelectorAll('img[data-fallback]').forEach(img=>img.addEventListener('error',()=>fallbackImage(img)));
const menu=byId('menu'),nav=byId('nav');
if(menu&&nav)menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
const cards=byId('productCards');
function cardTemplate(p){return `<article class="card"><div class="card-media"><img src="${p.image}" data-fallback="${p.fallback}" alt="${p.name}"></div><div class="card-body"><div class="meta"><span>${p.category}</span><span>${p.weight}</span></div><h3>${p.name}</h3><p>${p.description}</p><a class="btn" href="contacts.html?product=${encodeURIComponent(p.name)}">Узнать больше</a></div></article>`;}
function renderCatalog(){if(!cards)return;const q=(byId('search')?.value||'').trim().toLowerCase();const c=byId('category')?.value||'';const w=byId('weight')?.value||'';const list=products.filter(p=>(!q||`${p.name} ${p.description}`.toLowerCase().includes(q))&&(!c||p.category===c)&&(!w||p.weight===w));cards.innerHTML=list.map(cardTemplate).join('');const result=byId('result');if(result)result.textContent=`Показано товаров: ${list.length} из ${products.length}`;if(!list.length)cards.innerHTML='<div class="empty">По вашему запросу ничего не найдено. Попробуйте другую категорию или название.</div>';cards.querySelectorAll('img[data-fallback]').forEach(img=>img.addEventListener('error',()=>fallbackImage(img)));}
['search','category','weight'].forEach(id=>{const el=byId(id);if(el)el.addEventListener(id==='search'?'input':'change',renderCatalog);});
if(byId('category')){const q=new URLSearchParams(location.search).get('category');if(q)byId('category').value=q;}
renderCatalog();
const form=byId('requestForm');
if(form){const product=byId('product');const param=new URLSearchParams(location.search).get('product');if(param&&product)product.value=param;form.addEventListener('submit',e=>{e.preventDefault();const data=Object.fromEntries(new FormData(form));data.createdAt=new Date().toISOString();try{const saved=JSON.parse(localStorage.getItem('gazmyas_requests')||'[]');saved.push(data);localStorage.setItem('gazmyas_requests',JSON.stringify(saved));byId('formStatus').textContent='Заявка сохранена в браузере. После подключения серверной обработки менеджер сможет связаться с вами.';form.reset();}catch(err){byId('formStatus').textContent='Не удалось сохранить заявку в браузере.';}});}
