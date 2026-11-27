const defaults={
  heroTitle:'LEVIATHAN',heroText:'Создавай будущее вместе с нами.',
  aboutText:'Leviathan — фракция, созданная для тех, кто хочет быть частью чего-то большего. Мы развиваем поселения, добываем ресурсы, строим масштабные проекты и вместе создаём собственную историю.',
  roles:['Leviathan','Глас Leviathan','Мастер','Хранитель','Сердце'],
  roleDescriptions:{},
  departments:['Ресурсы','Механизмы и фермы','Строительство'],
  departmentDescriptions:{},
  history:[
    {year:'2021',title:'Начало пути',description:'Добавьте сюда историю основания и первые события фракции.'},
    {year:'2022',title:'Новая глава',description:'Опишите важные события, достижения и изменения.'},
    {year:'2026',title:'Сегодня',description:'Продолжение истории Leviathan.'}
  ],
  members:[],
  links:{discord:'https://discord.gg/AdRBckN2k',telegram:'https://t.me/leviathanfrr',youtube:'https://youtube.com/@leviathanfrac'}
};
let data=structuredClone(defaults);
const $=(s,root=document)=>root.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const app=$('#app');

const pageShell=(crumb,kicker,title,lead,body, pixel=false)=>`<section class="page page-enter"><div class="breadcrumb">LEVIATHAN / ${esc(crumb)} / <span>${esc(title)}</span></div><header class="page-head"><div class="eyebrow">${esc(kicker)}</div><h1 class="page-title ${pixel?'pixel-title':''}">${esc(title)}</h1>${lead?`<p class="page-lead">${esc(lead)}</p>`:''}</header>${body}</section>`;
const card=(tag,title,description,index)=>`<article class="info-card reveal"><div class="index">${esc(tag)} / ${String(index+1).padStart(2,'0')}</div><h3><i class="role-mark"></i>${esc(title)}</h3><p>${esc(description||'Описание будет добавлено.')}</p></article>`;
function homePage(){
 const quick=[['▤','Информация','Узнай, кто такие Leviathan и чем живёт фракция.','about'],['⌘','КМД состав','Руководящие должности и структура.','kmd'],['◈','Отделы','Основные направления работы фракции.','departments'],['♧','Участники','Игроки, которые создают историю Leviathan.','players'],['◷','История','Хронология важных событий.','history'],['↗','Набор','Присоединяйся к нашей команде.','join']];
 return `<section class="hero"><img class="hero-logo" src="logo.png" alt="Логотип Leviathan"><div class="eyebrow">MINECRAFT FACTION • COMMUNITY</div><h1>${esc(data.heroTitle)}</h1><p>${esc(data.heroText)}</p><div class="hero-actions"><a class="button" href="#/join">Вступить во фракцию</a><a class="button outline" href="#/about">О фракции</a></div><div class="hero-scroll">SCROLL TO EXPLORE ↓</div></section><section class="page" style="padding-top:15px"><div class="eyebrow">EXPLORE LEVIATHAN</div><h2 class="page-title pixel-title">РАЗДЕЛЫ САЙТА</h2><div class="quick-grid">${quick.map((q,i)=>`<a class="quick-card reveal" style="transition-delay:${i*65}ms" href="#/${q[3]}"><div class="quick-icon">${q[0]}</div><div class="card-kicker">SECTION / 0${i+1}</div><h3>${q[1]}</h3><p>${q[2]}</p></a>`).join('')}</div></section>`;
}
function aboutPage(){return pageShell('ВИКИ','01 / ABOUT','Информация','Основное о фракции LEVIATHAN.',`<div class="content-panel reveal"><p>${esc(data.aboutText)}</p></div><div class="section-caption">НАШИ ПРИНЦИПЫ</div><div class="card-grid">${[['РАЗВИТИЕ','Создавать и улучшать'],['КОМАНДА','Действовать вместе'],['БУДУЩЕЕ','Строить собственную историю']].map((x,i)=>card('VALUE',x[0],x[1],i)).join('')}</div>`)}
function kmdPage(){return pageShell('ВИКИ','02 / STRUCTURE','КМД состав','Руководящие должности фракции.',`<div class="card-grid">${data.roles.map((r,i)=>card('COMMAND',r,data.roleDescriptions?.[r]||'Описание этой должности можно добавить в данных сайта.',i)).join('')}</div>`,true)}
function departmentsPage(){return pageShell('ВИКИ','03 / DIVISIONS','Отделы','Направления, в которых развивается Leviathan.',`<div class="card-grid">${data.departments.map((d,i)=>card('DEPARTMENT',d,data.departmentDescriptions?.[d]||'Описание задач отдела можно добавить в данных сайта.',i)).join('')}</div>`)}
function historyPage(){return pageShell('ИСТОРИЯ','04 / CHRONICLE','История','Хронология событий и важных этапов фракции.',`<div class="timeline">${data.history.map((h,i)=>`<article class="event-card reveal" style="transition-delay:${i*70}ms"><div class="event-year">${esc(h.year)}</div><div><h3>${esc(h.title)}</h3><p>${esc(h.description)}</p></div></article>`).join('')}</div>`)}
function playersPage(){
 const members=data.members||[];
 const cards=members.length?members.map((m,i)=>{
  const nick=String(m.nickname||'Игрок');
  const skin=String(m.skin||'').trim()||`https://mc-heads.net/body/${encodeURIComponent(nick)}/128`;
  const initial=esc(nick.slice(0,1).toUpperCase());
  return `<article class="member-card reveal" style="transition-delay:${i*45}ms"><div class="skin-wrap"><span class="skin-fallback">${initial}</span><img src="${esc(skin)}" alt="Скин ${esc(nick)}" loading="lazy" onerror="this.style.display='none';this.previousElementSibling.style.display='grid'"></div><h3>${esc(nick)}</h3>${m.role?`<div class="member-role">${esc(m.role)}</div>`:''}${m.description?`<p>${esc(m.description)}</p>`:''}</article>`;
 }).join(''):`<div class="empty-card reveal"><strong>Список участников пока пуст</strong>Добавь игроков в массив <code>members</code> файла <code>content.json</code>. Инструкция есть в README внутри архива.</div>`;
 return pageShell('СООБЩЕСТВО','05 / COMMUNITY','Участники','Игроки фракции LEVIATHAN.',`<div class="member-grid">${cards}</div>`);
}
function joinPage(){return pageShell('СООБЩЕСТВО','06 / RECRUITMENT','Набор во фракцию','Стань частью команды и помогай создавать историю Leviathan.',`<div class="join-panel reveal"><h2>МЫ ЖДЁМ ИМЕННО ТЕБЯ!</h2><p>Хочешь играть в команде, строить, развивать проекты и участвовать в жизни фракции? Напиши нам в Discord и расскажи немного о себе.</p><div class="hero-actions"><a class="button" href="${esc(data.links?.discord||defaults.links.discord)}" target="_blank" rel="noopener">Подать заявку в Discord</a><a class="button outline" href="${esc(data.links?.telegram||defaults.links.telegram)}" target="_blank" rel="noopener">Telegram</a></div><div class="pill-row" style="justify-content:center"><span class="pill">Командная игра</span><span class="pill">Развитие</span><span class="pill">Строительство</span></div></div>`)}
const routes={home:homePage,about:aboutPage,kmd:kmdPage,departments:departmentsPage,history:historyPage,players:playersPage,join:joinPage};
function currentRoute(){const route=(location.hash.split('/')[1]||'home').split('?')[0];return routes[route]?route:'home'}
function render(){const route=currentRoute();app.innerHTML=routes[route]();observeReveals();document.querySelectorAll('[data-route]').forEach(a=>a.classList.toggle('current',a.dataset.route===route));document.title=`${route==='home'?'LEVIATHAN':({about:'Информация',kmd:'КМД состав',departments:'Отделы',history:'История',players:'Участники',join:'Набор'}[route])} — LEVIATHAN`;}
function observeReveals(){const items=document.querySelectorAll('.reveal:not(.visible)');if(!('IntersectionObserver'in window)){items.forEach(el=>el.classList.add('visible'));return;}const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});items.forEach(el=>observer.observe(el));}
async function loadData(){try{const res=await fetch('content.json',{cache:'no-store'});if(res.ok){const parsed=await res.json();data={...structuredClone(defaults),...parsed,links:{...defaults.links,...parsed.links}}}}catch(error){console.warn('Не удалось загрузить content.json, используются встроенные данные.',error)}render();}
function openDrawer(){ $('#drawer').classList.add('open');$('#drawerShade').classList.add('open');$('#menuBtn').setAttribute('aria-expanded','true');$('#drawer').setAttribute('aria-hidden','false');document.body.classList.add('drawer-open');}
function closeDrawer(){ $('#drawer').classList.remove('open');$('#drawerShade').classList.remove('open');$('#menuBtn').setAttribute('aria-expanded','false');$('#drawer').setAttribute('aria-hidden','true');document.body.classList.remove('drawer-open');}
$('#menuBtn').addEventListener('click',()=>$('#drawer').classList.contains('open')?closeDrawer():openDrawer());$('#drawerClose').addEventListener('click',closeDrawer);$('#drawerShade').addEventListener('click',closeDrawer);
document.querySelectorAll('[data-group]').forEach(button=>button.addEventListener('click',()=>{const name=button.dataset.group;const sub=document.querySelector(`[data-submenu="${name}"]`);button.classList.toggle('expanded');sub.classList.toggle('open')}));
document.querySelectorAll('[data-route]').forEach(link=>link.addEventListener('click',()=>closeDrawer()));
window.addEventListener('hashchange',()=>{render();window.scrollTo({top:0,behavior:'smooth'});});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeDrawer()});
loadData();
