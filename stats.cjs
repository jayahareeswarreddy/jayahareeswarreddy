const fs=require('fs')
const u=JSON.parse(fs.readFileSync(process.argv[2],'utf8')).data.user
const days=u.contributionsCollection.contributionCalendar.weeks.flatMap(w=>w.contributionDays)
const cells=[['Contributions',days.reduce((a,d)=>a+d.contributionCount,0)],['Active days',days.filter(d=>d.contributionCount).length],['Best day',Math.max(...days.map(d=>d.contributionCount))],['Public repos',u.repositories.totalCount]]
let svg='<svg xmlns="http://www.w3.org/2000/svg" width="960" height="118" font-family="monospace" viewBox="0 0 960 118"><rect width="960" height="118" fill="#11192e"/><text x="28" y="28" fill="#63f6bd" font-size="15">> GITHUB / PAST YEAR   +   PUBLIC REPOSITORIES</text>'
cells.forEach(([label,value],i)=>{svg+='<g transform="translate('+(28+i*237)+' 0)"><text y="70" font-size="34" font-weight="bold" fill="#fff5d7">'+value+'</text><text y="99" font-size="19" fill="#afc7de">'+label+'</text></g>'})
fs.writeFileSync('art/stats.svg',svg+'</svg>\n')
