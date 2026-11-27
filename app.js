"use strict";
const SPHERES = [
  {id:"med", name:"Медицинские учреждения", ic:"🏥"},
  {id:"kids", name:"Детские учреждения", ic:"🧸"},
  {id:"pool", name:"Химия для бассейна", ic:"🏊"},
  {id:"beauty", name:"Красота и здоровье", ic:"💅"},
  {id:"home", name:"Бытовая химия", ic:"🏠"},
  {id:"pro", name:"Профессиональная химия", ic:"🧴"},
  {id:"food", name:"Пищевая промышленность", ic:"🍽️"},
  {id:"vet", name:"Ветеринария", ic:"🐾"}
];
const FORMS = ["Концентрат","Готовый раствор","Таблетки","Гель","Порошок"];
const BASES = ["Спирт","ЧАС","Гуанидин","Хлор","Кислород"];
const P = [
  ["Деза-Эксперт Концентрат","med","Концентрат","ЧАС","1 л, 5 л","#0b4f9c","Концентрированное средство для дезинфекции поверхностей, инструментов и оборудования в медицинских организациях."],
  ["Антисептик-Спрей для рук","med","Готовый раствор","Спирт","100 мл, 500 мл","#12a5a0","Кожный антисептик на основе спирта для гигиенической обработки рук персонала."],
  ["Септо-Гель","med","Гель","Спирт","50 мл, 500 мл","#1b7fb8","Гель-антисептик с увлажняющими добавками. Не сушит кожу."],
  ["Хлор-Таб 300","med","Таблетки","Хлор","300 таб.","#2a9d4a","Хлорсодержащие таблетки для дезинфекции помещений, санитарной техники, обеззараживания отходов."],
  ["Кидс-Сейф","kids","Готовый раствор","ЧАС","1 л, 5 л","#f08a24","Безопасное средство для обработки игрушек и поверхностей в детских садах и школах. Без запаха."],
  ["Кидс-Гель для рук","kids","Гель","Спирт","250 мл","#e5547a","Мягкий антисептический гель для детских коллективов."],
  ["Аква-Хлор Гранулы","pool","Порошок","Хлор","5 кг, 25 кг","#1b9bd1","Быстрорастворимые гранулы для шоковой и поддерживающей хлорации воды бассейна."],
  ["Аква-Оксиген","pool","Таблетки","Кислород","1 кг","#4cb8d8","Бесхлорная дезинфекция воды на основе активного кислорода."],
  ["Бьюти-Деза","beauty","Готовый раствор","Спирт","500 мл, 1 л","#b05fc9","Для обработки маникюрных, парикмахерских и косметологических инструментов и поверхностей."],
  ["Бьюти-Септ Концентрат","beauty","Концентрат","ЧАС","1 л","#8a4fc0","Концентрат для холодной стерилизации инструментов в салонах красоты."],
  ["Эко-Чисто Универсал","home","Готовый раствор","ЧАС","750 мл","#3fae6a","Универсальное моющее и дезинфицирующее средство для дома."],
  ["Санитар Гель","home","Гель","Хлор","1 л","#7aa62a","Гель для санузлов с дезинфицирующим эффектом."],
  ["Про-Деза Универсал","pro","Концентрат","Гуанидин","5 л, 20 л","#0b4f9c","Профессиональный концентрат для клининговых компаний и управляющих организаций."],
  ["Про-Клин Порошок","pro","Порошок","Кислород","5 кг","#17496f","Кислородный отбеливающий и дезинфицирующий порошок для профессионального применения."],
  ["Фуд-Сейф","food","Концентрат","ЧАС","5 л, 20 л","#d9a21b","Для обработки оборудования и поверхностей на предприятиях пищевой промышленности и общепита."],
  ["Вет-Деза","vet","Концентрат","Гуанидин","5 л","#a0522d","Дезинфекция животноводческих помещений, ветеринарных клиник и транспорта."]
].map((p,i)=>({id:i+1,name:p[0],sphere:p[1],form:p[2],base:p[3],vol:p[4],color:p[5],desc:p[6]}));

const $ = s=>document.querySelector(s);
const sph = id=>SPHERES.find(s=>s.id===id);

function bottle(c){
  const gid="g"+Math.random().toString(36).slice(2,7);
  return `<svg viewBox="0 0 120 240" aria-hidden="true">
  <defs><linearGradient id="${gid}" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient></defs>
  <rect x="44" y="6" width="32" height="26" rx="5" fill="${c}"/>
  <rect x="50" y="30" width="20" height="14" fill="#e9eff6"/>
  <path d="M30 60 Q30 44 50 44 H70 Q90 44 90 60 V218 Q90 232 76 232 H44 Q30 232 30 218Z" fill="#f3f7fb" stroke="#c9d6e5"/>
  <rect x="30" y="96" width="60" height="96" fill="${c}"/>
  <rect x="38" y="108" width="44" height="6" rx="3" fill="#fff" opacity=".9"/>
  <rect x="38" y="120" width="30" height="4" rx="2" fill="#fff" opacity=".6"/>
  <circle cx="60" cy="158" r="14" fill="#fff" opacity=".92"/>
  <path d="M60 148 V168 M50 158 H70" stroke="${c}" stroke-width="5" stroke-linecap="round"/>
  <path d="M30 60 Q30 44 50 44 H70 Q90 44 90 60 V218 Q90 232 76 232 H44 Q30 232 30 218Z" fill="url(#${gid})"/></svg>`;
}
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("show");setTimeout(()=>e.classList.remove("show"),2800)}
function card(p){return `<a class="card" href="#/product/${p.id}"><div class="pic">${bottle(p.color)}</div><div class="body"><span class="tag">${p.form}</span><h3>${p.name}</h3><p>${sph(p.sphere).name} · ${p.base}</p><span class="more">Подробнее →</span></div></a>`}
function leadForm(btn){return `<form class="f" onsubmit="return App.send(event)"><input required name="n" placeholder="Ваше имя"><input required name="t" type="tel" placeholder="Телефон"><textarea name="m" rows="2" placeholder="Комментарий (необязательно)"></textarea><button class="btn">${btn}</button></form>`}

const V = {
home(){
  return `<section class="hero"><div class="wrap"><div>
    <h1>Профессиональная дезинфекция</h1>
    <p>Производим дезинфицирующие средства и бытовую химию более 30 лет. Продукция соответствует требованиям надзорных органов РФ и ЕС.</p>
    <a class="btn" href="#/catalog">Перейти в каталог</a><a class="btn ghost" href="#/stm">Контрактное производство</a>
    </div><div class="bottles">${bottle("#0b4f9c")}${bottle("#12a5a0")}${bottle("#f08a24")}</div></div></section>
  <section><div class="wrap"><h2>Каталог по сферам применения</h2><p class="lead">Подберите средство для вашей задачи — от медицинских учреждений до бассейнов и пищевых производств.</p>
    <div class="grid g4">${SPHERES.map(s=>`<a class="cat" href="#/catalog?sphere=${s.id}"><div class="ic">${s.ic}</div><b>${s.name}</b><span>${P.filter(p=>p.sphere===s.id).length} товаров</span></a>`).join("")}</div></div></section>
  <section class="alt"><div class="wrap"><h2>Популярные средства</h2><p class="lead">Самые востребованные позиции нашего ассортимента.</p>
    <div class="grid g4">${[1,2,5,7].map(i=>card(P[i-1])).join("")}</div></div></section>
  <section><div class="wrap stats"><div><b>30+</b>лет на рынке</div><div><b>25+</b>лет контрактного производства</div><div><b>500+</b>наименований</div><div><b>1000+</b>клиентов</div></div></section>
  <section class="alt"><div class="wrap"><h2>Формы выпуска</h2><p class="lead">Концентраты, готовые растворы, таблетки, гели и порошки — выбирайте удобный формат.</p>
    <div class="grid g4">${FORMS.slice(0,4).map(f=>`<a class="cat" href="#/catalog?form=${encodeURIComponent(f)}"><b>${f}</b><span>${P.filter(p=>p.form===f).length} товаров</span></a>`).join("")}</div></div></section>
  <section><div class="wrap split"><div><h2>Контрактное производство (СТМ)</h2><p class="lead">Выпустим продукцию под вашим брендом: разработка рецептуры, фасовка, упаковка, регистрация и сертификация.</p><a class="btn" href="#/stm">Подробнее</a></div>
    <div class="panel"><h2>Быстрый заказ</h2><p>Оставьте контакты — менеджер перезвонит в течение рабочего дня.</p>${leadForm("Отправить")}</div></div></section>
  <section class="alt"><div class="wrap"><h2>Нам доверяют</h2><p class="lead">Государственные структуры, банки, транспорт, торговые сети.</p><div class="partners"><span>Партнёр 1</span><span>Партнёр 2</span><span>Партнёр 3</span><span>Партнёр 4</span><span>Партнёр 5</span></div></div></section>`;
},
catalog(q){
  const text=(q.get("q")||"").toLowerCase();
  const fs=q.getAll("sphere"),ff=q.getAll("form"),fb=q.getAll("base");
  const list=P.filter(p=>(!fs.length||fs.includes(p.sphere))&&(!ff.length||ff.includes(p.form))&&(!fb.length||fb.includes(p.base))&&(!text||(p.name+p.desc).toLowerCase().includes(text)));
  const cb=(k,v,l,arr)=>`<label><input type="checkbox" data-k="${k}" value="${v}" ${arr.includes(v)?"checked":""}> ${l}</label>`;
  return `<div class="wrap"><div class="crumbs"><a href="#/">Главная</a> / Каталог</div><div class="page" style="padding-bottom:20px"><h1>Каталог</h1></div>
  <div class="catalog"><aside class="filters" onchange="App.filter()">
   <h4>Сфера применения</h4>${SPHERES.map(s=>cb("sphere",s.id,s.name,fs)).join("")}
   <h4>Форма выпуска</h4>${FORMS.map(f=>cb("form",f,f,ff)).join("")}
   <h4>Основа</h4>${BASES.map(b=>cb("base",b,b,fb)).join("")}
   <p style="margin-top:14px"><a href="#/catalog" style="color:var(--blue)">Сбросить фильтры</a></p></aside>
  <div><p class="pcount">Найдено: ${list.length}${text?` по запросу «${q.get("q")}»`:""}</p>
  <div class="grid g3">${list.map(card).join("")||"<p>Ничего не найдено.</p>"}</div></div></div></div><div style="height:50px"></div>`;
},
product(id){
  const p=P.find(x=>x.id==id); if(!p) return V.nf();
  const rel=P.filter(x=>x.sphere===p.sphere&&x.id!==p.id).slice(0,4);
  return `<div class="wrap"><div class="crumbs"><a href="#/">Главная</a> / <a href="#/catalog">Каталог</a> / <a href="#/catalog?sphere=${p.sphere}">${sph(p.sphere).name}</a></div>
  <div class="prod"><div class="pic">${bottle(p.color)}</div><div><span class="tag">${p.form}</span><h1>${p.name}</h1><p>${p.desc}</p>
  <table class="specs"><tr><td>Сфера применения</td><td>${sph(p.sphere).name}</td></tr><tr><td>Форма выпуска</td><td>${p.form}</td></tr><tr><td>Основа</td><td>${p.base}</td></tr><tr><td>Фасовка</td><td>${p.vol}</td></tr><tr><td>Документы</td><td>Сертификат, паспорт безопасности (заглушка)</td></tr></table>
  <button class="btn" onclick="toast('Заявка принята (демо)')">Запросить цену</button> <a class="btn line" href="#/buy">Где купить</a></div></div>
  ${rel.length?`<h2 style="margin-bottom:16px">Похожие товары</h2><div class="grid g4" style="margin-bottom:50px">${rel.map(card).join("")}</div>`:""}</div>`;
},
stm(){return `<div class="wrap page"><h1>Контрактное производство (СТМ)</h1><p>Более 25 лет мы выпускаем продукцию для собственных торговых марок наших партнёров: сети магазинов, дистрибьюторы и компании, развивающие свой бренд.</p>
  <div class="grid g3" style="margin:24px 0"><div class="cat"><b>1. Разработка</b><span>Подбор рецептуры под задачу и бюджет</span></div><div class="cat"><b>2. Производство</b><span>Фасовка в любую тару, любые тиражи</span></div><div class="cat"><b>3. Документы</b><span>Регистрация и сертификация продукции</span></div></div>
  <div class="panel" style="max-width:560px"><h2>Заполнить бриф</h2><p>Расскажите о задаче — подготовим предложение.</p>${leadForm("Отправить бриф")}</div></div>`},
buy(){return `<div class="wrap page"><h1>Где купить</h1><p>Продукция доступна у официальных дистрибьюторов и напрямую от производителя.</p>
  <div class="grid g3" style="margin-top:20px">${["Москва","Санкт-Петербург","Казань","Екатеринбург","Новосибирск","Краснодар"].map(c=>`<div class="cat"><b>${c}</b><span>Дистрибьютор (заглушка)<br>+7 (000) 000-00-00</span></div>`).join("")}</div></div>`},
about(){return `<div class="wrap page"><h1>О компании</h1><p>ГК «Континент» более 30 лет производит профессиональную бытовую химию и дезинфицирующие средства в соответствии с нормами надзорных органов РФ и ЕС.</p><p>Наши клиенты — крупные коммерческие и государственные предприятия. Собственное производство и лаборатория позволяют контролировать качество на каждом этапе.</p><p><i>Текст-заглушка для демо.</i></p></div>`},
faq(){const q=[["Как выбрать дезинфицирующее средство?","Ориентируйтесь на сферу применения, вид возбудителей и тип обрабатываемых поверхностей. Менеджер поможет с подбором."],["Есть ли сертификаты?","Да, на всю продукцию есть необходимые документы. В карточке товара можно запросить копии."],["Можно ли заказать свою марку?","Да, подробности в разделе СТМ."]];
  return `<div class="wrap page faq"><h1>Вопросы и ответы</h1>${q.map(a=>`<details><summary>${a[0]}</summary><p>${a[1]}</p></details>`).join("")}</div>`},
contacts(){return `<div class="wrap page"><h1>Контакты</h1><div class="split"><div><p><b>Телефон:</b> +7 (495) 000-00-00</p><p><b>Email:</b> info@example.ru</p><p><b>Адрес:</b> г. Москва (заглушка)</p><p><b>Режим работы:</b> пн–пт, 9:00–18:00</p></div><div class="panel"><h2>Напишите нам</h2>${leadForm("Отправить")}</div></div></div>`},
nf(){return `<div class="wrap page"><h1>Страница не найдена</h1><a class="btn" href="#/">На главную</a></div>`}
};

const App={
  route(){
    const h=location.hash.slice(1)||"/";const [path,qs]=h.split("?");const q=new URLSearchParams(qs||"");
    const seg=path.split("/").filter(Boolean);
    let html;
    if(!seg.length) html=V.home();
    else if(seg[0]==="catalog") html=V.catalog(q);
    else if(seg[0]==="product") html=V.product(seg[1]);
    else html=(V[seg[0]]&&seg[0]!=="nf"&&seg[0]!=="home")?V[seg[0]]():V.nf();
    $("#app").innerHTML=html;
    document.querySelectorAll(".nav a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#/"+(seg[0]||"")));
    document.body.classList.remove("menu-open");
    if(!document.activeElement||document.activeElement.tagName!=="INPUT")window.scrollTo(0,0);
  },
  filter(){
    const q=new URLSearchParams();
    document.querySelectorAll(".filters input:checked").forEach(i=>q.append(i.dataset.k,i.value));
    const s=q.toString();location.hash="#/catalog"+(s?"?"+s:"");
  },
  search(e){e.preventDefault();location.hash="#/catalog?q="+encodeURIComponent($("#q").value);return false},
  send(e){e.preventDefault();e.target.reset();toast("Спасибо! Заявка отправлена (демо)");return false}
};
window.App=App;window.toast=toast;
addEventListener("hashchange",App.route);App.route();