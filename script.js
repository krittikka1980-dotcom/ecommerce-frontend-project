const PRODUCTS = [
  {id:"p1",title:"Wireless Headphones",desc:"Comfortable, crisp sound, long battery.",price:1499,img:"https://picsum.photos/seed/headphones/600/400"},
  {id:"p2",title:"Smart Watch",desc:"Fitness tracking and notifications.",price:2499,img:"https://picsum.photos/seed/watch/600/400"},
  {id:"p3",title:"Portable Speaker",desc:"Big sound in a small package.",price:899,img:"https://picsum.photos/seed/speaker/600/400"},
  {id:"p4",title:"Laptop Backpack",desc:"Durable, water-resistant.",price:1799,img:"https://picsum.photos/seed/backpack/600/400"},
  {id:"p5",title:"Gaming Mouse",desc:"High DPI, ergonomic RGB.",price:699,img:"https://picsum.photos/seed/mouse/600/400"},
  {id:"p6",title:"Bluetooth Keyboard",desc:"Slim design, comfortable typing.",price:1199,img:"https://picsum.photos/seed/keyboard/600/400"},
  {id:"p7",title:"Power Bank 20000mAh",desc:"Fast charge, compact.",price:1299,img:"https://picsum.photos/seed/powerbank/600/400"},
  {id:"p8",title:"Fitness Band",desc:"Heart-rate, sleep tracking.",price:799,img:"https://picsum.photos/seed/band/600/400"},
  {id:"p9",title:"Smart Glasses",desc:"Style + functionality.",price:999,img:"https://picsum.photos/seed/glasses/600/400"},
  {id:"p10",title:"DSLR Camera Bag",desc:"Protective and roomy.",price:1499,img:"https://picsum.photos/seed/camerabag/600/400"},
  {id:"p11",title:"Wireless Earbuds",desc:"Compact, noise isolation.",price:1199,img:"https://picsum.photos/seed/earbuds/600/400"},
  {id:"p12",title:"Mini Tripod",desc:"Portable and sturdy.",price:399,img:"https://picsum.photos/seed/tripod/600/400"}
];

function loadCart(){return JSON.parse(localStorage.getItem('miniCart')||'[]')}
function saveCart(c){localStorage.setItem('miniCart',JSON.stringify(c))}
function getCartCount(){return loadCart().reduce((s,i)=>s+(i.qty||1),0)}
function updateCartBadge(){const el=document.getElementById('cartCount'); if(el) el.innerText=getCartCount()}

function renderProducts(list=PRODUCTS){
  const grid=document.getElementById('productsGrid'); if(!grid) return;
  grid.innerHTML=list.map(p=>`
    <div class="card">
      <img src="${p.img}" alt="${p.title}" />
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <div class="price-row">
        <div class="price">₹ ${p.price}</div>
        <div>
          <button class="btn details" onclick="openModal('${p.id}')">Details</button>
          <button class="btn add" onclick="addToCart('${p.id}',1)">Add</button>
        </div>
      </div>
    </div>
  `).join('');
}

function setupSearch(){
  const s=document.getElementById('searchInput'); if(!s) return;
  s.addEventListener('input',e=>{
    const q=e.target.value.trim().toLowerCase();
    if(!q) return renderProducts();
    const filtered=PRODUCTS.filter(p=>p.title.toLowerCase().includes(q)||p.desc.toLowerCase().includes(q));
    renderProducts(filtered);
  });
}

function openModal(id){
  const p=PRODUCTS.find(x=>x.id===id); if(!p) return;
  document.getElementById('modalImage').src=p.img;
  document.getElementById('modalTitle').innerText=p.title;
  document.getElementById('modalDesc').innerText=p.desc;
  document.getElementById('modalPrice').innerText=`₹ ${p.price}`;
  document.getElementById('modalQty').value=1;
  const btn=document.getElementById('modalAddBtn');
  btn.onclick=()=>{const qty=Number(document.getElementById('modalQty').value)||1; addToCart(id,qty); closeModal();}
  document.getElementById('productModal').style.display='flex';
}
function closeModal(){const m=document.getElementById('productModal'); if(m) m.style.display='none'}
window.onclick=function(e){const m=document.getElementById('productModal'); if(e.target===m) closeModal()}

function addToCart(productId,qty=1){
  let cart=loadCart(); const idx=cart.findIndex(i=>i.id===productId);
  if(idx>-1){cart[idx].qty=(cart[idx].qty||1)+qty}else{const p=PRODUCTS.find(x=>x.id===productId); cart.push({id:p.id,title:p.title,price:p.price,img:p.img,qty})}
  saveCart(cart); updateCartBadge(); showTempToast("Added to cart")
}

function showTempToast(msg){const t=document.createElement('div'); t.innerText=msg; Object.assign(t.style,{position:'fixed',right:'18px',bottom:'18px',background:'#111',color:'#fff',padding:'10px 14px',borderRadius:'8px',zIndex:9999}); document.body.appendChild(t); setTimeout(()=>t.remove(),1200)}

document.addEventListener('DOMContentLoaded',()=>{
  renderProducts(); setupSearch(); updateCartBadge();
});

