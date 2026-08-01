/* ===================================
   Friendship Day V2
=================================== */

const loadingScreen=document.getElementById("loadingScreen");

const welcomeScreen=document.getElementById("welcomeScreen");

const teddyIntro=document.getElementById("teddyIntro");

const envelopeScene=document.getElementById("envelopeScene");

const letterScene=document.getElementById("letterScene");

const reasonScene=document.getElementById("reasonScene");

const giftScene=document.getElementById("giftScene");

const finalScene=document.getElementById("finalScene");

const tapStart=document.getElementById("tapStart");

const goEnvelope=document.getElementById("goEnvelope");

const openLetter=document.getElementById("openLetter");

const nextReason=document.getElementById("nextReason");

const giftBtn=document.getElementById("giftBtn");

const openGift=document.getElementById("openGift");

const restart=document.getElementById("restart");

/* ==========================
   Scene Change Function
========================== */

function changeScene(hide,show){

hide.classList.remove("active");

hide.classList.add("hidden");

show.classList.remove("hidden");

show.classList.add("active");

show.classList.add("fadeIn");

}

/* ==========================
   Loading
========================== */

setTimeout(()=>{

changeScene(loadingScreen,welcomeScreen);

},2500);

/* ==========================
   Welcome → Teddy
========================== */

tapStart.addEventListener("click",()=>{

changeScene(welcomeScreen,teddyIntro);

});
/* ==========================
   Teddy → Envelope
========================== */

goEnvelope.addEventListener("click",()=>{

changeScene(teddyIntro,envelopeScene);

});

/* ==========================
   Envelope → Letter
========================== */

openLetter.addEventListener("click",()=>{

changeScene(envelopeScene,letterScene);

});

/* ==========================
   Letter → Reasons
========================== */

nextReason.addEventListener("click",()=>{

changeScene(letterScene,reasonScene);

});

/* ==========================
   Reasons → Gift
========================== */

giftBtn.addEventListener("click",()=>{

changeScene(reasonScene,giftScene);

});

/* ==========================
   Gift → Final
========================== */

openGift.addEventListener("click",()=>{

changeScene(giftScene,finalScene);

});

/* ==========================
   Restart
========================== */

restart.addEventListener("click",()=>{

changeScene(finalScene,welcomeScreen);

});
/* ========= Cute Hearts ========= */

document.addEventListener("click",(e)=>{

const heart=document.createElement("div");

heart.innerHTML="💖";

heart.style.position="fixed";
heart.style.left=e.clientX+"px";
heart.style.top=e.clientY+"px";
heart.style.fontSize="24px";
heart.style.pointerEvents="none";
heart.style.zIndex="9999";
heart.style.transition="all .8s ease";

document.body.appendChild(heart);

setTimeout(()=>{

heart.style.transform="translateY(-80px) scale(1.8)";
heart.style.opacity="0";

},20);

setTimeout(()=>{

heart.remove();

},900);

});

/* ========= Teddy Click ========= */

const teddy=document.getElementById("teddy");

if(teddy){

teddy.onclick=()=>{

teddy.animate([

{transform:"scale(1) rotate(0deg)"},

{transform:"scale(1.1) rotate(-6deg)"},

{transform:"scale(1)"}

],{

duration:450

});

};

}

/* ========= Auto Fade ========= */

document.querySelectorAll(".scene").forEach(scene=>{

scene.classList.add("fadeIn");

});