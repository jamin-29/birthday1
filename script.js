/* ================= PERSONALIZE ================= */
const CONFIG={
  password:"february27",
  relationshipStart:"2026-02-27T08:45:00",
  reasons:[
    ["01","Your Smile","Your smile can turn even an ordinary day into something beautiful."],
    ["02","Your Kind Heart","I love how naturally you care about the people around you."],
    ["03","You Make Me Laugh","Some of my favorite moments are the ones where we're laughing together."],
    ["04","Your Little Habits","Even the tiny things you do have become some of my favorite things."],
    ["05","Your Strength","You inspire me with how you keep going, even when things get difficult."],
    ["06","Your Patience","Thank you for understanding me and staying beside me."],
    ["07","Your Hugs","There are few places in the world that feel as safe as your arms."],
    ["08","Simply You","I don't need a complicated reason. I love you because you're you."]
  ]
};

function setupLock(){
  const input=document.getElementById("passwordInput"), btn=document.getElementById("unlockBtn"), err=document.getElementById("passwordError");
  if(!input||!btn)return;
  function unlock(){
    if(input.value.trim().toLowerCase()===CONFIG.password.toLowerCase()){
      sessionStorage.setItem("birthdayUnlocked","yes");
      window.location.href="home.html";
    }else{
      err.textContent="That's not the right password. Try again, love. ❤️";
      input.animate([{transform:"translateX(0)"},{transform:"translateX(-7px)"},{transform:"translateX(7px)"},{transform:"translateX(0)"}],{duration:250});
    }
  }
  btn.addEventListener("click",unlock); input.addEventListener("keydown",e=>{if(e.key==="Enter")unlock()});
}
function startHearts(){
  setInterval(()=>{
    const c=document.getElementById("hearts"); if(!c)return;
    const h=document.createElement("span");h.className="heart";h.textContent=Math.random()>.5?"♥":"♡";
    h.style.left=Math.random()*100+"%";h.style.fontSize=12+Math.random()*18+"px";h.style.animationDuration=5+Math.random()*7+"s";
    h.style.color=["#d85d83","#8f294d","#d39a50","#b85a78"][Math.floor(Math.random()*4)];
    c.appendChild(h);setTimeout(()=>h.remove(),13000);
  },1100);
}
function setupMusic(){
  const b=document.getElementById("musicBtn"),a=document.getElementById("bgMusic");if(!b||!a)return;
  let playing=false;b.addEventListener("click",async()=>{try{if(playing){a.pause();playing=false;b.textContent="♪ Music"}else{await a.play();playing=true;b.textContent="❚❚ Pause"}}catch{b.textContent="Add music file";setTimeout(()=>b.textContent="♪ Music",1800)}});
}
function revealOnLoad(){document.querySelectorAll(".reveal").forEach((x,i)=>setTimeout(()=>x.classList.add("visible"),180+i*150))}
function setupEnvelope(){
  const e=document.getElementById("envelope"),c=document.getElementById("letterContent");if(!e)return;
  e.addEventListener("click",()=>{e.classList.toggle("open");if(e.classList.contains("open"))setTimeout(()=>c.classList.add("show"),600)});
}
function renderReasons(){
  const grid=document.getElementById("reasonsGrid");if(!grid)return;
  CONFIG.reasons.forEach(([n,t,p])=>{const c=document.createElement("article");c.className="reason";c.innerHTML=`<div class="number">${n}</div><h3>${t}</h3><p>${p}</p>`;grid.appendChild(c)});
}
function monthDiff(s,e){let m=(e.getFullYear()-s.getFullYear())*12+e.getMonth()-s.getMonth();if(e.getDate()<s.getDate())m--;return Math.max(0,m)}
function updateCounter(){
  const start=new Date(CONFIG.relationshipStart),now=new Date();if(!document.getElementById("months")||Number.isNaN(start.getTime())||start>now)return;
  const months=monthDiff(start,now),anchor=new Date(start);anchor.setMonth(anchor.getMonth()+months);let r=Math.max(0,now-anchor);
  const d=86400000,h=3600000,m=60000,days=Math.floor(r/d);r%=d,hours=Math.floor(r/h);r%=h,minutes=Math.floor(r/m);r%=m,seconds=Math.floor(r/1000);
  document.getElementById("months").textContent=months;document.getElementById("days").textContent=days;document.getElementById("hours").textContent=hours;document.getElementById("minutes").textContent=minutes;document.getElementById("seconds").textContent=seconds;
}
function setupGift(){
  const gift=document.getElementById("gift"),msg=document.getElementById("finalMessage"),prompt=document.getElementById("giftPrompt");if(!gift)return;
  gift.addEventListener("click",()=>{gift.style.display="none";prompt.style.display="none";msg.classList.add("show");burstConfetti(120)});
  document.getElementById("confettiBtn").addEventListener("click",()=>burstConfetti(180));
}
function burstConfetti(amount){
  const s=["❤","♡","✦","✧","♥","✿"];for(let i=0;i<amount;i++){const e=document.createElement("span");e.textContent=s[Math.floor(Math.random()*s.length)];e.style.position="fixed";e.style.left=50+(Math.random()-.5)*30+"%";e.style.top=48+(Math.random()-.5)*15+"%";e.style.zIndex=100;e.style.fontSize=12+Math.random()*18+"px";document.body.appendChild(e);const x=(Math.random()-.5)*innerWidth*1.1,y=-100-Math.random()*innerHeight;e.animate([{transform:"translate(0,0) scale(1)",opacity:1},{transform:`translate(${x}px,${y}px) rotate(${Math.random()*720-360}deg) scale(.5)`,opacity:0}],{duration:1200+Math.random()*1600,easing:"cubic-bezier(.2,.8,.3,1)"}).onfinish=()=>e.remove()}}
