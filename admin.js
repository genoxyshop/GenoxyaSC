
const KEY="genoxy_demo_products",ORDERKEY="genoxy_demo_orders",CATKEY="genoxy_demo_categories";
const defaultCategories=["Analytical Instruments","Water Quality Instruments","Laboratory Equipment","Chromatography & Mass Spectrometry","Molecular Spectroscopy","Laboratory Consumables","Biotechnology & Molecular Biology","Microbiology","Electronics & Software","Others"];
let categories=JSON.parse(localStorage.getItem(CATKEY)||"null")||defaultCategories;
const seed=[
{id:1,name:"Benchtop pH Meter",category:"Water Quality Instruments",manufacturer:"Sample manufacturer",brand:"Sample brand",model:"PH-100",origin:"Japan",description:"Demo item — replace with verified details.",price:18500,offerPrice:0,stock:8,warranty:"12 months",imageUrl:"",datasheetUrl:"",specifications:"Verify specifications with manufacturer.",sku:"GX-PH-001"},
{id:2,name:"Portable DO Meter",category:"Water Quality Instruments",manufacturer:"Sample manufacturer",brand:"Sample brand",model:"DO-200",origin:"Japan",description:"Demo item — replace with verified details.",price:42000,offerPrice:0,stock:5,warranty:"12 months",imageUrl:"",datasheetUrl:"",specifications:"Verify specifications with manufacturer.",sku:"GX-DO-002"},
{id:3,name:"UV-Vis Spectrophotometer",category:"Molecular Spectroscopy",manufacturer:"Sample manufacturer",brand:"Sample brand",model:"UV-300",origin:"China",description:"Demo item — replace with verified details.",price:285000,offerPrice:0,stock:2,warranty:"12 months",imageUrl:"",datasheetUrl:"",specifications:"Verify specifications with manufacturer.",sku:"GX-UV-003"},
{id:4,name:"Analytical Balance",category:"Laboratory Equipment",manufacturer:"Sample manufacturer",brand:"Sample brand",model:"AB-224",origin:"Germany",description:"Demo item — replace with verified details.",price:125000,offerPrice:0,stock:4,warranty:"12 months",imageUrl:"",datasheetUrl:"",specifications:"Verify specifications with manufacturer.",sku:"GX-AB-004"}];
let products=JSON.parse(localStorage.getItem(KEY)||"null")||seed,orders=JSON.parse(localStorage.getItem(ORDERKEY)||"[]");
const $=id=>document.getElementById(id);
function save(){localStorage.setItem(KEY,JSON.stringify(products));localStorage.setItem(ORDERKEY,JSON.stringify(orders));localStorage.setItem(CATKEY,JSON.stringify(categories));render()}
$("loginBtn").onclick=()=>{if($("pin").value!=="GENOXY-DEMO"){alert("Incorrect demo code");return}$("login").classList.add("hidden");$("app").classList.remove("hidden");render()};
document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-tab]").forEach(x=>x.classList.remove("active"));b.classList.add("active");document.querySelectorAll(".tab").forEach(x=>x.classList.add("hidden"));$(b.dataset.tab).classList.remove("hidden")});
function renderCategories(){
$("pcat").innerHTML=categories.map(c=>`<option>${c}</option>`).join("");
$("categoryList").innerHTML=categories.map(c=>`<span class="pill">${c} <button class="cat-remove" data-cat="${c}" style="border:0;background:none;color:#a44;cursor:pointer">×</button></span>`).join("");
document.querySelectorAll(".cat-remove").forEach(b=>b.onclick=()=>{if(products.some(p=>p.category===b.dataset.cat)&&!confirm("Products use this category. Remove anyway?"))return;categories=categories.filter(c=>c!==b.dataset.cat);save()});
}
function render(){
renderCategories();$("mProducts").textContent=products.length;$("mStock").textContent=products.reduce((a,p)=>a+(+p.stock||0),0);$("mOrders").textContent=orders.length;
$("productTable").innerHTML=`<table class="admin-table"><tr><th>Product / Model</th><th>Brand / Manufacturer</th><th>Category</th><th>Price</th><th>Offer</th><th>Stock</th><th>Actions</th></tr>${products.map(p=>`<tr><td>${p.name}<br><small>${p.model||""}</small></td><td>${p.brand||""}<br><small>${p.manufacturer||""}</small></td><td>${p.category}</td><td>৳${p.price||"Enquire"}</td><td>${p.offerPrice?"৳"+p.offerPrice:"—"}</td><td>${p.stock}</td><td><button class="admin-btn" onclick="editProduct(${p.id})">Edit</button> <button class="admin-btn" onclick="deleteProduct(${p.id})">Delete</button></td></tr>`).join("")}</table>`;
const rows=orders.map(o=>`<tr><td>${o.id}</td><td>${o.customer}</td><td>${o.contact}</td><td>৳${o.total}</td><td>${o.method}</td><td><select onchange="updateOrder('${o.id}',this.value)">${["Pending","Confirmed","Processing","Shipped","Completed","Cancelled"].map(s=>`<option ${o.status===s?"selected":""}>${s}</option>`).join("")}</select></td></tr>`).join("");
$("orderTable").innerHTML=orders.length?`<table class="admin-table"><tr><th>Order</th><th>Customer</th><th>Contact</th><th>Total</th><th>Payment</th><th>Status</th></tr>${rows}</table>`:"<p class='admin-muted'>No demo orders yet.</p>";
$("recentOrders").innerHTML=orders.length?orders.slice(-5).reverse().map(o=>`<p><b>${o.id}</b> · ${o.customer} · ৳${o.total} · <span class="pill">${o.status}</span></p>`).join(""):"<p class='admin-muted'>No demo orders yet.</p>";
}
const ids=["pname","pcat","pmanufacturer","pbrand","pmodel","porigin","pprice","poffer","pstock","pwarranty","pimage","pdatasheet","pspecs","pdesc"];
$("productForm").onsubmit=e=>{e.preventDefault();let id=+$("pid").value||Date.now(),p={id,name:$("pname").value,category:$("pcat").value,manufacturer:$("pmanufacturer").value,brand:$("pbrand").value,model:$("pmodel").value,origin:$("porigin").value,price:+$("pprice").value,offerPrice:+$("poffer").value,stock:+$("pstock").value,warranty:$("pwarranty").value,imageUrl:$("pimage").value,datasheetUrl:$("pdatasheet").value,specifications:$("pspecs").value,description:$("pdesc").value,sku:$("psku")?.value||""};let i=products.findIndex(x=>x.id===id);i<0?products.push(p):products[i]=p;save();e.target.reset();$("pid").value=""};
window.editProduct=id=>{let p=products.find(x=>x.id===id),v=[p.name,p.category,p.manufacturer,p.brand,p.model,p.origin,p.price,p.offerPrice||0,p.stock,p.warranty,p.imageUrl,p.datasheetUrl,p.specifications,p.description];ids.forEach((f,i)=>$(f).value=v[i]??"");$("pid").value=p.id;$("psku").value=p.sku||""};
window.deleteProduct=id=>{if(confirm("Delete this demo product?")){products=products.filter(p=>p.id!==id);save()}};
window.updateOrder=(id,status)=>{let o=orders.find(x=>x.id===id);if(o){o.status=status;save()}};
$("resetProduct").onclick=()=>{$("productForm").reset();$("pid").value=""};
$("addCategory").onclick=()=>{let c=$("newCategory").value.trim();if(!c)return;if(categories.some(x=>x.toLowerCase()===c.toLowerCase()))return alert("Category already exists");categories.push(c);$("newCategory").value="";save()};
const norm=s=>String(s||"").trim().toLowerCase().replace(/[^a-z0-9]+/g,"");
function val(r,...keys){for(let k of keys){let v=r[norm(k)];if(v!==undefined&&v!==null&&v!=="")return v}return ""}
function importRows(rows){
let added=0,updated=0,skipped=0,errors=[];
rows.forEach((r,i)=>{let name=val(r,"Product Name","Name","Product");if(!name){skipped++;return}
let category=String(val(r,"Category")||"Others");if(!categories.includes(category))categories.push(category);
let sku=String(val(r,"SKU")||"").trim(),model=String(val(r,"Model Number","Model")||"").trim();
let old=sku?products.find(p=>p.sku===sku):model?products.find(p=>p.model===model&&p.name===name):null;
let p={id:old?.id||Date.now()+i,name:String(name),category,manufacturer:String(val(r,"Manufacturer")),brand:String(val(r,"Brand")),model,origin:String(val(r,"Country of Origin","Origin")),price:Number(val(r,"Regular Price BDT","Price")||0),offerPrice:Number(val(r,"Offer Price BDT","Offer Price")||0),stock:Number(val(r,"Stock Quantity","Stock")||0),warranty:String(val(r,"Warranty")),imageUrl:String(val(r,"Product Image URL","Image URL")),datasheetUrl:String(val(r,"Datasheet PDF URL","Datasheet URL")),specifications:String(val(r,"Technical Specifications","Specifications")),description:String(val(r,"Description")),sku};
if([p.price,p.offerPrice,p.stock].some(n=>!Number.isFinite(n)||n<0)){errors.push("Row "+(i+2)+": invalid number");skipped++;return}
if(old){products=products.map(x=>x.id===old.id?p:x);updated++}else{products.push(p);added++}
});
save();$("importStatus").textContent=`Import complete: ${added} added, ${updated} updated, ${skipped} skipped.`+(errors.length?" Errors: "+errors.slice(0,5).join("; "):"");
}
$("excelFile").onchange=async e=>{let f=e.target.files[0];if(!f)return;try{if(!window.XLSX)throw Error("Excel parser unavailable; check internet and retry.");let wb=XLSX.read(await f.arrayBuffer(),{type:"array"}),rows=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{defval:""});if(!rows.length)throw Error("No product rows found.");if(confirm(`Import ${rows.length} rows? Matching SKU (preferred) or Model Number + Product Name updates existing products.`))importRows(rows)}catch(err){$("importStatus").textContent="Import failed: "+err.message}finally{e.target.value=""}};
$("exportProducts").onclick=()=>{if(!window.XLSX)return alert("Excel library not loaded");let rows=products.map(p=>({"Product Name":p.name,"Category":p.category,"Manufacturer":p.manufacturer,"Brand":p.brand,"Model Number":p.model,"Country of Origin":p.origin,"Regular Price BDT":p.price,"Offer Price BDT":p.offerPrice,"Stock Quantity":p.stock,"Warranty":p.warranty,"Product Image URL":p.imageUrl,"Datasheet PDF URL":p.datasheetUrl,"Technical Specifications":p.specifications,"Description":p.description,"SKU":p.sku}));let w=XLSX.utils.book_new();XLSX.utils.book_append_sheet(w,XLSX.utils.json_to_sheet(rows),"Products");XLSX.writeFile(w,"genoxy-products-export.xlsx")};
render();
