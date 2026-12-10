const roles=["PHP Laravel Developer","Full Stack Developer","React.js Developer"];
const el=document.getElementById("type");let r=0,i=0,del=false;
(function tick(){const w=roles[r];el.textContent=w.slice(0,i);
 if(!del&&i<w.length)i++;else if(!del){del=true;return setTimeout(tick,1600)}
 else if(i>0)i--;else{del=false;r=(r+1)%roles.length}
 setTimeout(tick,del?35:70)})();
document.querySelectorAll(".board p").forEach((n,k)=>n.style.setProperty("--r",`${(k%2?1:-1)*(1+k%3)}deg`));
const count=b=>{const n=+b.dataset.n,t0=performance.now();
 (function f(t){const p=Math.min((t-t0)/1200,1);b.textContent=Math.round(n*p)+(p===1?"+":"");if(p<1)requestAnimationFrame(f)})(t0)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add("in");
 e.target.querySelectorAll("[data-n]").forEach(count);io.unobserve(e.target)}),{threshold:.2});
document.querySelectorAll("main section, footer").forEach(s=>{s.classList.add("reveal");io.observe(s)});
document.querySelectorAll(".projects article").forEach(a=>{
 a.addEventListener("mousemove",e=>{const b=a.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;
  a.style.transform=`perspective(600px) rotateX(${-y*6}deg) rotateY(${x*6}deg)`});
 a.addEventListener("mouseleave",()=>a.style.transform="")});
// v2: letter drop, sticky-note order, scroll-drawn timeline
const h1=document.querySelector("h1");const txt=h1.textContent;h1.setAttribute("aria-label",txt);
h1.innerHTML=[...txt].map((c,k)=>`<span class="char" aria-hidden="true" style="--i:${k}">${c}</span>`).join("");
document.querySelectorAll(".board p").forEach((n,k)=>n.style.setProperty("--k",k));
const tl=document.querySelector(".timeline"),items=tl.querySelectorAll("li");
const onScroll=()=>{const b=tl.getBoundingClientRect(),m=innerHeight*.6;
 tl.style.setProperty("--p",Math.max(0,Math.min(1,(m-b.top)/b.height)));
 items.forEach(li=>li.classList.toggle("hit",li.getBoundingClientRect().top<m))};
addEventListener("scroll",onScroll,{passive:true});onScroll();
