// HEADER
const header = document.createElement("header");
header.textContent = "assigment";
header.style.cssText = `
background:brown;
color:white;
padding:19px;
font-size:26px;
text-align:center;
`;
document.body.appendChild(header);

// NAV
const nav = document.createElement("nav");
nav.style.cssText = `
background:#eee;
padding:11px;
text-align:center;
`;

function makeBtn(txt){
  const b=document.createElement("button");
  b.textContent=txt;
  b.style.cssText="margin:6px;padding:8px 15px;cursor:pointer;";
  return b;
}

const homeBtn=makeBtn("Home");
const aboutBtn=makeBtn("About");
const serviceBtn=makeBtn("Services");
const contactBtn=makeBtn("Contact");

nav.append(homeBtn,aboutBtn,serviceBtn,contactBtn);
document.body.appendChild(nav);

//  MAIN
const content=document.createElement("div");
content.style.cssText=`
margin:30px auto;
padding:26px;
width:75%;
border:3px solid #570855ff;
min-height:300px;
background:white;
`;
document.body.appendChild(content);

// HOME
function showHome(){
  content.innerHTML=`
  <ol>
    <li>about us</li>
    <li>services</li>
    <li>contacts</li>
  </ol>
  `;
}

// ABOUT
function showAbout(){
  content.innerHTML = `
     <img src="me.jpeg"width="200px" height="200px">

    <div style="
      display:flex;
      align-items:center;
      gap:21px;
    ">
      <div>
        <p><strong>Name:</strong> Maymuun Mohamed Osmaan</p>
        <p><strong>University:</strong> Jazeera</p>
        <p><strong>Skills:</strong>henna</p>
        <p><strong>Faculty:</strong> CS&IT</p>
        <p><strong>ID:</strong> 1500955</p>
        <p><strong>PHONE:</strong> 0612616516</p>
        <p><strong>Website:</strong> <a href="https://kaafihospitalfoundation.org" target="_blank">kaafihospitalfoundation.org</a></p>
      
  `;
}

// CONTACT
function showContact() {
  content.innerHTML = `
    <form style="display:flex; flex-direction:column; gap:20px; width:300px; margin:0 auto;">
      <input type="text" placeholder="Enter your name" style="padding:10px; border-radius:5px;">
      <input type="email" placeholder="Enter your Email" style="padding:10px; border-radius:5px;">
      <input type="phone" placeholder="Enter your phone" style="padding:10px; border-radius:5px;">
      <input type="location" placeholder="Enter your location" style="padding:10px; border-radius:5px;">
      <textarea placeholder="Your message" style="padding:10px; border-radius:3px; height:100px;"></textarea>
      <button style="padding:10px; background:#0f233e; color:white; border:none; border-radius:5px; cursor:pointer;">
        Send Message
      </button>
    </form>
  `;
}


// SERVICES 
function loadContent(page){

if(page==="Home"){showHome();}

else if(page==="About"){showAbout();}

else if(page==="Services"){
content.innerHTML=`

<h3>Chapter 7 Objects (16 Examples)</h3>
<div id="ch7btns"></div>
<div id="ch7out" style="border:1px solid #ccc;padding:10px;margin-top:10px;"></div>

<hr>

<h3>Chapter 8  DOM Examples</h3>
<p id="domText">Hello DOM</p>
<button onclick="changeText()">Change Text</button>

<p class="cls">Class One</p>
<p class="cls">Class Two</p>
<button onclick="changeClass()">Change Class</button>

<div id="createArea"></div>
<button onclick="createEl()">Create Element</button>
<button onclick="removeEl()">Remove Element</button>

<hr>

<h3>Chapter 9  Events</h3>
<div id="mouseBox" style="border:2px solid #aaa;padding:10px;">
Mouse Over Me
</div>
<p>Status: <span id="mouseStatus"></span></p>

<input id="keyInput" placeholder="Type here">
<p>Key: <span id="keyStatus"></span></p>

<input id="focusInput" placeholder="Focus here">
<p>Focus: <span id="focusStatus"></span></p>

<form id="demoForm">
<input placeholder="Name">
<button>Submit</button>
</form>
<p>Form: <span id="formStatus"></span></p>
`;

//// CHAPTER 7
const obj={name:"Maymuum",age:20};
const out=document.getElementById("ch7out");
const btns=document.getElementById("ch7btns");
function show(t){out.textContent=t;}

const ex7=[
{t:"1 Object Literal",f:()=>show(JSON.stringify(obj))},
{t:"2 Dot Access",f:()=>show(obj.name)},
{t:"3 Bracket Access",f:()=>show(obj["age"])},
{t:"4 Add Property",f:()=>{obj.country="Somalia";show(obj.country)}},
{t:"5 Modify Property",f:()=>{obj.age=20;show(obj.age)}},
{t:"6 Delete Property",f:()=>{delete obj.country;show(JSON.stringify(obj))}},
{t:"7 hasOwnProperty",f:()=>show(obj.hasOwnProperty("name"))},
{t:"8 for..in",f:()=>{let s="";for(let k in obj){s+=k+":"+obj[k]+" ";}show(s)}},
{t:"9 Object.keys",f:()=>show(Object.keys(obj))},
{t:"10 Object.values",f:()=>show(Object.values(obj))},
{t:"11 Object.entries",f:()=>show(JSON.stringify(Object.entries(obj)))},
{t:"12 Method",f:()=>{obj.say=function(){return "Hello "+this.name};show(obj.say())}},
{t:"13 Constructor",f:()=>{function P(n,a){this.name=n;this.age=a;}const p=new P("Sundus",23);show(p.name)}},
{t:"14 Prototype",f:()=>{function A(n){this.name=n;}A.prototype.hi=function(){return "Hi "+this.name};const a=new A("sundus");show(a.hi())}},
{t:"15 JSON → Object",f:()=>{const j=JSON.parse('{"x":9}');show(j.x)}},
{t:"16 Object → JSON",f:()=>show(JSON.stringify(obj))}
];

ex7.forEach(e=>{
const b=document.createElement("button");
b.textContent=e.t;
b.style.cssText="margin:4px;";
b.onclick=e.f;
btns.appendChild(b);
});

////CHAPTER 8
window.changeText=()=>document.getElementById("domText").textContent="DOM Changed";
window.changeClass=()=>document.querySelectorAll(".cls").forEach(p=>p.style.color="red");
window.createEl=()=>{
const d=document.createElement("p");
d.id="newEl";
d.textContent="New Element Created";
document.getElementById("createArea").appendChild(d);
};
window.removeEl=()=>{
const el=document.getElementById("newEl");
if(el) el.remove();
};

//// CHAPTER 9
const mouseBox=document.getElementById("mouseBox");
mouseBox.onmouseover=()=>document.getElementById("mouseStatus").textContent="Mouse Over";
mouseBox.onmouseout=()=>document.getElementById("mouseStatus").textContent="Mouse Out";

document.getElementById("keyInput").onkeyup=e=>{
document.getElementById("keyStatus").textContent=e.key;
};

const f=document.getElementById("focusInput");
f.onfocus=()=>document.getElementById("focusStatus").textContent="Focused";
f.onblur=()=>document.getElementById("focusStatus").textContent="Blurred";

document.getElementById("demoForm").onsubmit=e=>{
e.preventDefault();
document.getElementById("formStatus").textContent="Submitted";
};
}

else if(page==="Contact"){showContact();}
}

// NAV EVENTS
homeBtn.onclick=()=>loadContent("Home");
aboutBtn.onclick=()=>loadContent("About");
serviceBtn.onclick=()=>loadContent("Services");
contactBtn.onclick=()=>loadContent("Contact");

// FOOTER
const footer=document.createElement("footer");
footer.textContent="@copy 2026";
footer.style.cssText=`
margin-top:50px;
padding:19px;
background:brown;
color:white;
text-align:center;
`;
document.body.appendChild(footer);

// DEFAULT
showHome();