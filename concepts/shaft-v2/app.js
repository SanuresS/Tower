const $=s=>document.querySelector(s), main=$('main'), dialog=$('dialog')
const nav=['Главная','Лор','Башня','Существа','Фракции','Города','Экономика']
const paths=['home','lore','tower','bestiary','factions','cities','economy']
const media='../../tower-site/public/pictures/'
const zones=['Верхние','Средние','Буферные','Нижние','Этажи жизни','Глубинные']
const range=['выше 8000','5100–8000','5000–5100','2200–5000','1700–2200','0–1700']
const shots=['angel.jpg','palomnik.png','plot.jpg','bitumnik.png','gribnoy-les.png','treskun.jpg']
const stories=['Святые ангелы','Транспортный узел','Секция Плоти','Битумники','Грибной лес','Трескун']
const intro=['На опустевших этажах ещё работают машины. Внизу их почитают как святыни.','Когда-то по шахте ходили вертикальные поезда. Сегодня в её пролётах охотятся пауки-канатоходцы.','Между двумя обитаемыми поясами тянутся затопленные залы. В одной из секций стены покрывает живая ткань.','Большинство выживших живёт здесь. По соседству с людьми растут колонии бактерий — битумники.','У огромного водного резервуара два леса борются за пространство. Грибная колония медленно отступает.','Чем ближе к основанию, тем чаще встречаются хтонические твари. Чёрные зоны здесь не прерываются.']
const logo='<svg width="33" height="38" viewBox="0 0 34 38" fill="currentColor"><path d="M1 34L12 3h3L8 34zm11 0 4-33h2l4 33zm14 0L20 3h3l10 31z"/></svg>'
const num=n=>String(n).padStart(2,'0')
const list=(a,f)=>a.map(f).join('')
const txt=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const para=s=>list(s.split(/\n+/),t=>`<p>${txt(t)}</p>`)
const record=a=>list(a,x=>x.text?para(x.text):`<div class="scroll"><table><thead><tr>${list(x.head,h=>`<th>${h}</th>`)}</tr></thead><tbody>${list(x.rows,r=>`<tr>${list(r,t=>`<td>${t}</td>`)}</tr>`)}</tbody></table></div>`)
const label=s=>`<small>${s}</small>`
const fold=(t,s)=>`<details><summary>${t}</summary>${s}</details>`
const by=(a,id)=>a.find(x=>x.id===id)
const normal=s=>s.toLowerCase().replaceAll('́','').replaceAll('ё','е')
let page,id,z=1
function openCard(html){$('dialog article').innerHTML=html;dialog.showModal();dialog.scrollTop=0}
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
const bar=(set,active,fn)=>`<div class="bar">${list(set,(v,i)=>`<button aria-pressed="${active===i}" onclick="${fn}(${i})">${v}</button>`)}</div>`
function panel(){return `<aside class="panel"><div class="plate"><i></i> СЕЛЕКТОР ЗОН <i></i></div>${list(zones,(v,i)=>`<button aria-pressed="${i===z}" onclick="choose(${i})"><b>0${6-i}</b><span>${v}${label(range[i])}</span><em></em></button>`)}<div class="plate"><i></i> ЦТУ　/　ВБ–01 <i></i></div></aside>`}
function choose(i){z=i;page===0?home():tower()}
function home(){
main.innerHTML=`<section class="hero"><div class="scenery" style="background-image:url(${media+shots[z]})">${z===1?shaft():''}</div><div class="heroCopy"><small>Энциклопедия мира</small><h1>Вавилонская<br>Башня</h1><div aria-live="polite">${label(zones[z]+'　/　'+range[z])}<h2>${stories[z]}</h2><p>${intro[z]}</p></div><a class="action" href="#tower/${z}">Исследовать зону　↗</a></div>${panel()}</section>
<footer>${list(nav.slice(1),(v,i)=>`<a href="#${paths[i+1]}">${v} ${label(['34 события','27 секций','38 записей','20 статей','53 поселения','9 валют'][i])}</a>`)}</footer>`}
const headline=(title,sub,img)=>`<div class="head" style="--art:url(${media+img})">${page===6?coinArt():page===5?shaft():""}${label('Вавилонская Башня　/　'+num(page))}<h1>${title}</h1><p>${sub}</p></div>`
function tower(){
 const v=D.towerZones[5-z], entries=D.towerSections.filter(x=>(x.ranges||[[x.floorStart,x.floorEnd]]).some(([a,b])=>b>v.floorStart&&a<v.floorEnd||a===b&&a>=v.floorStart&&a<=v.floorEnd))
 main.innerHTML=`<div class="tower">${panel()}<div class="section"><div class="panorama" style="background-image:linear-gradient(90deg,#0d1518e6,transparent),linear-gradient(0deg,#0d1518,transparent 65%),url(${media+shots[z]})">${label('Разрез Башни　/　зона 0'+(6-z))}<h1>${v.name}</h1><strong>${range[z]}</strong></div>
 ${fold('Условия на этажах',para(v.description))}${fold('Три Вавилона и жизнеобеспечение',list(D.babylonParts,x=>para(x.description))+record(D.systems))}
 <h2>Секции ${label(num(entries.length))}</h2>${list(entries,x=>fold(x.name+label(x.floors),para(x.description)))}</div></div>`}
let chapter=4
function lore(mode=0){
const c=D.loreSections[chapter]
main.innerHTML=headline('Лор мира','Катастрофа и её свидетели','angel.jpg')+bar(['История','Хронология','Словарь'],mode,'lore')+(mode===0?`<div class="reading"><div class="chapters">${list(D.loreSections,(x,i)=>`<button aria-pressed="${i===chapter}" onclick="chapter=${i};lore()">${label(num(i+1))} ${x.title}</button>`)}</div><article>${label(c.timelineYear)}<h2>${c.title}</h2>${para(c.content)}</article></div>`:mode===1?`<article>${list(D.chronology,(e,i)=>(D.chronology[i-1]?.region!==e.region?`<h2>${e.region}</h2>`:'')+fold(label(e.date)+e.title,para(e.excerpt)+(e.owner?`<a href="#factions/${e.owner}">К истории общества ↗</a>`:'')))}</article>`:`<article>${list(D.terminology,t=>fold(t.term,para(t.definition)))}</article>`)
}
function filters(title,sub,img,sets){
main.innerHTML=headline(title,sub,img)+`<div class="controls"><input type="search" aria-label="Поиск" placeholder="Поиск по названию…" oninput="refresh()">${list(sets,([name,items])=>`<select aria-label="${name}" onchange="refresh()"><option value="">${name}</option>${list(Object.entries(items),([k,v])=>`<option value="${k}">${v}</option>`)}</select>`)}<button onclick="reset()">Сбросить ↺</button><small id="count"></small></div><div id="results"></div>`;refresh()}
function reset(){document.querySelectorAll('input,select').forEach(x=>x.value='');refresh()}
const portrait=c=>`<img src="${c.image?'../../tower-site/public'+c.image:media+'automaton.png'}" alt="">`
function danger(n){return `<span class="meter" aria-label="Опасность ${n} из 5">${list([1,2,3,4,5],i=>`<u class="${i<=n?'lit':''}"></u>`)} ${n}/5</span>`}
const meter=n=>`<span class="metric"><em style="width:${n}%"></em></span>${n}%`
function refresh(){
const q=normal($('input').value),[a,b,c]=Array.from(document.querySelectorAll('select'),s=>s.value)
let rows=[D.creatures,D.factions,D.cities][page-3].filter(x=>normal(x.name).includes(q)&&(
page===3?(!a||x.category===a)&&(!b||x.habitat===b)&&(!c||x.dangerLevel==c):
page===4?(!a||x.zone===a)&&(!b||x.type===b):
(!a||x.factionId===a)&&(!b||x.size===b)&&(!c||x.religions.some(r=>r.religion===c))))
$('#count').textContent='Найдено　'+num(rows.length)
$('#results').innerHTML=!rows.length?'<p>Совпадений нет. Измените условия поиска.</p>':page===3?`<div class="specimens">${list(rows,x=>`<button onclick="beast('${x.id}')">${portrait(x)}<div>${label(D.habitatLabels[x.habitat])}<h3>${x.name}</h3>${danger(x.dangerLevel)}</div></button>`)}</div>`:page===4?`<div class="groups">${list(rows,x=>`<a href="#factions/${x.id}">${seal(x)}<div>${label(D.locationLabels[x.zone])}<h3>${x.name}</h3><span>${D.factionTypeLabels[x.type]} · ${x.population}</span></div><b>↗</b></a>`)}</div>`:
`<div class="scroll"><table class="cities"><thead><tr>${list(['Поселение','Принадлежность','Религиозность','Стабильность','Преступность'],h=>`<th>${h}</th>`)}</tr></thead><tbody>${list(rows,x=>`<tr><td><button onclick="city('${x.id}')">${x.name} ↗</button>${label(D.citySizeLabels[x.size])}</td><td>${x.factionName}</td>${list([x.religiosity,x.powerStability,x.crimeLevel],n=>`<td>${meter(n)}</td>`)}</tr>`)}</tbody></table></div>`
}
function beast(key){
const x=by(D.creatures,key)
openCard(portrait(x)+label(D.habitatLabels[x.habitat])+'<h2>'+x.name+'</h2>'+danger(x.dangerLevel)+para(x.classification)+label('Встречаемость · демоверсия')+para('Верхние　'+x.encounter.upper+'/5　 Средние　'+x.encounter.middle+'/5　 Нижние　'+x.encounter.lower+'/5')+para(x.description))}
function city(key){
 const x=by(D.cities,key)
 openCard(label(D.cityZoneLabels[x.zone]+' / '+D.citySizeLabels[x.size])+`<h2>${x.name}</h2>`+(x.factionId==='independent'?'Независимое поселение':`<a href="#factions/${x.factionId}" onclick="dialog.close()">${x.factionName} ↗</a>`)+para(x.description)+label('Убеждения жителей')+list(x.religions,r=>`<p>${D.religionLabels[r.religion]}　${meter(r.percent)}</p>`))
}
function seal(x){
const k=D.factions.indexOf(x),n=3+k%6
return `<svg class="seal" viewBox="-50 -50 100 100" fill="none" stroke="currentColor"><circle r="45" stroke-dasharray="1 3" stroke-width="4"/><circle r="39"/>${list(Array(n).fill(0),(_,i)=>`<path transform="rotate(${i*360/n})" d="M0 -34L${k%3*5+5} -15L0 -6L-5 -14Z" stroke-width="2" fill="currentColor" fill-opacity=".26"/>`)}<circle r="4" fill="currentColor"/></svg>`}
function factions(){
const f=by(D.factions,id)
if(!f)return filters('Фракции','Общества, кланы и верования','tihonya.png',[['Все зоны',D.locationLabels],['Все типы',D.factionTypeLabels]])
main.innerHTML=`<div class="dossier"><a href="#factions">← Все фракции</a><div class="identity">${seal(f)}<div>${label(D.locationLabels[f.zone]+' / '+D.factionTypeLabels[f.type])}<h1>${f.name}</h1></div></div><div class="reading"><div class="facts">${label('Вероисповедание')}<p>${D.religionLabels[f.religion]}</p>${label('Охват')}<p>${f.population}</p>${f.cityIds.length?label('Поселения'):''}${list(f.cityIds,k=>`<button onclick="city('${k}')">${by(D.cities,k).name} ↗</button>`)}</div><article><h2>${f.type==='religion'?'Учение':'Об обществе'}</h2>${para(f.description)}
${f.relations?'<h2>Отношения</h2>'+list(f.relations,r=>`<a class="rel" href="#factions/${r.targetId}">${r.target} ${label(D.relationToneLabels[r.tone]+' ↗')}</a>`):''}
${D.archives[id]?fold('Развёрнутая статья и таблицы',record(D.archives[id])):''}</article></div></div>`}
function economy(mode=0){
const e=D.economy
main.innerHTML=headline('Экономика','Торжище «Стык»　 /　 Нижние этажи','tihonya.png')+bar(['Обмен','Валюты','Радиосвязь и торговля'],mode,'economy')+
(mode===0?`<div class="rates"><div><h2>Обменные курсы</h2><p>В каждой колонке указано, сколько дают за одну единицу валюты в её заголовке.</p>${record(e.rates)}</div><div class="coins">${label('Деньги нижних этажей')}${list(e.coins,(x,i)=>`<button onclick="coin(${i})"><i>${num(i+1)}</i>${x.name} ↗</button>`)}</div></div>`:`<article>${mode===1?list(e.coins,x=>fold(x.name,record(x.fields))):record(e.intro)}</article>`)}
function coin(i){const c=D.economy.coins[i];openCard(label('Денежная единица / '+num(i+1))+'<h2>'+c.name+'</h2>'+record(c.fields))}
function render(){
 dialog.close()
 const [key,sub]=location.hash.slice(1).split('/')
 page=Math.max(0,paths.indexOf(key));id=sub
 if(page===2&&zones[sub])z=+sub
 document.title=nav[page]+' · Вавилонская Башня'
 document.body.className='page'+page
 $('header').innerHTML=`<a class="logo" href="#home">${logo} ВБ <small>/ 08</small></a><nav>${list(nav,(v,i)=>`<a href="#${paths[i]}" class="${i===page?'active':''}">${v}</a>`)}</nav><button class="menu" onclick="$('header').classList.toggle('show')">Меню ☰</button><button class="search" onclick="searchAll()">⌕　Поиск</button>`
 ;[home,lore,tower,()=>filters('Существа','Опасность 1–5　 /　 Встречаемость 0–5　 /　 Демо','otrazhen.jpg',[['Все категории',D.categoryLabels],['Все ареалы',Object.fromEntries(Object.entries(D.habitatLabels).filter(([k])=>D.creatures.some(x=>x.habitat===k)))],['Опасность',D.dangerLabels]]),factions,()=>filters('Города','Поселения Башни и общины под защитой','palomnik.png',[['Все общества',D.cityFactionLabels],['Размер',D.citySizeLabels],['Убеждения',Object.fromEntries(Object.entries(D.religionLabels).filter(([k])=>D.cities.some(x=>x.religions.some(r=>r.religion===k))))]]),economy][page]()
 scrollTo(0,0)
}
function searchAll(){
 openCard('<h2>Поиск по Башне</h2><input placeholder="Название или термин" oninput="findRecords(this.value)"><div id="hits"></div>')
 $('dialog input').focus()
}
function findRecords(q){
 const groups=[D.loreSections,D.terminology,D.towerSections,D.creatures,D.factions,D.cities,D.economy.coins]
 $('#hits').innerHTML=list(groups,(g,i)=>list(g,(x,j)=>{const s=x.title||x.name||x.term;return normal(s).includes(normal(q))?`<button class="hit" onclick="hit(${i},${j})">${s} ${label(['История','Словарь','Башня','Существа','Фракции','Города','Валюта'][i])}</button>`:''}))||'<p>Совпадений нет</p>'
}
function hit(i,j){
 dialog.close()
 const x=[D.loreSections,D.terminology,D.towerSections,D.creatures,D.factions,D.cities,D.economy.coins][i][j]
 if(i===4)location.hash='factions/'+x.id
 else if(i===3)beast(x.id)
 else if(i===5)city(x.id)
 else if(i===6)coin(j)
 else openCard('<h2>'+(x.name||x.term||x.title)+'</h2>'+para(x.content||x.description||x.definition))
}
onhashchange=render;render()
function coinArt(){
return `<svg class="money" viewBox="0 0 720 270"><defs><linearGradient id="metal" x2="1" y2="1"><stop stop-color="#f8ce90"/><stop offset=".35" stop-color="#6f492d"/><stop offset=".62" stop-color="#d89f5a"/><stop offset="1" stop-color="#321c10"/></linearGradient><pattern id="scratches" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 0L12 12M-6 6L6 18M6 -6L18 6" stroke="#38231a" opacity=".38"/></pattern></defs>
${list([0,1,2],i=>`<g transform="translate(${120+i*205} ${[181,82,154][i]}) rotate(${[12,-16,10][i]})" fill="url(#metal)" stroke="#372012" stroke-width="3">
<circle r="135"/><circle r="129" stroke="#f8d3a3"/><circle r="119" stroke-dasharray="2 5" stroke-width="9"/><circle r="104" fill="url(#scratches)"/><circle r="85" stroke="#e6bd86" stroke-width="1"/>
<g fill="#40291c" stroke="#ffda9d" stroke-width="1.5">${[ '<path d="M-59 52H59V30H43V9H29V-13H15V-38H-15V-13H-29V9H-43V30H-59Z"/>','<path d="M-7 54V-47H7V54H38V65H-38V54ZM-62 -40H62V-31H-62Z"/><path d="M-45 -34L-73 16H-17ZM45 -34L17 16H73Z" fill="none" stroke="#442816" stroke-width="3"/><path d="M-74 16Q-45 58 -16 16ZM16 16Q45 58 74 16Z"/>','<path d="M-57 -6H57V-49H45V-29H28V-49H16V-29H-16V-49H-28V-29H-45V-49H-57ZM-51 -6V48H-21V17A21 21 0 0 1 21 17V48H51V-6Z"/>'][i]}</g></g>`)}</svg>`}


