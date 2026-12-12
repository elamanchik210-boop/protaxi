/* ProTaxi — скрипт сайта */

/* Микроразметка для поисковиков (schema.org) */
(function(){if(!/^https?:$/.test(location.protocol))return;
var d={"@context":"https://schema.org","@type":"WebSite","name":"ProTaxi","alternateName":["Про Такси","ProTaxi Бишкек"],"url":location.origin+"/","inLanguage":"ru"};
var t=document.createElement("script");t.type="application/ld+json";t.text=JSON.stringify(d);document.head.appendChild(t);})();

/* Логика сайта */
var WA="https://wa.me/996700235055?text=";
function $(i){return document.getElementById(i)}
var t="🔥 КОМИССИЯ ПАРКА 2,5% • МОМЕНТАЛЬНЫЕ ВЫПЛАТЫ 0% • БОНУС +200 СОМ ПРИ РЕГИСТРАЦИИ • ПОМОЩЬ С ЛИЦЕНЗИЕЙ • БИШКЕК 🔥 &nbsp; ";
$("tk").innerHTML=t.repeat(4);
function fl(e){var b=e.currentTarget;b.classList.add("flash");setTimeout(function(){b.classList.remove("flash")},260)}
document.querySelectorAll(".btn").forEach(function(b){b.addEventListener("click",fl)});
document.querySelectorAll(".wl").forEach(function(a){a.href=WA+encodeURIComponent(a.dataset.m);a.target="_blank";a.rel="noopener"});
function route(){var h=(location.hash||"#home").slice(1);if(!$("v-"+h))h="home";
["home","taxi","courier"].forEach(function(v){$("v-"+v).classList.toggle("on",v===h)});
if(h==="home"&&location.hash==="")window.scrollTo(0,0);else if(h!=="home")window.scrollTo(0,0);reveal()}
addEventListener("hashchange",route);
function reveal(){var els=document.querySelectorAll(".rv");
if(!("IntersectionObserver"in window)){els.forEach(function(e){e.classList.add("in")});return}
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.1});
els.forEach(function(e){io.observe(e)})}
function seg(id,cb){var box=$(id);box.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
box.querySelectorAll("button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");cb&&cb()})}
function on(id){var b=$(id).querySelector(".on");return b?b.textContent.replace(/^\S+\s/,function(m){return /[А-Яа-я]/.test(m)?m:""}):""}
var kind="taxi",rate={taxi:450,courier:300};
function calc(){var h=+$("hr").value,d=+$("dy").value;$("hv").textContent=h;$("dv").textContent=d;
var day=Math.round(h*rate[kind]*.975),f=function(n){return n.toLocaleString("ru-RU")+" сом"};
$("r1").textContent=f(day);$("r2").textContent=f(day*d);$("r3").textContent=f(Math.round(day*d*4.33))}
seg("cm",function(){kind=$("cm").querySelector(".on").dataset.k;calc()});
$("hr").oninput=calc;$("dy").oninput=calc;calc();
["Эконом","Комфорт","Комфорт+","Business","Elite","Минивэн","Минивэн Премиум","Электро","Межгород","Водитель","Помогите выбрать"].forEach(function(n){$("ts").add(new Option(n,n))});
seg("tf");seg("ct");
function go(){var u=this.id==="tw"?"Здравствуйте! Хочу подключиться к ProTaxi (Яндекс Про) как водитель такси.\nФормат: "+on("tf")+"\nТариф: "+$("ts").value+"\nХочу получить бонус +200 сом.":
"Здравствуйте! Хочу подключиться к ProTaxi (Яндекс Про) как курьер.\nФормат: "+on("ct")+"\nТариф: "+$("cs").value+"\nХочу получить бонус +200 сом.";
this.href=WA+encodeURIComponent(u);this.target="_blank";this.rel="noopener"}
$("tw").addEventListener("click",go);$("cw").addEventListener("click",go);
$("tw").addEventListener("pointerdown",go);$("cw").addEventListener("pointerdown",go);
route();
document.querySelectorAll(".gal button").forEach(function(b){b.addEventListener("click",function(){var l=$("lb");l.querySelector("img").src=b.querySelector("img").src;l.classList.add("on")})});
$("lb").addEventListener("click",function(){this.classList.remove("on")});
var SI=[["https://www.instagram.com/protaxi.kg/","Instagram",'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.500" cy="6.500" r=".6"/>'],["https://www.tiktok.com/@protaxikg","TikTok",'<path d="M15 3v10.500a4 4 0 1 1-4-4M15 3c.3 2.300 1.800 4 4.500 4.200"/>'],["https://www.youtube.com/channel/UCNyP4dzf6g3wVQORm6dRP9A","YouTube",'<rect x="2.500" y="5.500" width="19" height="13" rx="4"/><path d="M10 9.500v5l4.500-2.500z"/>'],["https://www.threads.com/@protaxi.kg","Threads",'<circle cx="12" cy="12" r="3.200"/><path d="M15.200 12v1.500a2.200 2.200 0 0 0 4.300 0V12a7.500 7.500 0 1 0-3 6"/>']];
document.querySelectorAll("[data-s]").forEach(function(b){b.innerHTML=SI.map(function(i){return '<a href="'+i[0]+'" target="_blank" rel="noopener" aria-label="'+i[1]+'" title="'+i[1]+'"><svg viewBox="0 0 24 24">'+i[2]+'</svg></a>'}).join("")});
