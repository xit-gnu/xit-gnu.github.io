'use strict';

const root = document.documentElement;
const main = document.getElementById('main');
const modal = document.getElementById('citation');
const routes = {
  home: ['Home', '홈'], profile: ['Profile', '프로필'], members: ['Members', '구성원'],
  research: ['Research', '연구'], publications: ['Publications', '논문'], teaching: ['Teaching', '강의']
};
const icons = {
  announce: '<path d="M8 9h-4a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4l9 4V5L8 9v6M5 15l1.5 6h3l-1.5-6"/><path d="M20 8l1.6-1.5M20.5 12H23M20 16l1.6 1.5" stroke="var(--orange)"/>',
  mail: '<rect x="2.5" y="4.5" width="19" height="15" rx="2.6"/><path d="m3 6 9 7 9-7"/>',
  cap: '<path d="m1 9 11-5 11 5-11 5zM5 11v5q7 5.5 14 0v-5M22 10v6"/>',
  file: '<path d="M14 2H5a1 1 0 0 0-1 1v18a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V8zM14 2v6h6M8 12h8M8 16h6"/>',
  branch: '<circle cx="6" cy="5" r="2.5"/><circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M6 7.5v9M18 8.5v.8c0 5.5-12 1-12 7.2"/>',
  sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/>',
  moon: '<path d="M20.8 13.2A9 9 0 0 1 10.7 3a9 9 0 1 0 10.1 10.2Z"/>',
  menu: '<path d="M3 5h18M3 12h18M3 19h18"/>',
  globe: '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.25" ry="9.5"/><path d="M2.5 12h19"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.25"/><path d="m16 16 5 5"/>',
  pin: '<path d="M20 10c0 5.5-8 12-8 12S4 15.5 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  check: '<path d="m4 13 5 5L20 6"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l2-2"/>',
  quote: '<path d="M3 6h7v7l-4 5H4l3-5H3zm11 0h7v7l-4 5h-2l3-5h-4z"/>'
};
const icon = n => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${icons[n]}</svg>`;
const ko = () => root.lang === 'ko';
const t = (en, kr) => ko() ? kr : en;
const local = pair => t(...pair);
const byId = id => window.papers.find(p => p.id === id);
const remember = (key, value) => { try { localStorage.setItem('xit-' + key, value); } catch {} };
const external = (url, label, cls = '') => `<a class="${cls}" href="${url}" target="_blank" rel="noopener">${label}</a>`;
const logo = '<img class="logo" src="./assets/mark.svg" width="42" height="39" alt=""><span>X-IT Lab</span>';
let moreNews = false;
let filter = { kind: 'all', year: '', query: '' };

function masthead(route) {
  const dark = root.dataset.theme === 'dark';
  document.querySelector('.skip').textContent = t('Skip to content','본문 바로가기');
  document.querySelector('meta[name="theme-color"]').content = dark ? '#101c21' : '#ffffff';
  document.getElementById('header').innerHTML = `<div class="wrap top">
    <a href="#home" class="brand" aria-label="X-IT Lab · ${local(routes.home)}">${logo}</a>
    <nav id="nav" aria-label="${t('Main','주 메뉴')}">${Object.entries(routes).map(([id, label]) =>
      `<a href="#${id}" ${route === id ? 'aria-current="page"' : ''}>${local(label)}</a>`).join('')}</nav>
    <div class="tools">
      <button class="lang" id="language" aria-label="${t('한국어로 보기','View in English')}">${icon('globe')}${t('KO', 'EN')}</button>
      <button class="mode" id="mode" aria-label="${dark ? t('Light mode','라이트 모드') : t('Dark mode','다크 모드')}">${icon(dark ? 'sun' : 'moon')}</button>
      <button class="menu" id="menu" aria-expanded="false" aria-controls="nav" aria-label="${t('Menu','메뉴')}">${icon('menu')}</button>
    </div></div>`;
}
function endnote() {
  document.getElementById('footer').innerHTML = `<div class="wrap end">
    <div><a href="#home" class="brand">${logo}</a><p>© 2026 ${t('Junbeom Kim','김준범')}</p></div>
    <div class="office"><strong>${t('Gyeongsang National University','경상국립대학교')}</strong>
      <p>${t('Room 312, ICT Center (Bldg. 601) · Jinju, Korea','경상남도 진주시 진주대로 501 · ICT융합센터 601동 312호')}</p></div>
    <div class="contact"><a href="mailto:junbeom@gnu.ac.kr">${icon('mail')}junbeom@gnu.ac.kr</a>
      <a href="tel:+82557729171">${t('+82 55 772 9171','055-772-9171')}</a></div>
    </div>`;
}
function actions({showCV = false} = {}) {
  return `<div class="actions">
    <a class="btn primary" href="mailto:junbeom@gnu.ac.kr">${icon('mail')}${t('Email','이메일')}</a>
    ${external(scholar, icon('cap') + 'Google Scholar','btn')}
    ${showCV ? external('./assets/Junbeom-Kim-CV.pdf',icon('file') + 'CV','btn') : ''}</div>`;
}
function areaIcon(name) {
  const dot = (x,y) => `<circle cx="${x}" cy="${y}" r="3.2" class="node"/>`;
  const drawings = {
    wireless: `<path d="M27 20 20 46m7-26 7 26M18 46h18M24 31l8 9H22l8-9Z"/>
      <path d="M20.5 12a10 10 0 0 0 0 15m13 0a10 10 0 0 0 0-15M16 7a16.5 16.5 0 0 0 0 25M38 7a16.5 16.5 0 0 1 0 25"/>
      <circle cx="27" cy="19.5" r="3.8" class="hot"/>`,
    signal: `<path d="M4 28h46" stroke-dasharray="1 5" opacity=".55"/>
      <path d="M4 28c6 0 6-17 12-17s12 34 19 34 7-17 15-17" />
      <path d="M4 28c6 0 6 10 12 10s13-20 19-20 8 10 15 10" stroke-width="1.65" opacity=".78"/>
      <circle cx="16" cy="11" r="3" class="hot"/><circle cx="35" cy="45" r="3" class="hot"/>`,
    learning: `<path stroke-width="1.6" d="M8 15 27 7 46 15 27 27 8 15 27 47 46 15M8 39 27 7 46 39 27 27 8 39 27 47 46 39"/>
      ${dot(8,15)}${dot(8,39)}${dot(27,7)}${dot(27,47)}${dot(46,15)}${dot(46,39)}
      <circle cx="27" cy="27" r="4" class="hot"/>`
  };
  return `<svg class="drawing" aria-hidden="true" viewBox="0 0 54 54" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round">${drawings[name]}</svg>`;
}
function news() {
  return `<div class="section-head"><h2>${t('Recent News','최근 소식')}</h2>
    <button id="news-toggle" class="text-link" aria-expanded="${moreNews}" aria-controls="news-items">${moreNews?t('Show less','접기'):t('View all','전체 보기')}</button></div>
    <ol class="timeline" id="news-items">${updates.slice(0,moreNews ? undefined : 4).map(([stamp,link,en,kr]) =>
      `<li><time datetime="${stamp}">${stamp.replace('-', '.')}</time><a href="#${link}">${t(en,kr)}</a></li>`).join('')}</ol>`;
}
function home() {
  return `<section class="hero"><div class="scenery" aria-hidden="true"><img width="1672" height="941" src="./assets/wireless-valley.webp" alt="" fetchpriority="high"></div>
    <div class="wrap hero-inner">
      <div class="hero-copy">
        <div class="eyebrow">${icon('branch')}${t('Assistant Professor','조교수')}</div>
        <h1>${t('Junbeom Kim','김준범')}</h1>
        <p class="affiliation">${external(faculty, t('Department of AI Information Engineering','경상국립대학교 AI정보공학과'))}<br>
        ${external(university,'Gyeongsang National University')}</p>
        <p class="intro">${t('We study how signal processing and machine learning can make wireless networks faster and more reliable.', '저희 연구실은 신호처리와 머신러닝을 활용해 더 빠르고 안정적인 무선통신 시스템을 연구합니다.')}</p>
        ${actions()}
      </div>
    </div>
  </section>
  <div class="wrap">
    <div class="split">
      <section class="interests"><div class="section-head"><h2>${t('Research Interests','연구 분야')}</h2></div>
      <div class="areas">${areas.map(area => `<a href="#area/${area.id}" class="interest">
          <span class="symbol">${areaIcon(area.id)}</span>
          <div><h3>${local(area.name)}</h3><p>${local(area.topics)}</p></div></a>`).join('')}</div></section>
      <section class="news">${news()}</section>
    </div>
    <section class="openings" aria-labelledby="openings-title">
      <div>
        <h2 id="openings-title">${icon('announce')}${t('Openings','연구실 모집')}</h2>
        <p>${t('X-IT Lab is looking for undergraduate interns, master’s and Ph.D. students, and postdoctoral researchers interested in wireless communications, signal processing, or machine learning.', 'X-IT Lab에서 무선통신, 신호처리, 머신러닝을 함께 연구할 학부 인턴, 석·박사과정 학생, 박사후연구원을 모집합니다.')}</p>
        <p>${t('Email us to discuss your research interests and opportunities in the lab.', '관심 있는 연구 주제나 모집 관련 질문을 이메일로 보내 주세요.')}</p>
      </div>
      <a class="btn primary" href="mailto:junbeom@gnu.ac.kr?subject=${encodeURIComponent(t('X-IT Lab openings','X-IT Lab 모집 문의'))}">${icon('mail')}junbeom@gnu.ac.kr</a>
    </section>
  </div>`;
}

function profile() {
  const mentor = (id, name) => external('https://scholar.google.com/citations?user='+id, name);
  const jbnu = t('Jeonbuk National University','전북대학교');
  const gnu = t('Gyeongsang National University','경상국립대학교');
  const career = [
    [t('Sep 2023 – Present','2023.09 – 현재'), t('Assistant Professor','조교수'), gnu + ' · ' + t('Department of AI Information Engineering','AI정보공학과')],
    [t('Feb – Aug 2023','2023.02 – 08'),t('Postdoctoral Research Fellow','박사후연구원'), 'KTH Royal Institute of Technology · ' + t('Stockholm, Sweden','스웨덴 스톡홀름') + '<br>' + t('Supervisor','지도교수') + ' · ' + mentor('Maij4akAAAAJ','Emil Björnson')],
    [t('Feb 2023','2023.02'),t('Ph.D. in Electrical Engineering','전자정보공학부 박사'),jbnu+'<br>'+t('Advisor','지도교수')+' · '+mentor('vYjCjYYAAAAJ','Seok-Hwan Park')+' &nbsp; '+t('Co-advisor','공동지도교수')+' · '+mentor('ypC2B_4AAAAJ','Hoon Lee')+'<br><i>Thesis: Deep Learning Schemes for Multi-User Downlink Systems: A Framework for Efficient and Scalable Beamforming Optimization</i>'],
    [t('Feb 2018','2018.02'),t('B.S. in Electrical Engineering','전자공학부 학사'),jbnu]
  ];
  return `<div class="wrap page narrow">
    <div class="bio"><img src="./assets/junbeom-kim.jpg" width="172" height="218" alt="${t('Junbeom Kim','김준범')}">
      <div><h1>${t('Junbeom Kim','김준범')} <span>${t('김준범','Junbeom Kim')}</span></h1>
        <p>${t('I am an assistant professor in the Department of AI Information Engineering at Gyeongsang National University in Jinju, South Korea. At X-IT Lab, I work on physical-layer wireless communications, signal processing and machine learning.','경상국립대학교 AI정보공학과 조교수 김준범입니다. X-IT 연구실에서 무선통신 물리계층 기술과 신호처리 최적화, 머신러닝을 연구합니다.')}</p>${actions({showCV:true})}</div>
    </div>
    <section class="part"><h2>${t('Appointments & Education','경력 및 학력')}</h2>
    <ol class="career">${career.map(([d,title,desc])=>`<li><span>${d}</span><div><h3>${title}</h3><p>${desc}</p></div></li>`).join('')}</ol></section>
    <section class="part service"><h2>${t('Academic Service','학술 활동')}</h2>
    <dl><dt>${t('Editor','편집위원')}</dt><dd>${t('Journal of the Korean Institute of Communications and Information Sciences','한국통신학회논문지')}</dd>
    <dt>${t('Technical program committee','기술 프로그램 위원')}</dt><dd>ICNC 2026, 2027 · Hawaii<br>ICTC 2025, 2026 · Korea</dd>
    <dt>${t('Reviewer','논문 심사')}</dt><dd>${reviewers.join('<br>')}</dd></dl></section>
    ${contact()}</div>`;
}
function contact() {
  return `<section class="part"><h2>${t('Contact','연락처')}</h2><div class="details">
    <p>${icon('pin')}${external(faculty,t('Room 312, ICT Center (Bldg. 601), 501 Jinju-daero, Jinju, South Korea','경남 진주시 진주대로 501 경상국립대학교 ICT융합센터 601동 312호'))}</p>
    <p>${icon('mail')}<a href="mailto:junbeom@gnu.ac.kr">junbeom@gnu.ac.kr</a> · <a href="tel:+82557729171">${t('+82 55 772 9171','055-772-9171')}</a></p>
  </div></section>`;
}
function members() {
  return `<div class="wrap narrow page"><h1>${t('Lab Members','연구실 구성원')}</h1>
    <div class="lab"><a href="#profile"><img class="headshot" src="./assets/junbeom-kim.jpg" width="106" height="135" alt="${t('Junbeom Kim','김준범')}"></a><div>
    <p class="eyebrow">${t('Faculty advisor','지도교수')}</p><h2><a href="#profile">${t('Junbeom Kim','김준범')}</a></h2>
    <p>${t('Assistant Professor · X-IT Lab','경상국립대학교 AI정보공학과 조교수')}</p>
    </div><img width="131" height="139" class="lab-logo" src="./assets/xit-lab.png" alt="X-IT Lab · Cross, Connect, Act"></div>
    ${['graduate','undergraduate'].map(level=>`<section class="part"><h2>${level==='graduate'?t('Graduate Students','대학원생'):t('Undergraduate Students','학부생')}</h2>
      <ul class="members">${students[level].map(name=>`<li>${name}</li>`).join('')}</ul></section>`).join('')}
    ${contact()}</div>`;
}
function research() {
  return `<div class="wrap page narrow"><h1>${local(routes.research)}</h1>
  ${areas.map(area=>`<section class="topic" id="area-${area.id}"><span class="symbol">${areaIcon(area.id)}</span><div>
    <h2>${local(area.name)}</h2><p>${local(area.summary)}</p>
    <details><summary>${t('Related publications','관련 논문')}${icon('down')}</summary><ul>${area.papers.map(id=>
      `<li><a href="#paper/${id}">${byId(id).title}</a></li>`).join('')}</ul></details></div></section>`).join('')}
  ${[false,true].map(past=>`<section class="part"><h2>${past?t('Past Projects','종료 과제'):t('Current Projects','진행 과제')}</h2>
    ${projects.filter(p=>!!p.past===past).map(p=>`<article id="project-${p.id}" class="project"><span>${p.period}</span><div><h3>${local(p.title)}</h3><p>${p.sponsor}</p></div></article>`).join('')}</section>`).join('')}</div>`;
}
function teaching() {
  return `<div class="wrap page narrow"><h1>${local(routes.teaching)}</h1>
    <div class="section-head"><h2>${t('Course Archive','학기별 강의')}</h2>
    <button class="text-link" id="terms-toggle">${t('Expand all','모두 펼치기')}</button></div>
    <div class="terms">${semesters.map(([year,term,list],i) => `<details ${i===0?'open':''}>
      <summary>${t(term+' '+year,year+'년 '+(term==='Spring'?'1':'2')+'학기')}${icon('down')}</summary>
      <ul>${list.map(course=>{
        const name=course.replace(/^\*/, '');
        return `<li><div>${ko() && koreanCourses[name]?koreanCourses[name]+`<small>${name}</small>`:name}</div>${course.startsWith('*')?`<span>${t('Graduate','대학원')}</span>`:''}</li>`;
      }).join('')}</ul></details>`).join('')}</div></div>`;
}
const kinds = {all:['All','전체'],journal:['Journals','저널'],conference:['Conferences','학회'],draft:['Manuscripts','미게재 원고']};
const paperType = p => p.status === 'published' ? p.type : 'draft';
const paperLink = p => p.doi ? 'https://doi.org/'+p.doi : 'https://scholar.google.com/scholar?q='+encodeURIComponent('"'+p.title+'"');
const category = p => ({journal:t('Journal','저널'),conference:t('Conference','학회'),submitted:t('Submitted','투고 중'),preparation:t('In preparation','준비 중'),forthcoming:t('Forthcoming','게재 예정')})[p.status==='published'?p.type:p.status];
function paperRow(p) {
  const published = p.status === 'published';
  const link = paperLink(p);
  return `<article class="paper" id="paper-${p.id}">
    <div class="paper-year"><span>${p.year}</span><small>${category(p)}</small></div>
    <div class="paper-body">
      <h3 lang="en">${published ? external(link,p.title):p.title}</h3>
      <p class="authors">${p.authors.replace(/\*?J\. Kim/g, '<strong>$&</strong>')}</p>
      ${p.venue?`<p class="venue"><i>${p.venue}</i>${published?', '+p.details:''}</p>`:''}
      ${published?`<div class="paper-links">${external(link,icon('link')+(p.doi?'DOI':'Google Scholar'))}
      <button type="button" aria-label="${t('Cite','인용')} · ${p.title}" data-cite="${p.id}">${icon('quote')}${t('Cite','인용')}</button></div>`:''}
    </div></article>`;
}
function allPapers() {
  const years = [...new Set(window.papers.map(p => p.year))].sort((a,b)=>b-a);
  return `<div class="wrap page catalog"><h1>${local(routes.publications)}</h1>
    <div class="filters"><label class="search">${icon('search')}<input id="find" type="search" autocomplete="off" placeholder="${t('Search titles, authors, or venues','제목, 저자, 학술지·학회 검색')}" aria-label="${t('Search publications','논문 검색')}"></label>
    <label class="year"><select id="year" aria-label="${t('Year','연도')}"><option value="">${t('All years','전체 연도')}</option>
      ${years.map(y=>`<option>${y}</option>`).join('')}</select>${icon('down')}</label></div>
    <div class="choices">${Object.entries(kinds).map(([type,name])=>`<button data-kind="${type}">${local(name)}</button>`).join('')}<span role="status" id="count"></span></div>
    <section id="results" aria-label="${local(routes.publications)}"></section></div>`;
}
function renderPapers() {
  const normalize = v => v.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[‐‑–-]/g,' ');
  const terms = normalize(filter.query.trim()).split(/\s+/);
  const shown = window.papers.filter(p => {
    const haystack = normalize([p.title,p.authors,p.venue,p.details,p.doi,p.year,category(p),'Junbeom Kim 김준범'].join(' '));
    return (!filter.year || filter.year===String(p.year)) && (filter.kind === 'all' || filter.kind===paperType(p)) &&
      terms.every(term=>haystack.includes(term));
  }).sort((a,b)=> Number(paperType(a)==='draft') - Number(paperType(b)==='draft') || b.year-a.year);
  document.querySelectorAll('[data-kind]').forEach(el => el.setAttribute('aria-pressed',String(filter.kind===el.dataset.kind)));
  document.querySelector('#count').textContent=t(shown.length+(shown.length===1?' result':' results'),shown.length+'건');
  document.querySelector('#results').innerHTML = shown.length ? shown.map((p,i) =>
    (paperType(p)==='draft' && filter.kind==='all' && (i===0 || paperType(shown[i-1])!=='draft')?`<h2 class="drafts">${local(kinds.draft)}</h2>`:'') + paperRow(p)).join('') :
    `<div class="empty"><p>${t('No publications found.','검색 결과가 없습니다.')}</p><button class="btn" id="reset">${t('Clear filters','필터 초기화')}</button></div>`;
}
function showCitation(p) {
  const full = p.authors.replaceAll('*','') + '. “' + p.title + '.” ' + p.venue + ', ' + p.details + '.' + (p.doi ? ' https://doi.org/'+p.doi : '');
  modal.innerHTML = `<div class="section-head"><h2 id="cite-heading">${t('Citation','인용 정보')}</h2>
    <button id="dismiss" aria-label="${t('Close','닫기')}">${icon('close')}</button></div>
    <p>${full}</p><button class="btn primary" id="copy" aria-live="polite">${icon('copy')}${t('Copy citation','인용 복사')}</button>`;
  modal.showModal();
  modal.querySelector('#copy').onclick=async e=>{
    const btn=e.currentTarget;
    try {await navigator.clipboard.writeText(full); btn.innerHTML=icon('check')+t('Copied','복사 완료');}
    catch {
      const range=document.createRange(); range.selectNodeContents(modal.querySelector('p'));
      window.getSelection().removeAllRanges(); window.getSelection().addRange(range);
      btn.textContent=t('Press Ctrl/Cmd + C to copy','Ctrl/Cmd + C로 복사하세요');
    }
  };
}

function locate() {
  const [key,id] = location.hash.slice(1).split('/');
  if(key==='paper' && byId(id)) return ['publications','paper-'+id];
  if(key==='project' && projects.some(p=>p.id===id)) return ['research','project-'+id];
  if(key==='area' && areas.some(a=>a.id===id)) return ['research','area-'+id];
  return [Object.hasOwn(routes,key) ? key : 'home', null];
}
function render(keep=false) {
  const [route,anchor] = locate();
  if(modal.open) modal.close();
  if(anchor && !keep) filter = {kind:'all',year:'',query:''};
  masthead(route);
  document.title = (route==='home'?'':local(routes[route])+' | ')+t('Junbeom Kim','김준범')+' · X-IT Lab';
  main.innerHTML = ({home,profile,research,publications:allPapers,teaching,members})[route]();
  if(route==='publications'){
    document.querySelector('#find').value=filter.query;
    document.querySelector('#year').value=filter.year;
    renderPapers();
  }
  endnote();
  if(!keep) {
    main.focus({preventScroll:true});
    const target=anchor && document.getElementById(anchor);
    if(target) {
      target.classList.add('spotlight');
      target.scrollIntoView({block:'center'});
      target.tabIndex=-1; target.focus({preventScroll:true});
    } else window.scrollTo(0,0);
  }
}
function toggleMenu(force) {
  const menu=document.querySelector('#menu');
  const opened=document.querySelector('#nav').classList.toggle('opened',force);
  menu.setAttribute('aria-expanded',String(opened));
  menu.innerHTML=icon(opened?'close':'menu');
}
function termsLabel() {
  const btn=document.querySelector('#terms-toggle');
  if(btn) btn.textContent=document.querySelector('.terms details:not([open])') ? t('Expand all','모두 펼치기') : t('Collapse all','모두 접기');
}
document.addEventListener('toggle',termsLabel,true);
document.addEventListener('click',e=>{
  const btn=e.target.closest('button');
  const link=e.target.closest('a');
  const menuOpen=document.querySelector('nav.opened');
  if(menuOpen && btn?.id!=='menu' && !menuOpen.contains(e.target)) toggleMenu(false);
  if(link && link.getAttribute('href')==='#main'){
    e.preventDefault();main.focus();return;
  }
  if(link && link.getAttribute('href')===location.hash) {e.preventDefault();render();return;}
  if(e.target===modal){
    const r=modal.getBoundingClientRect();
    if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) modal.close();
  }
  if(!btn) return;
  if(btn.dataset.kind){filter.kind=btn.dataset.kind;renderPapers();return;}
  if(btn.dataset.cite){showCitation(byId(btn.dataset.cite));return;}
  switch(btn.id) {
    case 'menu': toggleMenu();break;
    case 'language': {
      const openTerms=Array.from(document.querySelectorAll('.terms details'),d=>d.open);
      root.lang=ko()?'en':'ko';remember('lang',root.lang);render(true);
      document.querySelectorAll('.terms details').forEach((d,i)=>d.open=openTerms[i]);
      document.getElementById('language').focus({preventScroll:true});break;
    }
    case 'mode':
      root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';remember('theme',root.dataset.theme);
      masthead(locate()[0]);document.getElementById('mode').focus({preventScroll:true});break;
    case 'news-toggle':
      moreNews=!moreNews;document.querySelector('.news').innerHTML=news();
      document.querySelector('#news-toggle').focus({preventScroll:true});break;
    case 'terms-toggle': {
      const expand=!!document.querySelector('.terms details:not([open])');
      document.querySelectorAll('.terms details').forEach(d=>d.open=expand);
      termsLabel();break;
    }
    case 'reset':
      filter={kind:'all',year:'',query:''};
      document.querySelector('#year').value='';document.querySelector('#find').value='';
      document.querySelector('#find').focus();renderPapers();break;
    case 'dismiss':modal.close();break;
  }
});
document.addEventListener('input',e=>{
  if(e.target.id==='find'){filter.query=e.target.value;renderPapers();}
  if(e.target.id==='year'){filter.year=e.target.value;renderPapers();}
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && document.querySelector('nav.opened')){toggleMenu(false);document.querySelector('#menu').focus();}
});
window.addEventListener('hashchange',()=>render());
render();
