const pages=[...document.querySelectorAll('.slide')];
let current=Math.max(0,Math.min(pages.length-1,(parseInt(location.hash.slice(2))||1)-1)), all=false;
const jump=document.getElementById('jump');
pages.forEach((p,i)=>{let o=document.createElement('option');o.value=i;o.textContent=(i+1)+'. '+p.querySelector('h1').textContent;jump.appendChild(o)});
function show(){pages.forEach((p,i)=>p.hidden=!all&&i!==current);jump.value=current;document.getElementById('prev').disabled=current===0;document.getElementById('next').disabled=current===pages.length-1;document.getElementById('bar').style.width=((current+1)/pages.length*100)+'%';document.body.classList.toggle('all',all);document.getElementById('view').textContent=all?'逐页投屏':'连续阅读';}
function go(i){current=Math.max(0,Math.min(pages.length-1,i));history.replaceState(null,'','#p'+(current+1));show();}
document.getElementById('prev').onclick=()=>go(current-1);
document.getElementById('next').onclick=()=>go(current+1);
jump.onchange=()=>go(Number(jump.value));
document.getElementById('view').onclick=()=>{all=!all;show()};
document.getElementById('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch(e){alert('当前浏览器不支持全屏，可用浏览器全屏功能。')}};
document.getElementById('print').onclick=()=>window.print();
document.addEventListener('keydown',e=>{if(['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName)||all)return;if(e.key==='ArrowRight'){e.preventDefault();go(current+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(current-1)}});
show();
