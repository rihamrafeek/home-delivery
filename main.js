const API = "";
const money = n => "Rs. " + Number(n || 0).toLocaleString("en-LK", { maximumFractionDigits: 2 });
const categories = [
 ["Grocery Items","🥬","Fresh everyday essentials"],["Food & Beverages","🥤","Pantry favourites"],["Household Items","🧹","Care for your home"],["Electronics","🎧","Useful everyday tech"],["Beauty & Personal Care","🧴","Feel-good essentials"],["Fashion","👕","Everyday style"],["Kitchen Accessories","🍳","Make cooking easier"],["Other Products","✨","More to discover"]
];
document.addEventListener("DOMContentLoaded", () => {
 const nav = document.getElementById("mainNav");
 document.getElementById("menuToggle")?.addEventListener("click",()=>nav.classList.toggle("open"));
 nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
 document.getElementById("year").textContent = new Date().getFullYear();
 const grid=document.getElementById("categoryGrid");
 if(grid) grid.innerHTML=categories.map(([name,icon,desc])=>`<a class="category-card" href="#shop" data-category="${name}"><span class="category-icon">${icon}</span><span><b>${name}</b><small>${desc}</small></span></a>`).join("");
 grid?.addEventListener("click",e=>{const c=e.target.closest("[data-category]");if(c){const f=document.getElementById("categoryFilter");if(f){f.value=c.dataset.category;f.dispatchEvent(new Event("change"));}}});
 document.getElementById("contactForm")?.addEventListener("submit",e=>{e.preventDefault();const n=document.getElementById("contactName").value;const m=document.getElementById("contactMessage").value;window.open(`https://wa.me/94777114907?text=${encodeURIComponent("Hello ModernDelivery, I'm "+n+". "+m)}`,"_blank","noopener");});
});
