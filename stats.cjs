const fs=require('fs')
const u=JSON.parse(fs.readFileSync(process.argv[2],'utf8')).data.user
const weeks=u.contributionsCollection.contributionCalendar.weeks
const days=weeks.flatMap(w=>w.contributionDays)
const total=days.reduce((a,d)=>a+d.contributionCount,0)
const active=days.filter(d=>d.contributionCount).length
const nz=days.map(d=>d.contributionCount).filter(Boolean).sort((a,b)=>a-b)
const q=p=>nz.length?nz[Math.min(nz.length-1,Math.floor(p*nz.length))]:1
const cuts=[q(0.25),q(0.5),q(0.75)]
const level=c=>c===0?0:c<=cuts[0]?1:c<=cuts[1]?2:c<=cuts[2]?3:4
const fills=['#0C1320','#12306B','#1F4FB5','#3067F5','#528CFF']
const S=14,G=3,Y=68,W=960
const X=Math.round((W-(weeks.length*(S+G)-G))/2)
const H=Y+7*(S+G)-G+54
const months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
let svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" font-family="Segoe UI,Helvetica,Arial,sans-serif" role="img" aria-label="'+total+' contributions on '+active+' active days in the past year">'
svg+='<rect x="0.5" y="0.5" width="'+(W-1)+'" height="'+(H-1)+'" rx="15" fill="#06080D" stroke="#223249"/>'
svg+='<text x="'+X+'" y="34" fill="#F5F6FA" font-size="16" font-weight="600">'+total+' contributions in the past year</text>'
svg+='<text x="'+(W-X)+'" y="34" fill="#ADB6C7" font-size="14" text-anchor="end">'+active+' active days</text>'
let last=-1,lastI=-9
weeks.forEach((w,i)=>{
  const first=w.contributionDays[0]
  const m=new Date(first.date+'T00:00:00Z').getUTCMonth()
  if(m!==last&&i-lastI>=3&&i<weeks.length-2){lastI=i;svg+='<text x="'+(X+i*(S+G))+'" y="'+(Y-8)+'" fill="#ADB6C7" font-size="11">'+months[m]+'</text>';last=m}
  w.contributionDays.forEach(d=>{
    const r=new Date(d.date+'T00:00:00Z').getUTCDay()
    svg+='<rect x="'+(X+i*(S+G))+'" y="'+(Y+r*(S+G))+'" width="'+S+'" height="'+S+'" rx="3" fill="'+fills[level(d.contributionCount)]+'"><title>'+d.date+': '+d.contributionCount+'</title></rect>'
  })
})
const ly=H-26
svg+='<text x="'+(W-X-5*(S+G)-40)+'" y="'+(ly+11)+'" fill="#ADB6C7" font-size="11" text-anchor="end">Less</text>'
fills.forEach((f,i)=>{svg+='<rect x="'+(W-X-(5-i)*(S+G)-30+G)+'" y="'+ly+'" width="'+S+'" height="'+S+'" rx="3" fill="'+f+'"/>'})
svg+='<text x="'+(W-X)+'" y="'+(ly+11)+'" fill="#ADB6C7" font-size="11" text-anchor="end">More</text>'
fs.writeFileSync('art/stats.svg',svg+'</svg>\n')
