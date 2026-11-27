"use strict";
const SPHERES = [
  {id:"med", name:"Медицинские учреждения"},
  {id:"kids", name:"Детские учреждения"},
  {id:"pool", name:"Химия для бассейна"},
  {id:"beauty", name:"Красота и здоровье"},
  {id:"home", name:"Бытовая химия"},
  {id:"pro", name:"Профессиональная химия"},
  {id:"food", name:"Пищевая промышленность"},
  {id:"vet", name:"Ветеринария"}
];
const ICON = {
  med:'<path d="M12 8v8M8 12h8"/><rect x="3.5" y="3.5" width="17" height="17" rx="5"/>',
  kids:'<circle cx="12" cy="12" r="8.5"/><path d="M9 10v.5M15 10v.5M8.8 14.2c1.8 2 4.6 2 6.4 0"/>',
  pool:'<path d="M3 16c2 0 2-1.6 4.5-1.6S10 16 12 16s2.5-1.6 4.5-1.6S19 16 21 16M3 20c2 0 2-1.6 4.5-1.6S10 20 12 20s2.5-1.6 4.5-1.6S19 20 21 20M8 13V6a2 2 0 0 1 4 0"/>',
  beauty:'<path d="M11 4l1.8 5.2L18 11l-5.2 1.8L11 18l-1.8-5.2L4 11l5.2-1.8z"/><path d="M19 16v4M17 18h4"/>',
  home:'<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/><path d="M10 21v-6h4v6"/>',
  pro:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3M7.5 15h9"/>',
  food:'<path d="M7 3v7a2 2 0 0 0 2 2v9M11 3v7a2 2 0 0 1-2 2M17 3c-2 1.2-3 4-3 7h3v11"/>',
  vet:'<circle cx="6.5" cy="10.5" r="1.7"/><circle cx="11" cy="6.8" r="1.7"/><circle cx="16.5" cy="9" r="1.7"/><path d="M11.5 12c-3 0-5.5 3-5.5 5.2 0 2 2 2.6 5 2.6s5.5-.6 5.5-2.6c0-2.2-2-5.2-5-5.2z"/>'
};
const svgIcon = id => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[id]}</svg>`;
const FORMS = ["Концентрат","Готовый раствор","Таблетки","Гель","Порошок"];
const BASES = ["Спирт","ЧАС","Гуанидин","Хлор","Кислород"];
const P = [
  ["Деза-Эксперт Концентрат","med","Концентрат","ЧАС","1 л, 5 л","#0b4f9c","Концентрированное средство для дезинфекции поверхностей, инструментов и оборудования в медицинских организациях."],
  ["Антисептик-Спрей для рук","med","Готовый раствор","Спирт","100 мл, 500 мл","#0b7a82","Кожный антисептик на основе спирта для гигиенической обработки рук персонала."],
  ["Септо-Гель","med","Гель","Спирт","50 мл, 500 мл","#1b7fb8","Гель-антисептик с увлажняющими добавками. Не сушит кожу."],
  ["Хлор-Таб 300","med","Таблетки","Хлор","300 таб.","#2a9d4a","Хлорсодержащие таблетки для дезинфекции помещений, санитарной техники, обеззараживания отходов."],
  ["Кидс-Сейф","kids","Готовый раствор","ЧАС","1 л, 5 л","#e8782a","Безопасное средство для обработки игрушек и поверхностей в детских садах и школах. Без запаха."],
  ["Кидс-Гель для рук","kids","Гель","Спирт","250 мл","#d9486f","Мягкий антисептический гель для детских коллективов."],
  ["Аква-Хлор Гранулы","pool","Порошок","Хлор","5 кг, 25 кг","#1b9bd1","Быстрорастворимые гранулы для шоковой и поддерживающей хлорации воды бассейна."],
  ["Аква-Оксиген","pool","Таблетки","Кислород","1 кг","#3aa9c9","Бесхлорная дезинфекция воды на основе активного кислорода."],
  ["Бьюти-Деза","beauty","Готовый раствор","Спирт","500 мл, 1 л","#a355bd","Для обработки маникюрных, парикмахерских и косметологических инструментов и поверхностей."],
  ["Бьюти-Септ Концентрат","beauty","Концентрат","ЧАС","1 л","#7e47b5","Концентрат для холодной стерилизации инструментов в салонах красоты."],
  ["Эко-Чисто Универсал","home","Готовый раствор","ЧАС","750 мл","#3fae6a","Универсальное моющее и дезинфицирующее средство для дома."],
  ["Санитар Гель","home","Гель","Хлор","1 л","#7aa62a","Гель для санузлов с дезинфицирующим эффектом."],
  ["Про-Деза Универсал","pro","Концентрат","Гуанидин","5 л, 20 л","#0c2340","Профессиональный концентрат для клининговых компаний и управляющих организаций."],
  ["Про-Клин Порошок","pro","Порошок","Кислород","5 кг","#17496f","Кислородный отбеливающий и дезинфицирующий порошок для профессионального применения."],
  ["Фуд-Сейф","food","Концентрат","ЧАС","5 л, 20 л","#d19a14","Для обработки оборудования и поверхностей на предприятиях пищевой промышленности и общепита."],
  ["Вет-Деза","vet","Концентрат","Гуанидин","5 л","#9a4f2c","Дезинфекция животноводческих помещений, ветеринарных клиник и транспорта."]
].map((p,i)=>({id:i+1,name:p[0],sphere:p[1],form:p[2],base:p[3],vol:p[4],color:p[5],desc:p[6]}));

const $ = s=>document.querySelector(s);
const sph = id=>SPHERES.find(s=>s.id===id);
let uid=0;
function bottle(c){
  const g="b"+(++uid);
  return `<svg viewBox="0 0 140 280" aria-hidden="true"><defs>
  <linearGradient id="${g}s" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".22" stop-color="#fff" stop-opacity=".05"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
  <linearGradient id="${g}c" x1="0" x2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity=".78"/></linearGradient></defs>
  <rect x="50" y="4" width="40" height="30" rx="7" fill="url(#${g}c)"/>
  <path d="M54 10v20M60 10v20M66 10v20M72 10v20M78 10v20M84 10v20" stroke="#000" stroke-opacity=".14" stroke-width="1.4"/>
  <rect x="55" y="32" width="30" height="14" fill="#e3ebf3"/>
  <path d="M34 72Q34 48 56 46H84Q106 48 106 72V250Q106 268 88 268H52Q34 268 34 250Z" fill="#f4f8fb" stroke="#c6d3e1" stroke-width="1.2"/>
  <path d="M34 110H106V222H34Z" fill="#fff"/>
  <path d="M34 110H106V128H34Z" fill="url(#${g}c)"/>
  <path d="M34 214H106V222H34Z" fill="url(#${g}c)"/>
  <text x="70" y="156" text-anchor="middle" font-family="Manrope,Arial,sans-serif" font-weight="800" font-size="15" fill="#0a1220" letter-spacing="-.5">K-DEZ</text>
  <rect x="48" y="166" width="44" height="3" rx="1.5" fill="#0a1220" opacity=".16"/>
  <rect x="54" y="175" width="32" height="3" rx="1.5" fill="#0a1220" opacity=".1"/>
  <circle cx="70" cy="198" r="7" fill="none" stroke="${c}" stroke-width="2"/><path d="M70 193v10M65 198h10" stroke="${c}" stroke-width="2" stroke-linecap="round"/>
  <path d="M34 72Q34 48 56 46H84Q106 48 106 72V250Q106 268 88 268H52Q34 268 34 250Z" fill="url(#${g}s)"/></svg>`;
}
const CHECK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("show"),2800)}
function card(p){return `<a class="card" href="#/product/${p.id}"><div class="pic">${bottle(p.color)}</div><div class="body"><span class="tag">${p.form}</span><h3>${p.name}</h3><p>${sph(p.sphere).name} · ${p.base}</p><span class="more">Подробнее <i>→</i></span></div></a>`}
function head(eb,h,p,link){return `<div class="sec-h"><div><span class="eyebrow"><i></i>${eb}</span><h2>${h}</h2>${p?`<p>${p}</p>`:""}</div>${link||""}</div>`}
function leadForm(btn){return `<form class="f" onsubmit="return App.send(event)"><input required name="n" placeholder="Ваше имя" autocomplete="name"><input required name="t" type="tel" placeholder="Телефон" autocomplete="tel"><textarea name="m" rows="2" placeholder="Комментарий (необязательно)"></textarea><button class="btn">${btn}</button></form>`}

const V = {
home(){
  return `<section class="hero"><div class="wrap hero-g"><div class="copy">
    <span class="eyebrow"><i></i>ГК «Континент» · 30+ лет производства</span>
    <h1>Профессиональная <em>дезинфекция</em></h1>
    <p class="sub">Производим дезинфицирующие средства и бытовую химию более 30 лет. Продукция соответствует требованиям надзорных органов РФ и ЕС.</p>
    <div class="cta"><a class="btn" href="#/catalog">Перейти в каталог</a><a class="btn line" href="#/stm">Контрактное производство</a></div>
    <div class="trust"><span>${CHECK}Нормы РФ и ЕС</span><span>${CHECK}Собственная лаборатория</span><span>${CHECK}СТМ более 25 лет</span></div>
    </div><div class="stage"><div class="orb"></div><div class="bt">${bottle("#0b4f9c")}</div><div class="bt">${bottle("#0b7a82")}</div><div class="bt">${bottle("#e8782a")}</div></div></div></section>
  <section class="s"><div class="wrap">${head("Каталог","Решения для каждой сферы","Подберите средство для вашей задачи — от медицинских учреждений до бассейнов и пищевых производств.",'<a class="lnk" href="#/catalog">Весь каталог <i>→</i></a>')}
    <div class="grid g4 sph">${SPHERES.map(s=>`<a class="cat" href="#/catalog?sphere=${s.id}"><div class="ic">${svgIcon(s.id)}</div><b>${s.name}</b><span>${P.filter(p=>p.sphere===s.id).length} товаров</span></a>`).join("")}</div></div></section>
  <section class="s alt"><div class="wrap">${head("Ассортимент","Популярные средства","Самые востребованные позиции нашего ассортимента.",'<a class="lnk" href="#/catalog">Смотреть все <i>→</i></a>')}
    <div class="grid g4">${[1,2,5,7].map(i=>card(P[i-1])).join("")}</div></div></section>
  <section class="s dark"><div class="wrap stats"><div class="stat"><b>30+</b><span>лет на рынке</span></div><div class="stat"><b>25+</b><span>лет контрактного производства</span></div><div class="stat"><b>500+</b><span>наименований</span></div><div class="stat"><b>1000+</b><span>клиентов</span></div></div></section>
  <section class="s"><div class="wrap">${head("Форматы","Формы выпуска","Концентраты, готовые растворы, таблетки, гели и порошки — выбирайте удобный формат.")}
    <div class="grid g4">${FORMS.slice(0,4).map(f=>`<a class="cat" href="#/catalog?form=${encodeURIComponent(f)}"><div class="ic"><svg viewBox="0 0 24 24"><path d="M12 3c3 4 6 6.5 6 10.5a6 6 0 0 1-12 0C6 9.500 9 7 12 3z"/></svg></div><b>${f}</b><span>${P.filter(p=>p.form===f).length} товаров</span></a>`).join("")}</div></div></section>
  <section class="s alt"><div class="wrap split"><div><span class="eyebrow"><i></i>СТМ</span><h2>Контрактное производство</h2><p class="lead">Выпустим продукцию под вашим брендом: разработка рецептуры, фасовка, упаковка, регистрация и сертификация.</p><a class="btn" href="#/stm">Подробнее</a></div>
    <div class="panel"><h2>Быстрый заказ</h2><p>Оставьте контакты — менеджер перезвонит в течение рабочего дня.</p>${leadForm("Отправить")}</div></div></section>
  <section class="s"><div class="wrap">${head("Партнёры","Нам доверяют","Государственные структуры, банки, транспорт, торговые сети.")}<div class="partners"><span>Партнёр 1</span><span>Партнёр 2</span><span>Партнёр 3</span><span>Партнёр 4</span><span>Партнёр 5</span></div></div></section>`;
},
catalog(q){
  const text=(q.get("q")||"").toLowerCase();
  const fs=q.getAll("sphere"),ff=q.getAll("form"),fb=q.getAll("base");
  const list=P.filter(p=>(!fs.length||fs.includes(p.sphere))&&(!ff.length||ff.includes(p.form))&&(!fb.length||fb.includes(p.base))&&(!text||(p.name+p.desc).toLowerCase().includes(text)));
  const n=fs.length+ff.length+fb.length;
  const cb=(k,v,l,arr)=>`<label><input type="checkbox" data-k="${k}" value="${v}" ${arr.includes(v)?"checked":""}><span>${l}</span></label>`;
  return `<div class="wrap"><div class="crumbs"><a href="#/">Главная</a><span>/</span>Каталог</div>
  <div class="cat-top"><h1>Каталог</h1><p class="pcount">Найдено: <b>${list.length}</b>${text?` по запросу «${q.get("q").replace(/[<>&"]/g,"")}»`:""}</p></div>
  <div class="catalog"><div><button class="ftoggle" type="button" onclick="App.fopen=!App.fopen;this.nextElementSibling.classList.toggle('open',App.fopen)"><span>Фильтры${n?` · ${n}`:""}</span><span>＋</span></button>
  <aside class="filters ${App.fopen?"open":""}" onchange="App.filter()">
   <h4>Сфера применения</h4>${SPHERES.map(s=>cb("sphere",s.id,s.name,fs)).join("")}
   <h4>Форма выпуска</h4>${FORMS.map(f=>cb("form",f,f,ff)).join("")}
   <h4>Основа</h4>${BASES.map(b=>cb("base",b,b,fb)).join("")}
   <a class="reset" href="#/catalog">Сбросить фильтры</a></aside></div>
  <div class="grid g3">${list.map(card).join("")||'<div class="empty">Ничего не найдено. Попробуйте изменить фильтры.</div>'}</div></div></div>`;
},
product(id){
  const p=P.find(x=>x.id==id); if(!p) return V.nf();
  const rel=P.filter(x=>x.sphere===p.sphere&&x.id!==p.id).slice(0,4);
  return `<div class="wrap"><div class="crumbs"><a href="#/">Главная</a><span>/</span><a href="#/catalog">Каталог</a><span>/</span><a href="#/catalog?sphere=${p.sphere}">${sph(p.sphere).name}</a></div>
  <div class="prod"><div class="pic">${bottle(p.color)}</div><div><span class="tag">${p.form}</span><h1>${p.name}</h1><p class="d">${p.desc}</p>
  <table class="specs"><tr><td>Сфера применения</td><td>${sph(p.sphere).name}</td></tr><tr><td>Форма выпуска</td><td>${p.form}</td></tr><tr><td>Основа</td><td>${p.base}</td></tr><tr><td>Фасовка</td><td>${p.vol}</td></tr><tr><td>Документы</td><td>Сертификат, паспорт безопасности (заглушка)</td></tr></table>
  <div class="cta"><button class="btn" onclick="toast('Заявка принята (демо)')">Запросить цену</button><a class="btn line" href="#/buy">Где купить</a></div></div></div>
  ${rel.length?`<h2 class="rel-h">Похожие товары</h2><div class="grid g4" style="margin-bottom:100px">${rel.map(card).join("")}</div>`:""}</div>`;
},
stm(){return `<div class="wrap page"><span class="eyebrow"><i></i>СТМ</span><h1 style="margin-top:16px">Контрактное производство</h1><p>Более 25 лет мы выпускаем продукцию для собственных торговых марок наших партнёров: сети магазинов, дистрибьюторы и компании, развивающие свой бренд.</p>
  <div class="grid g3 steps" style="margin:40px 0 56px"><div class="cat"><span class="num">01</span><b>Разработка</b><span>Подбор рецептуры под задачу и бюджет</span></div><div class="cat"><span class="num">02</span><b>Производство</b><span>Фасовка в любую тару, любые тиражи</span></div><div class="cat"><span class="num">03</span><b>Документы</b><span>Регистрация и сертификация продукции</span></div></div>
  <div class="panel" style="max-width:600px"><h2>Заполнить бриф</h2><p>Расскажите о задаче — подготовим предложение.</p>${leadForm("Отправить бриф")}</div></div>`},
buy(){return `<div class="wrap page"><span class="eyebrow"><i></i>Дистрибьюторы</span><h1 style="margin-top:16px">Где купить</h1><p>Продукция доступна у официальных дистрибьюторов и напрямую от производителя.</p>
  <div class="grid g3" style="margin-top:40px">${["Москва","Санкт-Петербург","Казань","Екатеринбург","Новосибирск","Краснодар"].map(c=>`<div class="cat"><b style="margin-top:auto">${c}</b><span>Дистрибьютор (заглушка)<br>+7 (000) 000-00-00</span></div>`).join("")}</div></div>`},
about(){return `<div class="wrap page"><span class="eyebrow"><i></i>О компании</span><h1 style="margin-top:16px">Производим с 1990-х, думаем о будущем</h1><p>ГК «Континент» более 30 лет производит профессиональную бытовую химию и дезинфицирующие средства в соответствии с нормами надзорных органов РФ и ЕС.</p><p>Наши клиенты — крупные коммерческие и государственные предприятия. Собственное производство и лаборатория позволяют контролировать качество на каждом этапе.</p><p><i>Текст-заглушка для демо.</i></p></div>`},
faq(){const q=[["Как выбрать дезинфицирующее средство?","Ориентируйтесь на сферу применения, вид возбудителей и тип обрабатываемых поверхностей. Менеджер поможет с подбором."],["Есть ли сертификаты?","Да, на всю продукцию есть необходимые документы. В карточке товара можно запросить копии."],["Можно ли заказать свою марку?","Да, подробности в разделе СТМ."]];
  return `<div class="wrap page faq"><span class="eyebrow"><i></i>FAQ</span><h1 style="margin-top:16px">Вопросы и ответы</h1>${q.map(a=>`<details><summary>${a[0]}</summary><p>${a[1]}</p></details>`).join("")}</div>`},
contacts(){return `<div class="wrap page"><span class="eyebrow"><i></i>Контакты</span><h1 style="margin-top:16px">Свяжитесь с нами</h1><div class="split" style="margin-top:36px"><div><p class="txt"><b>Телефон</b><br>+7 (495) 000-00-00</p><p class="txt"><b>Email</b><br>info@example.ru</p><p class="txt"><b>Адрес</b><br>г. Москва (заглушка)</p><p class="txt"><b>Режим работы</b><br>пн–пт, 9:00–18:00</p></div><div class="panel"><h2>Напишите нам</h2><p>Ответим в течение рабочего дня.</p>${leadForm("Отправить")}</div></div></div>`},
nf(){return `<div class="wrap page"><h1>Страница не найдена</h1><a class="btn" href="#/">На главную</a></div>`}
};

const io="IntersectionObserver" in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.1,rootMargin:"0px 0px -5% 0px"}):null;
function reveal(){
  document.querySelectorAll("#app .sec-h,#app .hero .copy>*,#app .stage,#app .cat,#app .card,#app .stat,#app .panel,#app .split>div:first-child,#app .page>*,#app .prod>*,#app .faq details,#app .partners span,#app .rel-h,#app .cat-top,#app .filters").forEach(el=>{
    const i=[...el.parentElement.children].indexOf(el);
    el.style.setProperty("--d",Math.min(i,9)*70+"ms");el.classList.add("rv");
    io?io.observe(el):el.classList.add("in");
  });
}
const App={
  fopen:false,keep:false,
  route(){
    const h=location.hash.slice(1)||"/";const [path,qs]=h.split("?");const q=new URLSearchParams(qs||"");
    const seg=path.split("/").filter(Boolean);
    let html;
    if(!seg.length) html=V.home();
    else if(seg[0]==="catalog") html=V.catalog(q);
    else if(seg[0]==="product") html=V.product(seg[1]);
    else html=(V[seg[0]]&&seg[0]!=="nf"&&seg[0]!=="home")?V[seg[0]]():V.nf();
    const y=window.scrollY;
    $("#app").innerHTML=`<div class="view">${html}</div>`;
    document.querySelectorAll(".links a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#/"+(seg[0]||"")));
    App.menu(false);
    if(App.keep){App.keep=false;window.scrollTo({top:y,behavior:"instant"})}else window.scrollTo({top:0,behavior:"instant"});
    reveal();
  },
  menu(open){
    const b=document.body;const on=typeof open==="boolean"?open:!b.classList.contains("menu-open");
    b.classList.toggle("menu-open",on);const x=$(".burger");if(x)x.setAttribute("aria-expanded",on);
  },
  filter(){
    const q=new URLSearchParams();
    document.querySelectorAll(".filters input:checked").forEach(i=>q.append(i.dataset.k,i.value));
    App.keep=true;const s=q.toString();location.hash="#/catalog"+(s?"?"+s:"");
  },
  search(e){e.preventDefault();App.menu(false);location.hash="#/catalog?q="+encodeURIComponent($("#q").value);return false},
  send(e){e.preventDefault();e.target.reset();toast("Спасибо! Заявка отправлена (демо)");return false}
};
window.App=App;window.toast=toast;
addEventListener("hashchange",App.route);
addEventListener("scroll",()=>$("#hdr").classList.toggle("scrolled",scrollY>8),{passive:true});
addEventListener("keydown",e=>{if(e.key==="Escape")App.menu(false)});
App.route();