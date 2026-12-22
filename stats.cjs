const fs=require('fs')
const u=JSON.parse(fs.readFileSync(process.argv[2],'utf8')).data.user
const days=u.contributionsCollection.contributionCalendar.weeks.flatMap(w=>w.contributionDays)
const cells=[['Contributions',days.reduce((a,d)=>a+d.contributionCount,0)],['Active days',days.filter(d=>d.contributionCount).length],['Best day',Math.max(...days.map(d=>d.contributionCount))],['Public repos',u.repositories.totalCount]]
let svg='<svg xmlns="http://www.w3.org/2000/svg" width="960" height="118" font-family="Segoe UI,Helvetica,Arial,sans-serif" viewBox="0 0 960 118"><rect x="0.5" y="0.5" width="959" height="117" rx="15" fill="#06080D" stroke="#223249"/><text x="28" y="28" fill="#ADB6C7" font-size="14" letter-spacing="1.5">GITHUB ACTIVITY · PAST YEAR</text>'
cells.forEach(([label,value],i)=>{svg+='<g transform="translate('+(28+i*237)+' 0)"><text y="70" font-size="34" font-weight="bold" fill="#F5F6FA">'+value+'</text><text y="99" font-size="15" fill="#ADB6C7">'+label+'</text></g>'})
fs.writeFileSync('art/stats.svg',svg+'</svg>\n')
