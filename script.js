// ===== Typing Animation =====

const words=[

"Cyber Security",

"Future Software Engineer",

"AI Enthusiast",

"Full Stack Developer",

"Creative Programmer"

];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function type(){

    const current = words[wordIndex];

    if(!deleting){

        typing.textContent = current.substring(0,charIndex++);

        if(charIndex>current.length){

            deleting=true;

            setTimeout(type,1500);

            return;

        }

    }else{

        typing.textContent=current.substring(0,charIndex--);

        if(charIndex<0){

            deleting=false;

            wordIndex++;

            if(wordIndex>=words.length){

                wordIndex=0;

            }

        }

    }

    setTimeout(type,deleting?45:90);

}

type();



/* ========= CYBER STORM V2 ========= */

const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const symbols = [
"ACCESS",
"LOGIN",
"ROOT",
"ADMIN",
"SECURE",
"SIFAT",
"AI",
"SYS",
"ENCRYPT",
"0","1","@","#","$","%"
];

const streams = [];

const total = Math.floor(canvas.width / 70);

for(let i=0;i<total;i++){

streams.push({

x:i*70,

y:Math.random()*-1200,

speed:2+Math.random()*4,

size:18+Math.random()*18,

text:symbols[Math.floor(Math.random()*symbols.length)]

});

}

function animate(){

ctx.fillStyle="rgba(0,0,0,.08)";
ctx.fillRect(0,0,canvas.width,canvas.height);

streams.forEach(stream=>{

ctx.font=`${stream.size}px monospace`;

ctx.shadowBlur=20;
ctx.shadowColor="#00ff99";

const colors=["#00ff99","#00ffff","#ffffff"];

ctx.fillStyle=colors[Math.floor(Math.random()*colors.length)];

ctx.fillText(stream.text,stream.x,stream.y);

stream.y+=stream.speed;

if(stream.y>canvas.height+100){

stream.y=-200;

stream.text=symbols[Math.floor(Math.random()*symbols.length)];

stream.size=18+Math.random()*18;

}

});

requestAnimationFrame(animate);

}

animate();

window.addEventListener("resize",()=>{

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

});



function updateClock() {

    const now = new Date();

    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    const ampm = hours >= 12 ? "PM" : "AM";

    hours = hours % 12;
    if (hours === 0) hours = 12;

    hours = String(hours).padStart(2, "0");

    document.getElementById("clock").innerHTML =
        `${hours}:${minutes}:${seconds} ${ampm}`;
}

setInterval(updateClock, 1000);
updateClock();
function updateClock() {

    const now = new Date();

    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    const ampm = hours >= 12 ? "PM" : "AM";

    hours = hours % 12;
    if (hours === 0) hours = 12;

    hours = String(hours).padStart(2, "0");

    document.getElementById("clock").innerHTML =
        `${hours}:${minutes}:${seconds} ${ampm}`;

    const options = {
    day: "2-digit",
    month: "long",
    year: "numeric"
};

const date = now.toLocaleDateString("en-GB", options).toUpperCase();

document.getElementById("date").innerHTML = date;
}

setInterval(updateClock, 1000);
updateClock();
// ===== Hacker Terminal =====

const terminalLines = [

"> Initializing Security Protocol...",

"> Checking Identity...",

"> Access Granted",

"> Encryption: ACTIVE",

"> Location: DHAKA, BD",

"> Status: ONLINE"

];

const terminal = document.getElementById("terminalText");

let terminalIndex = 0;

function terminalTyping(){

if(terminalIndex < terminalLines.length){

terminal.innerHTML += terminalLines[terminalIndex] + "<br>";

terminalIndex++;

setTimeout(terminalTyping,800);

}

}

setTimeout(terminalTyping,1000);
// Hacker Skills Animation

const bars=document.querySelectorAll(".skill-fill");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.width=entry.target.classList.contains("html")?"95%":
entry.target.classList.contains("css")?"90%":
entry.target.classList.contains("js")?"82%":
entry.target.classList.contains("cyber")?"85%":"80%";

}

});

});

bars.forEach(bar=>{

bar.style.width="0";

observer.observe(bar);

});
/*=========================
 Cyber Boot Sequence
=========================*/

const bootText = document.getElementById("boot-text");

const bootLines = [
"> Initializing System...",
"> Checking Security...",
"> Establishing Secure Connection...",
"> Access Granted",
"> Welcome, SIFAT"
];

let i = 0;

function bootSequence(){

if(i < bootLines.length){

bootText.innerHTML += bootLines[i] + "<br>";

i++;

setTimeout(bootSequence,600);

}else{

setTimeout(()=>{

document.getElementById("boot-screen").style.opacity="0";

setTimeout(()=>{

document.getElementById("boot-screen").style.display="none";

},1000);

},1200);

}

}

// bootSequence();
/*=========================
  Cyber Effects
=========================*/

const flash = document.getElementById("flash");
const systemMessage = document.getElementById("system-message");

function cyberFlash(){

flash.classList.add("flash-active");

setTimeout(()=>{

flash.classList.remove("flash-active");

},200);

}

function showSystemMessage(){

const messages=[

"ACCESS GRANTED",

"CONNECTION SECURE",

"ENCRYPTION ACTIVE",

"SYSTEM ONLINE",

"WELCOME SIFAT"

];

systemMessage.innerHTML=
messages[Math.floor(Math.random()*messages.length)];

systemMessage.classList.add("show-message");

setTimeout(()=>{

systemMessage.classList.remove("show-message");

},3000);

}

setInterval(()=>{

if(Math.random()>.55){

cyberFlash();

showSystemMessage();

}

},12000);
const welcome = document.getElementById("welcome-screen");
const boot = document.getElementById("boot-screen");
const music = document.getElementById("bgMusic");

document.getElementById("musicEnter").onclick = () => {

    music.play();

    welcome.style.display = "none";
    boot.style.display = "flex";

    bootSequence();

};

document.getElementById("silentEnter").onclick = () => {

    welcome.style.display = "none";
    boot.style.display = "flex";

    bootSequence();

};

