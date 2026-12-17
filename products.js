let allProducts=[];
const fallbackProducts=[
 {id:"d1",name:"Premium Basmati Rice 1kg",description:"Aromatic rice for everyday meals.",category:"Grocery Items",price:890,old_price:990,image:"",featured:1},
 {id:"d2",name:"Fresh Milk 1L",description:"A family favourite for every day.",category:"Food & Beverages",price:480,old_price:520,image:"",featured:1},
 {id:"d3",name:"Dishwash Liquid",description:"Powerful cleaning for your kitchen.",category:"Household Items",price:650,old_price:null,image:"",featured:1},
 {id:"d4",name:"Wireless Earbuds",description:"Enjoy your favourite music on the go.",category:"Electronics",price:3250,old_price:3990,image:"",featured:0},
 {id:"d5",name:"Daily Care Shampoo",description:"Gentle care for healthy-looking hair.",category:"Beauty & Personal Care",price:950,old_price:1100,image:"",featured:1},
 {id:"d6",name:"Cotton Casual T-Shirt",description:"Comfortable style for everyday wear.",category:"Fashion",price:1450,old_price:null,image:"",featured:0},
 {id:"d7",name:"Non-stick Frying Pan",description:"A handy addition to your kitchen.",category:"Kitchen Accessories",price:2800,old_price:3200,image:"",featured:0},
 {id:"d8",name:"Reusable Water Bottle",description:"Stay refreshed wherever you go.",category:"Other Products",price:790,old_price:950,image:"",featured:0}
];
const categoryEmoji={"Grocery Items":"🥬","Food & Beverages":"🥤","Household Items":"🧹","Electronics":"🎧","Beauty & Personal Care":"🧴","Fashion":"👕","Kitchen Accessories":"🍳","Other Products":"✨"};
async function loadProducts(){
 try{const r=await fetch("/api/products");if(!r.ok)throw 0;const data=await r.json();allProducts=data.length?data:fallbackProducts;}catch{allProducts=fallbackProducts;}
 const select=document.getElementById("categoryFilter");
 if(select) categories.forEach(([name])=>{if(![...select.options].some(o=>o.value===name))select.add(new Option(name,name));});
 renderProducts();
}
function renderProducts(){
 const grid=document.getElementById("productGrid");if(!grid)return;
 const term=(document.getElementById("searchInput")?.value||"").toLowerCase();
 const cat=document.getElementById("categoryFilter")?.value||"";
 const sort=document.getElementById("sortFilter")?.value||"featured";
 let list=allProducts.filter(p=>(!cat||p.category===cat)&&(`${p.name} ${p.description} ${p.category}`).toLowerCase().includes(term));
 if(sort==="low")list.sort((a,b)=>a.price-b.price);else if(sort==="high")list.sort((a,b)=>b.price-a.price);else if(sort==="name")list.sort((a,b)=>a.name.localeCompare(b.name));else list.sort((a,b)=>(b.featured||0)-(a.featured||0));
 grid.innerHTML=list.length?list.map(p=>{const discount=p.old_price>p.price?Math.round((1-p.price/p.old_price)*100):0;return `<article class="product-card"><span class="discount-tag">${discount?discount+"% OFF":"POPULAR PICK"}</span><div class="product-image">${p.image?`<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}">`:`<span class="product-placeholder">${categoryEmoji[p.category]||"🛍️"}</span>`}</div><div class="product-info"><small>${escapeHtml(p.category)}</small><h3>${escapeHtml(p.name)}</h3><p>${escapeHtml(p.description||"Quality products, delivered with care.")}</p><div class="price-line"><strong>${money(p.price)}</strong>${p.old_price?`<del>${money(p.old_price)}</del>`:""}</div><div class="product-buttons"><button class="btn add-btn" onclick="addToCart('${p.id}')">Add to cart</button><button class="btn order-btn" onclick="quickOrder('${p.id}')">Order now</button></div></div></article>`}).join(""):`<p>No products found. Try another search or category.</p>`;
}
function escapeHtml(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
document.addEventListener("DOMContentLoaded",()=>{loadProducts();["searchInput","categoryFilter","sortFilter"].forEach(id=>document.getElementById(id)?.addEventListener(id==="searchInput"?"input":"change",renderProducts));});
