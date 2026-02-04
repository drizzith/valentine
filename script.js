
const GIFS = {
  default: "assets/mocha-bear-hearts.gif",
  pleading: "assets/mocha-bear-hearts.gif",
  success: "assets/mocha-bear-hearts.gif"
};

const bearGif = document.getElementById("bearGif");
const question = document.getElementById("question");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const btnRow = document.getElementById("btnRow");
const fxLayer = document.getElementById("fxLayer");

let noClicks = 0;

const NO_TEXTS = [
  "Are you sure?",
  "Really sure?",
  "Think again 🥺",
  "Last chance 😭",
  "Pleaseee 😭",
  "Okay… but are you SUPER sure?"
];

function setGif(key){
  const src = GIFS[key] || GIFS.default;
  bearGif.src = src;
}

bearGif.addEventListener("error", () => {
  bearGif.alt = "GIF not found (update the file path in script.js)";
});

function clamp(n, min, max){ return Math.max(min, Math.min(max, n)); }

function wiggleNoButton(){
  noBtn.classList.remove("shake");

  void noBtn.offsetWidth;
  noBtn.classList.add("shake");

  const x = (Math.random() * 70) - 35; 
  const y = (Math.random() * 18) - 9;  
  noBtn.style.translate = `${x}px ${y}px`;
}

function scaleButtons(){
  const yesScale = clamp(1 + noClicks * 0.14, 1, 2.2);
  const noScale  = clamp(1 - noClicks * 0.08, 0.65, 1);

  yesBtn.style.transform = `scale(${yesScale})`;
  noBtn.style.transform  = `scale(${noScale})`;
}

function updateNoText(){
  const idx = Math.min(noClicks, NO_TEXTS.length - 1);
  noBtn.textContent = NO_TEXTS[idx];
}

function spawnHearts(count = 18){
  const hearts = ["💗","💖","💘","💝","💞"];
  for(let i=0;i<count;i++){
    const el = document.createElement("div");
    el.className = "heart";
    el.textContent = hearts[Math.floor(Math.random() * hearts.length)];

    const left = Math.random() * 100; 
    const duration = 1.8 + Math.random() * 1.8; 
    const delay = Math.random() * 0.35; 
    const size = 14 + Math.random() * 14; 

    el.style.left = `${left}vw`;
    el.style.fontSize = `${size}px`;
    el.style.animationDuration = `${duration}s`;
    el.style.animationDelay = `${delay}s`;
    el.style.animationName = "fall";

    fxLayer.appendChild(el);
    setTimeout(() => el.remove(), (duration + delay) * 1000 + 200);
  }
}

function onYes(){
  question.textContent = "Yay!! 💖 See you on Valentine’s!";
  setGif("success");

 
  btnRow.innerHTML = "";


  spawnHearts(28);
}

function onNo(){
  noClicks++;

  if(noClicks === 1){
    setGif("pleading");
  }

  updateNoText();
  wiggleNoButton();
  scaleButtons();

  if(noClicks >= 7){
    onYes();
  }
}

yesBtn.addEventListener("click", onYes);
noBtn.addEventListener("click", onNo);

setGif("default");
