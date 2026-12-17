async function loadOffers(){
 const root=document.getElementById("offerGrid");if(!root)return;let offers=[];
 try{const r=await fetch("/api/offers");if(r.ok)offers=await r.json()}catch{}
 if(!offers.length)offers=[{product_name:"Fresh daily essentials",description:"Look out for special prices on selected favourites.",original_price:1200,offer_price:990,image:"",expires_at:""}];
 // Shuffle on every visit; rotate visible order every few seconds.
 offers.sort(()=>Math.random()-.5);
 const draw=()=>{const shown=offers.slice(0,4);root.innerHTML=shown.map(o=>`<article class="offer-card">${o.image?`<img src="${escapeHtml(o.image)}" alt="${escapeHtml(o.product_name)}">`:`<div class="product-placeholder" style="display:grid;place-items:center;background:#ffeadc">🏷️</div>`}<div class="offer-content"><small>✦ SPECIAL OFFER</small><h3>${escapeHtml(o.product_name)}</h3><p>${escapeHtml(o.description||"Limited-time offer.")}</p><strong>${money(o.offer_price)}</strong> <del>${money(o.original_price)}</del></div></article>`).join("");};
 draw();if(offers.length>1)setInterval(()=>{offers.push(offers.shift());draw()},5000);
}
document.addEventListener("DOMContentLoaded",loadOffers);
