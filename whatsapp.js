document.addEventListener("DOMContentLoaded",()=>{
 document.querySelectorAll("[data-whatsapp]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();window.open("https://wa.me/94777114907?text="+encodeURIComponent("Hello ModernDelivery! I would like to place an order."),"_blank","noopener")}));
 document.querySelectorAll("[data-quick-order]").forEach(b=>b.addEventListener("click",()=>window.open("https://wa.me/94777114907","_blank","noopener")));
});
function quickOrder(id){const p=allProducts.find(x=>String(x.id)===String(id));const msg=p?`Hello ModernDelivery, I would like to order ${p.name} (${money(p.price)}).`:"Hello ModernDelivery, I would like to place an order.";window.open("https://wa.me/94777114907?text="+encodeURIComponent(msg),"_blank","noopener");}
