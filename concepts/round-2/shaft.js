// Перспективный разрез шахты. Дальний план светлее ближнего.
function shaft(){
let seed=89
const rand=()=> (seed=seed*16807%2147483647)/2147483647
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const path=(d,c,w=1)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none"/>'
const wall=(x,y,w,h,light,dark,reverse)=>`<g transform="translate(${x} ${y}) scale(${reverse?-1:1} 1)">
<path d="M0 0h${w}v${h}H0" fill="${dark}"/>
<path d="M${w} 0l38 -34v${h+90}l-38 -56" fill="${light}"/>
${repeat(23,i=>path('M'+rand()*w+' 0v'+h,light,rand()*3))}
${repeat(Math.floor(h/35),i=>`<g transform="translate(0 ${i*35})">
<path d="M0 0h${w}l38 ${(i-12)*.55}" fill="none" stroke="#080f13" opacity=".46" stroke-width="2"/>
${i%4?'':'<path d="M-8 0h'+(w+12)+'l43 '+((i-12)*.6)+'v9l-43 '+((12-i)*.6)+'H-8" fill="'+dark+'"/>'}
${rand()<.44?path('M'+(w-31)+' 9h12','#ffad61',2):''}</g>`)}
${repeat(12,i=>path('M'+(w+rand()*34)+' 0v'+h,dark,rand()*2))}
</g>`
const bridge=(x,y,s,color)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${color}" stroke="${color}"><path d="M0 0H800v11H0zM0 -12H800M0 -7H800" stroke-width="1.5"/>${repeat(40,i=>path('M'+i*20+' -12v12',color,1.3))}<path d="M0 12L220 100 130 12M800 12L580 100 670 12"/>${repeat(10,i=>path('M'+(i*80+7)+' 4h6','#ff9031',2))}</g>`
return `<svg aria-hidden="true" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs>
<linearGradient id="air" x2="0" y2="1"><stop stop-color="#ffe4ae"/><stop offset=".62" stop-color="#a8b2a7"/><stop offset="1" stop-color="#344855"/></linearGradient>
<linearGradient id="fog" x2="0" y2="1"><stop stop-color="#ffdaa3" stop-opacity=".05"/><stop offset=".7" stop-color="#cad0bc" stop-opacity=".52"/><stop offset="1" stop-color="#22343c" stop-opacity=".9"/></linearGradient></defs>
<rect width="1600" height="900" fill="url(#air)"/>
${repeat(10,i=>wall(540+i*103,50+rand()*400,85,950,'#a5a897','#858f88',false))}
${bridge(700,384,.7,'#78807a')}${bridge(820,654,.5,'#78807a')}
${wall(543,-40,336,1010,'#868c81','#586568')}${wall(1480,-100,280,1050,'#838674','#4b5553',true)}
${bridge(647,217,.85,'#384449')}${bridge(530,458,1,'#444e50')}
${repeat(17,i=>path('M'+(1100+rand()*120)+' -10v950','#474d4a',rand()*2))}
<rect width="1600" height="900" fill="url(#fog)"/>
${wall(425,-34,330,1050,'#485254','#212d31')}${wall(1640,-73,334,1050,'#4e5854','#20292a',true)}
${repeat(7,i=>path('M550 '+(-210+i*20)+' Q940 '+(540+i*15)+' 1450 '+(43+i*7),'#172227',rand()*3))}
${wall(100,-12,522,1012,'#303a3a','#111a1d')}${bridge(540,650,1.25,'#10181a')}
<g fill="#0b1012" transform="translate(983 650)"><circle cy="-34" r="4"/><path d="M-4 -30L3 -30 8 -9 4 -9 6 0H2L0 -12 -3 0H-6L-5 -10H-9Z"/><rect x="-10" y="-28" width="7" height="13" rx="2"/></g>
${wall(1600,-55,142,1010,'#303434','#0d1416',true)}
${repeat(13,i=>path('M'+(1300+i*10)+' -10q-47 510 130 950','#11181a',rand()*5))}
<path fill="#101819" d="M0 0H390L562 900H0ZM1600 900H0V690L705 900H1120L1600 716Z"/></svg>`
}
