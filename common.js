document.addEventListener("DOMContentLoaded",()=>{
  let emoji="❤️";
  const c=document.body.classList;
  if(c.contains("rose"))emoji="🌹";
  if(c.contains("propose"))emoji="💍";
  if(c.contains("chocolate"))emoji="🍫";
  if(c.contains("teddy"))emoji="🧸";
  if(c.contains("promise"))emoji="🤞";
  if(c.contains("hug"))emoji="🫂";

  for(let i=0;i<20;i++)drop(emoji);

  const audio=document.getElementById("bgm");
  if(audio){
    function unmute(){
      audio.muted=false;
      audio.play();
      document.removeEventListener("click",unmute);
      document.removeEventListener("touchstart",unmute);
    }
    document.addEventListener("click",unmute);
    document.addEventListener("touchstart",unmute);
  }
});

function drop(e){
  const s=document.createElement("span");
  s.className="fall";
  s.innerText=e;
  s.style.left=Math.random()*100+"vw";
  s.style.fontSize=22+Math.random()*18+"px";
  s.style.animationDuration=6+Math.random()*4+"s";
  document.body.appendChild(s);
  setTimeout(()=>{s.remove();drop(e)},10000);
}
