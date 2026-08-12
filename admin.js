const PASSWORD="VenomOwnerAccess";
const defaults=[
{id:"main",name:"INJURIES",status:"RECOMMENDED",color:"#ff6b81",logo:"",link:"#",main:true},
{id:"1",name:"IMMORTAL",status:"BACKUP",color:"#ff6b81",logo:"",link:"#",main:false},
{id:"2",name:"SHOCKIFY",status:"BACKUP",color:"#ff6b81",logo:"",link:"#",main:false}
];
let boxes=loadBoxes();
const $=id=>document.getElementById(id);
const login=$("login"),panel=$("panel"),password=$("password"),error=$("error"),boxesEl=$("boxes"),message=$("message");
function loadBoxes(){try{const s=localStorage.getItem("siteBoxes");if(s){const d=JSON.parse(s);if(Array.isArray(d))return d}}catch(e){}return JSON.parse(JSON.stringify(defaults))}
function saveLocal(){localStorage.setItem("siteBoxes",JSON.stringify(boxes))}
function doLogin(){if(password.value.trim()===PASSWORD){sessionStorage.setItem("adminLoggedIn","true");login.classList.add("hidden");panel.classList.remove("hidden");error.textContent="";render()}else{error.textContent="Incorrect password.";password.value="";password.focus()}}
$("loginBtn").addEventListener("click",doLogin);
password.addEventListener("keydown",e=>{if(e.key==="Enter")doLogin()});
if(sessionStorage.getItem("adminLoggedIn")==="true"){login.classList.add("hidden");panel.classList.remove("hidden");render()}
$("logout").addEventListener("click",()=>{sessionStorage.removeItem("adminLoggedIn");location.reload()});
$("add").addEventListener("click",()=>{boxes.push({id:String(Date.now()),name:"NEW BOX",status:"BACKUP",color:"#ff6b81",logo:"",link:"#",main:false});render()});
$("save").addEventListener("click",()=>{saveLocal();message.textContent="✓ Changes saved on this device.";message.className="success"});
function render(){boxesEl.innerHTML="";boxes.forEach((box,index)=>{const el=document.createElement("div");el.className="box";el.innerHTML=`<div class="boxhead"><b>${box.main?"MAIN BOX":"BACKUP BOX"}</b>${box.main?"":`<button class="delete" data-delete="${index}">DELETE</button>`}</div><label>Box Name<input data-field="name" data-index="${index}" value="${esc(box.name)}"></label><label>Status<input data-field="status" data-index="${index}" value="${esc(box.status)}"></label><label>Box Color<input type="color" data-field="color" data-index="${index}" value="${color(box.color)}"></label><label>Logo URL<input data-field="logo" data-index="${index}" value="${esc(box.logo)}" placeholder="https://example.com/logo.png"></label><label>Link<input data-field="link" data-index="${index}" value="${esc(box.link)}" placeholder="https://example.com"></label>`;boxesEl.appendChild(el)});boxesEl.querySelectorAll("[data-field]").forEach(i=>i.addEventListener("input",e=>{boxes[+e.target.dataset.index][e.target.dataset.field]=e.target.value;message.textContent=""}));boxesEl.querySelectorAll("[data-delete]").forEach(b=>b.addEventListener("click",()=>{boxes.splice(+b.dataset.delete,1);render()}))}
function esc(v){return String(v??"").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
function color(v){return /^#[0-9a-fA-F]{6}$/.test(v||"")?v:"#ff6b81"}
