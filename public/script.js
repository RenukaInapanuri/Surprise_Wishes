/* ---------- Config ---------- */
const herName = "Maggie"; 
const titleText = `🌸 Happy Birthday ${herName}! 🌸`;
const MAX_TRIES = 30;
const imagePrefix = "her";
const imageFolder = "./assets/";

/* ---------- DOM ---------- */
const titleEl = document.getElementById("title");
const revealBtn = document.getElementById("revealBtn");
const gallery = document.getElementById("gallery");
const wishSection = document.getElementById("wishSection");
const openHeartWrap = document.getElementById("openHeartWrap");
const openHeart = document.getElementById("openHeart");
const openHeartInline = document.getElementById("openHeartInline");
const hiddenLetter = document.getElementById("hiddenLetter");
const closeLetter = document.getElementById("closeLetter");
const submitWish = document.getElementById("submitWish");
const wishWall = document.getElementById("wishWall");
const likeBtn = document.getElementById("likeBtn");
const likeCountEl = document.getElementById("likeCount");
const bgMusic = document.getElementById("bgMusic");
const muteBtn = document.getElementById("muteBtn");

/* ---------- Title typing ---------- */
let idx = 0;
function typeTitle() { 
  if(idx < titleText.length){ 
    titleEl.innerHTML += titleText.charAt(idx++); 
    setTimeout(typeTitle,70); 
  } 
}
typeTitle();

/* ---------- Image Preload ---------- */
async function preloadAvailableImages() {
  const images = [];
  for(let i=1;i<=MAX_TRIES;i++){
    const filename = `${imagePrefix}${i}.jpg`;
    const ok = await loadImage(imageFolder + filename);
    if(ok) images.push(filename);
  }
  return images;
}
function loadImage(url){
  return new Promise(resolve=>{
    const img=new Image();
    img.onload=()=>resolve(true);
    img.onerror=()=>resolve(false);
    img.src=url;
  });
}

/* ---------- Photo cards ---------- */
function makePhotoCard(src, caption="") {
  const card = document.createElement("div");
  card.className = "photo-card";
  const img = document.createElement("img");
  img.src = imageFolder+src;
  img.alt = caption||src;
  const cap = document.createElement("div");
  cap.className = "photo-caption";
  cap.textContent = caption||"";
  card.appendChild(img);
  card.appendChild(cap);
  card.style.setProperty("--tilt",(Math.random()*12-6).toFixed(2)+"deg");
  return card;
}

/* ---------- Reveal Photos ---------- */
async function revealPhotosSequentially(files){
  gallery.innerHTML="";
  wishSection.classList.add("hidden");
  openHeartWrap.classList.add("hidden");
  openHeartInline.classList.add("hidden");

  for(let i=0;i<files.length;i++){
    const card = makePhotoCard(files[i],`Memory ${i+1}`);
    gallery.appendChild(card);
    await new Promise(r=>{ const img=card.querySelector("img"); if(img.complete) r(); else { img.onload=r; img.onerror=r; } });
    card.classList.add("visible");
    await new Promise(r=>setTimeout(r,960));
  }

  setTimeout(()=>{
    wishSection.classList.remove("hidden");
    openHeartWrap.classList.remove("hidden");
    openHeartInline.classList.remove("hidden");
    if(window.innerWidth<720) setTimeout(()=>wishSection.scrollIntoView({behavior:"smooth"}),300);
  },600);
}

/* ---------- Petals & Sparkles ---------- */
let petalTimer=null;
function startPetals(){ 
  if(petalTimer)return; 
  petalTimer=setInterval(()=>{
    const p=document.createElement("div"); 
    p.className="petal";
    p.innerText=["🐼","🐻","🧸","🦊","🐨","🐯"][Math.floor(Math.random()*6)];
    p.style.left=Math.random()*100+"vw"; 
    p.style.top="-6vh"; 
    p.style.fontSize=`${30+Math.random()*28}px`;
    document.body.appendChild(p); 
    const dur=4000+Math.random()*5000;
    p.animate([{transform:"translateY(0) rotate(0deg)",opacity:1},{transform:`translateY(${110+Math.random()*40}vh) rotate(${Math.random()*720-360}deg)`,opacity:0}],{duration:dur,easing:"linear"});
    setTimeout(()=>p.remove(),dur+80);
  },400); 
}

function startSparkles(){
  setInterval(()=>{
    const s=document.createElement("div"); 
    s.classList.add("cute"); 
    s.innerText="✨";
    s.style.left=Math.random()*100+"vw"; 
    s.style.fontSize=(1.5+Math.random()*2)+"rem"; 
    s.style.animationDuration=(5+Math.random()*8)+"s"; 
    s.style.opacity=0.8;
    document.getElementById("bg-gradient").appendChild(s);
    setTimeout(()=>s.remove(),7000);
  },2000);
}

/* ---------- Reveal Button ---------- */
revealBtn.addEventListener("click",async()=>{
  revealBtn.style.display="none";
  bgMusic.play().catch(()=>{ 
    document.body.addEventListener("click",()=>bgMusic.play(),{once:true}); 
  });
  if(window.confetti) confetti({particleCount:70,spread:60,origin:{y:0.4}});
  startPetals(); 
  startSparkles();
  const files = await preloadAvailableImages();
  if(files.length===0){
    gallery.innerHTML=`<div class="photo-card visible"><div style="height:220px;display:flex;align-items:center;justify-content:center;color:#c77">No photos found in assets (her1.jpg ...)</div></div>`;
    wishSection.classList.remove("hidden"); 
    return;
  }
  await revealPhotosSequentially(files);
});

/* ---------- Likes ---------- */
let likeCount=Number(localStorage.getItem("sw_like_count")||0);
likeCountEl.textContent=`${likeCount} ${likeCount===1?"Like":"Likes"}`;
likeBtn.addEventListener("click",e=>{
  likeCount++; 
  localStorage.setItem("sw_like_count",likeCount);
  likeCountEl.textContent=`${likeCount} ${likeCount===1?"Like":"Likes"}`;
});

/* ---------- Butterflies ---------- */
let lastButterfly=0;
window.addEventListener("mousemove",e=>{
  const now=Date.now(); 
  if(now-lastButterfly<120) return; 
  lastButterfly=now; 
  spawnButterfly(e.clientX,e.clientY);
});
function spawnButterfly(x,y){
  const b=document.createElement("div"); 
  b.className="butterfly"; 
  b.innerText="🦋"; 
  b.style.left=x+"px"; 
  b.style.top=y+"px"; 
  document.body.appendChild(b);
  const dx=Math.random()*240-120, dy=-(80+Math.random()*220), rot=Math.random()*90-45;
  b.animate([{transform:"translate(0,0) rotate(0deg)",opacity:1},{transform:`translate(${dx}px,${dy}px) rotate(${rot}deg)`,opacity:0}],{duration:1600+Math.random()*900,easing:"cubic-bezier(.2,.9,.2,1)"});
  setTimeout(()=>b.remove(),2400);
}

/* ---------- Hidden letter ---------- */
function showHiddenLetter(){ hiddenLetter.classList.add("show"); }
openHeart.addEventListener("click",()=>{ 
  openHeart.animate([{transform:"scale(1)"},{transform:"scale(1.35)",opacity:0}],{duration:580,easing:"ease-out"}); 
  setTimeout(showHiddenLetter,620); 
});
openHeartInline.addEventListener("click",()=>{ 
  openHeartInline.animate([{transform:"scale(1)"},{transform:"scale(1.35)",opacity:0}],{duration:580,easing:"ease-out"}); 
  setTimeout(showHiddenLetter,620); 
});
closeLetter.addEventListener("click",()=>hiddenLetter.classList.remove("show"));

/* ---------- Wish submission ---------- */
async function loadWishes() {
  try {
    const res = await fetch("/api/wishes");
    const wishes = await res.json();

    wishWall.innerHTML = "";
    wishes.forEach(w => {
      const d = document.createElement("div");
      d.className = "wish";
      d.innerHTML = `<span class="wish-name">${escapeHtml(w.name)}</span><span class="wish-message">${escapeHtml(w.message)}</span>`;
      wishWall.appendChild(d);
    });
  } catch (err) {
    console.error("Error loading wishes:", err);
  }
}

submitWish.addEventListener("click", async e=>{
  e.preventDefault();
  const name = (document.getElementById("visitorName").value || "Friend").trim();
  const text = (document.getElementById("visitorWish").value || "").trim();
  if(!text) return alert("Please write a wish ✨");

  try {
    const res = await fetch("/api/wishes", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({ name, message: text })
    });
    const data = await res.json();
    if(data.success){
      document.getElementById("visitorName").value="";
      document.getElementById("visitorWish").value="";
      await loadWishes();
    } else alert("❌ Failed to send wish — please try again.");
  } catch(err){
    console.error(err);
    alert("⚠️ Could not connect to server.");
  }
});

loadWishes();

/* ---------- Mute ---------- */
muteBtn.addEventListener("click",()=>{
  if(bgMusic.paused){
    bgMusic.play().catch(()=>{});
    muteBtn.textContent="🔊";
  }else{
    bgMusic.pause();
    muteBtn.textContent="🔈";
  }
});

/* ---------- Utils ---------- */
function escapeHtml(s){ 
  return String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;"); 
}
