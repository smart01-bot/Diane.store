const WHATSAPP_NUMBER = ""; // Add the seller's international number, digits only (e.g. 2557XXXXXXXX).
const products = [
  {id:1,name:"Cherry Drop Necklace",category:"Necklaces",tile:0,description:"A delicate gold-tone chain finished with a playful cherry detail."},
  {id:2,name:"Pearl Square Earrings",category:"Earrings",tile:1,description:"Soft ivory tones framed with a refined gold-tone edge."},
  {id:3,name:"Beaded Accent Bracelet",category:"Bracelets",tile:2,description:"A dark bracelet with colourful bead accents for an easy everyday look."},
  {id:4,name:"Floral Statement Earrings",category:"Earrings",tile:3,description:"A bright floral-inspired pair made to bring a little colour."},
  {id:5,name:"Golden Drop Necklace",category:"Necklaces",tile:4,description:"A simple gold-tone pendant on a fine chain."},
  {id:6,name:"Bow Detail Earrings",category:"Earrings",tile:5,description:"A playful black bow silhouette with a delicate finish."},
  {id:7,name:"Pink Bloom Pendant",category:"Necklaces",tile:6,description:"A colourful floral pendant that adds a soft statement."},
  {id:8,name:"Ivory Gem Earrings",category:"Earrings",tile:7,description:"Clean, elegant square stones with a subtle shimmer."},
  {id:9,name:"Linked Heart Necklace",category:"Necklaces",tile:8,description:"A dainty double-heart pendant for a thoughtful finishing touch."},
  {id:10,name:"Classic Gold Bracelet",category:"Bracelets",tile:9,description:"A warm gold-tone bracelet with a polished, timeless feel."},
  {id:11,name:"Petite Pendant Necklace",category:"Necklaces",tile:10,description:"A fine necklace styled for effortless everyday layering."},
  {id:12,name:"Golden Teardrop Necklace",category:"Necklaces",tile:11,description:"A minimal teardrop pendant with a smooth golden finish."},
  {id:13,name:"Black Bead Bracelet",category:"Bracelets",tile:12,description:"A sleek dark bracelet with a subtle, modern profile."},
  {id:14,name:"Layered Pendant Necklace",category:"Necklaces",tile:13,description:"A refined necklace display with an understated pendant."},
  {id:15,name:"Silver Curve Bracelet",category:"Bracelets",tile:14,description:"A sculptural silver-tone bracelet with a clean curved shape."},
  {id:16,name:"Silver Link Watch",category:"Bracelets",tile:15,description:"A polished silver-tone wrist piece with a classic link design."},
  {id:17,name:"Floral Charm Necklace",category:"Necklaces",tile:16,description:"A delicate flower-inspired pendant with a soft feminine finish."},
  {id:18,name:"Gold Link Bracelet Set",category:"Bracelets",tile:17,description:"A coordinated gold-tone bracelet pairing with textured links."},
  {id:19,name:"Golden Pearl Rings",category:"Rings",tile:18,description:"A pair of gold-tone rings accented with luminous pearl details."}
];
const grid=document.querySelector("#product-grid"), search=document.querySelector("#product-search");
let activeFilter="All",query="",bag=[];
const tilePosition=(tile)=>({x:(tile%4)*100/3,y:Math.floor(tile/4)*100/4});
function imageStyle(tile){const p=tilePosition(tile);return `background-position:${p.x}% ${p.y}%`;}
function renderProducts(){
 const visible=products.filter(p=>(activeFilter==="All"||p.category===activeFilter)&&(`${p.name} ${p.category}`.toLowerCase().includes(query)));
 grid.innerHTML=visible.map(p=>`<article class="product-card"><div class="product-photo" style="${imageStyle(p.tile)}" role="button" tabindex="0" aria-label="View ${p.name}" data-view="${p.id}"></div><div class="product-info"><span class="product-category">${p.category}</span><h3 class="product-name">${p.name}</h3><div class="product-meta"><span class="price-label">Price on request</span><button class="quick-add" data-add="${p.id}">Add to bag +</button></div></div></article>`).join("");
 document.querySelector("#results-count").textContent=`${visible.length} ${visible.length===1?"piece":"pieces"}`;
 document.querySelector("#no-results").hidden=visible.length!==0;
 document.querySelector("#all-count").textContent=`(${products.length})`;
}
function renderBag(){
 document.querySelector("#bag-count").textContent=bag.length;
 document.querySelector("#drawer-count").textContent=`(${bag.length})`;
 document.querySelector("#bag-items").innerHTML=bag.length?bag.map(p=>`<div class="bag-row"><div class="bag-thumb" style="${imageStyle(p.tile)}"></div><div><strong>${p.name}</strong><small>${p.category} · Price on request</small></div><button class="remove-item" data-remove="${p.id}">Remove</button></div>`).join(""):'<p class="bag-empty">Your bag is waiting for something lovely.</p>';
}
function openBag(){document.querySelector("#bag-drawer").classList.add("open");document.querySelector("#overlay").classList.add("open");document.querySelector("#bag-drawer").setAttribute("aria-hidden","false");}
function closePanels(){document.querySelector("#bag-drawer").classList.remove("open");document.querySelector("#product-modal").classList.remove("open");document.querySelector("#overlay").classList.remove("open");document.querySelector("#bag-drawer").setAttribute("aria-hidden","true");document.querySelector("#product-modal").setAttribute("aria-hidden","true");}
function addProduct(id){const p=products.find(x=>x.id===Number(id));if(p&&!bag.some(x=>x.id===p.id)){bag.push(p);renderBag();}}
function showProduct(id){const p=products.find(x=>x.id===Number(id));if(!p)return;document.querySelector("#modal-image").style= imageStyle(p.tile);document.querySelector("#modal-category").textContent=p.category;document.querySelector("#modal-name").textContent=p.name;document.querySelector("#modal-description").textContent=p.description;document.querySelector("#modal-add").dataset.add=p.id;document.querySelector("#product-modal").classList.add("open");document.querySelector("#product-modal").setAttribute("aria-hidden","false");document.querySelector("#overlay").classList.add("open");}
function sendToSeller(items){
 const lines=items.map(p=>`• ${p.name} (${p.category})`).join("\n");
 const message=`Hello Diane, I'd like to enquire about these pieces:\n\n${lines}\n\nPlease share the prices, availability and delivery details. Thank you.`;
 if(WHATSAPP_NUMBER){window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank","noopener");}
 else{navigator.clipboard?.writeText(message).then(()=>alert("Your enquiry has been copied. Add the seller's WhatsApp number to enable direct chat." )).catch(()=>alert("Please add the seller's WhatsApp number in assets/js/app.js to enable direct enquiries."));}
}
document.querySelector("#filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
search.addEventListener("input",()=>{query=search.value.trim().toLowerCase();renderProducts();});
grid.addEventListener("click",e=>{const add=e.target.closest("[data-add]"),view=e.target.closest("[data-view]");if(add)addProduct(add.dataset.add);if(view)showProduct(view.dataset.view);});
grid.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-view]")){e.preventDefault();showProduct(e.target.dataset.view);}});
document.querySelector("#bag-open").addEventListener("click",openBag);
document.querySelector("#bag-close").addEventListener("click",closePanels);
document.querySelector("#overlay").addEventListener("click",closePanels);
document.querySelector("#modal-close").addEventListener("click",closePanels);
document.querySelector("#bag-items").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(b){bag=bag.filter(p=>p.id!==Number(b.dataset.remove));renderBag();}});
document.querySelector("#send-enquiry").addEventListener("click",()=>{if(!bag.length){alert("Add a piece to your bag first.");return;}sendToSeller(bag);});
document.querySelector("#modal-add").addEventListener("click",e=>{addProduct(e.currentTarget.dataset.add);closePanels();openBag();});
document.querySelector("#contact-button").addEventListener("click",()=>sendToSeller(bag.length?bag:products.slice(0,0)));
document.querySelector("#search-toggle").addEventListener("click",()=>{document.querySelector("#shop").scrollIntoView({behavior:"smooth"});setTimeout(()=>search.focus(),350);});
document.querySelector("#menu-toggle").addEventListener("click",()=>{document.querySelector("#mobile-nav").classList.toggle("open");});
document.querySelectorAll("#mobile-nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector("#mobile-nav").classList.remove("open")));
document.querySelector("#year").textContent=new Date().getFullYear();
renderProducts();renderBag();