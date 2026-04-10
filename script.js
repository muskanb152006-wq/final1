function login(){
  let pass = document.getElementById("pass").value;

  if(pass == "1201"){
    window.location.href = "home.html";
  } else {
    alert("Wrong password 😢");
  }
}

/* 💖 COUNTDOWN */
function startCountdown(){
  let target = new Date("July 12, 2026 00:00:00").getTime();

  setInterval(()=>{
    let now = new Date().getTime();
    let gap = target - now;

    let d = Math.floor(gap/(1000*60*60*24));
    let h = Math.floor((gap%(1000*60*60*24))/(1000*60*60));
    let m = Math.floor((gap%(1000*60*60))/(1000*60));
    let s = Math.floor((gap%(1000*60))/1000);

    document.getElementById("countdown").innerText =
      d+"d "+h+"h "+m+"m "+s+"s 💖";
  },1000);
}

/* 💖 LOVE BUTTON */
function yesLove(){
  document.getElementById("loveText").innerText =
  "I knew it 😭💖 I love you too!!";
}

/* 😏 NO BUTTON MOVE */
function moveNo(){
  let btn = document.getElementById("noBtn");
  btn.style.position = "relative";
  btn.style.top = Math.random()*200 + "px";
  btn.style.left = Math.random()*200 + "px";
}

/* 😏 QUIZ */
function checkQuiz(){
  let a1 = q1.value.toLowerCase();
  let a2 = q2.value.toLowerCase();

  if(a1.includes("nov") && a2.includes("love")){
    result.innerText = "Correct 😭💖";
  } else {
    result.innerText = "Wrong 😤";
  }
}

/* 💖 HEARTS */
function startHearts(){
  setInterval(()=>{
    let h = document.createElement("div");
    h.innerHTML = "💖";
    h.style.position = "fixed";
    h.style.left = Math.random()*100 + "vw";
    h.style.top = "100vh";
    h.style.fontSize = Math.random()*20 + 10 + "px";
    h.style.animation = "floatUp 5s linear";

    document.body.appendChild(h);

    setTimeout(()=>h.remove(),5000);
  },300);
}