function getCart(){try{return JSON.parse(localStorage.getItem("md_cart")||"[]")}catch{return[]}}
function saveCart(c){localStorage.setItem("md_cart",JSON.stringify(c));updateCartCount()}
function addToCart(id){const p=allProducts.find(x=>String(x.id)===String(id));if(!p)return;const c=getCart();const found=c.find(x=>String(x.id)===String(id));if(found)found.quantity++;else c.push({id:p.id,name:p.name,price:Number(p.price),quantity:1,image:p.image||""});saveCart(c);alert(p.name+" added to your cart.");}
function changeQty(id,delta){const c=getCart();const item=c.find(x=>String(x.id)===String(id));if(item)item.quantity+=delta;saveCart(c.filter(x=>x.quantity>0));renderCart();}
function removeCartItem(id){saveCart(getCart().filter(x=>String(x.id)!==String(id)));renderCart();}
function updateCartCount(){const el=document.getElementById("cartCount");if(el)el.textContent=getCart().reduce((s,x)=>s+x.quantity,0);}
function renderCart(){
 const root=document.getElementById("cartItems");if(!root)return;const c=getCart();
 root.innerHTML=c.length?c.map(x=>`<div class="cart-row"><div><b>${escapeHtml(x.name)}</b><small style="display:block;color:#718096">${money(x.price)} each</small></div><div class="qty-control"><button onclick="changeQty('${x.id}',-1)">−</button>${x.quantity}<button onclick="changeQty('${x.id}',1)">+</button></div><b>${money(x.price*x.quantity)}</b><button class="btn btn-outline" onclick="removeCartItem('${x.id}')">Remove</button></div>`).join(""):"<p>Your cart is empty. <a class='text-link' href='index.html#shop'>Continue shopping →</a></p>";
 const subtotal=c.reduce((s,x)=>s+x.price*x.quantity,0);const charge=Number(localStorage.getItem("md_delivery")||350);
 const sub=document.getElementById("cartSubtotal"),del=document.getElementById("cartDelivery"),tot=document.getElementById("cartTotal");
 if(sub)sub.textContent=money(subtotal);if(del)del.textContent=money(c.length?charge:0);if(tot)tot.textContent=money(subtotal+(c.length?charge:0));
}
async function checkout(){
 const c=getCart();if(!c.length)return alert("Your cart is empty.");
 let profile={};
 try{const r=await fetch("/api/me");if(r.ok)profile=await r.json()}catch{}
 if(!profile.id){const name=prompt("Please enter your full name:");if(!name)return;const phone=prompt("Contact number:");if(!phone)return;const address=prompt("Delivery address:");if(!address)return;profile={full_name:name,phone,address,reg_no:"Not registered"};}
 const instructions=prompt("Delivery instructions (optional):")||"None";
 const charge=Number(localStorage.getItem("md_delivery")||350),total=c.reduce((s,x)=>s+x.price*x.quantity,0)+charge;
 const order={customerName:profile.full_name,regNo:profile.reg_no,phone:profile.phone,address:profile.address,items:c,total,instructions};
 try{await fetch("/api/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(order)});}catch{}
 const lines=c.map(x=>`• ${x.name} | Qty: ${x.quantity} | Unit: ${money(x.price)} | ${money(x.price*x.quantity)}`).join("\n");
 const msg=`MODERNDELIVERY – NEW ORDER\n\nCustomer Name: ${order.customerName}\nRegistration Number: ${order.regNo||"Not registered"}\nContact Number: ${order.phone}\nDelivery Address: ${order.address}\n\nOrdered Products:\n${lines}\n\nSubtotal: ${money(total-charge)}\nDelivery Charges: ${money(charge)}\nTotal Amount: ${money(total)}\nDelivery Instructions: ${instructions}`;
 window.open("https://wa.me/94777114907?text="+encodeURIComponent(msg),"_blank","noopener");saveCart([]);
}
document.addEventListener("DOMContentLoaded",()=>{updateCartCount();renderCart();document.getElementById("checkoutBtn")?.addEventListener("click",checkout);});
