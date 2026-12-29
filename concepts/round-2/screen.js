const zones=[
['Верхние','выше 8000','Святые ангелы','Верхние этажи почти обезлюдели. Здесь сохранились сложные системы, которые внизу почитают как святыни.','angel.jpg','bestiary#creature-holy-angels'],
['Средние','5100–8000','Транспортный узел','В глубине Башни вертикальные поезда пересекали тысячи этажей. Сейчас в шахте встречаются автоматоны и пауки-канатоходцы.','palomnik.png','tower'],
['Буферные','5000–5100','Секция Плоти','Между двумя обитаемыми поясами тянутся затопленные залы и обрушенные мосты. В одной из секций стены покрывает живая ткань.','plot.jpg','tower'],
['Нижние','2200–5000','Битумники','Здесь живёт большинство выживших. На этих же этажах встречаются битумники — колонии бактерий.','bitumnik.png','bestiary#creature-bitumers'],
['Этажи жизни','1700–2200','Грибной лес','У огромного водного резервуара два леса борются за пространство. Похоже, грибная колония медленно уступает.','gribnoy-les.png','bestiary#creature-mushroom-forest'],
['Глубинные','0–1700','Трескун','На пути к основанию чёрные зоны сливаются в одну. Чем глубже спуск, тем чаще встречаются хтонические твари.','treskun.jpg','bestiary#creature-crawlers']]
const site='https://tower-tau-eight.vercel.app/'
const sections=[['lore','Лор','34 события'],['tower','Башня','27 секций'],['bestiary','Существа','38 записей'],['factions','Фракции','20 статей'],['cities','Города','53 поселения'],['economy','Экономика','9 валют']]
const icon='<svg width="35" height="38" viewBox="0 0 35 38" fill="currentColor"><path d="M1 34L12 3h3L8 34zm11 0 5-33h2l4 33zm15 0L21 3h3l11 31z"/></svg>'
const mode=document.body.className
const nav=sections.map(([link,name])=>'<a href="'+site+link+'">'+name+'</a>').join('')
const panel=zones.map(([title,range],i)=>`<button data-zone="${i}"><i>0${6-i}</i><span>${title}</span><small>${range}</small></button>`).join('')
const menu=`<aside><label>Выбор зоны</label>${panel}</aside>`
const head=`<header><a class="brand" href="index.html">${icon} ВБ <small>/ 08</small></a><nav>${nav}</nav><a class="back" href="index.html">Все макеты ↗</a></header>`
const story='<div class="story" aria-live="polite"><small id="range"></small><h2></h2><p></p><a class="go">Открыть статью　↗</a></div>'
const title='<h1>Вавилонская<br>Башня</h1>'
const links='<footer>'+sections.map(([link,name,count])=>`<a href="${site+link}">${name}<small>${count}</small></a>`).join('')+'</footer>'
document.body.innerHTML=head+({
 shaft:`<main><div class="view"></div><article><label>Энциклопедия мира</label>${title}${story}</article>${menu}</main>`,
 print:`<main><div class="mast"><small>Полевой справочник　 /　 Издание VIII</small><span>Вавилонская Башня</span></div><div class="layout">${menu}<div class="view"><b></b></div>${story}</div></main>`,
 desk:`<main><div class="mast">Вавилонская Башня <small>ЦТУ　/　Пульт навигации</small></div><div class="layout">${menu}<div class="monitor"><div class="view"></div><div class="signal">●　Обзор секции</div>${story}</div></div></main>`
})[mode]+links
const picture=document.querySelector('.view')
function choose(i){
 const [zone,range,title,text,img,url]=zones[i]
 document.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 picture.style.backgroundImage='url(../../tower-site/public/pictures/'+img+')'
 if(mode==='shaft')picture.innerHTML=i===1?shaft():''
 if(mode==='print')picture.querySelector('b').textContent='0'+(6-i)
 document.querySelector('h2').textContent=title
 document.querySelector('#range').textContent=zone+'　/　'+range
 document.querySelector('p').textContent=text
 document.querySelector('.go').href=site+url
}
document.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>choose(i))
choose(mode==='desk'?2:1)
