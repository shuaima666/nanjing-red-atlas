import { ExternalLink } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { sites } from '../data/sites'

export function HistoricalSection(){
  const events=sites.flatMap(site=>site.historicalEvents).sort((a,b)=>a.year-b.year)
  return <section id="history" className="section history-section">
    <SectionHeading index="04" eyebrow="HISTORICAL TIMELINE" title="时空脉络" description="革命历史与纪念保护史分别标注；只有革命历史事件参与主题线路的历史跨度计算。"/>
    <div className="history-line">{events.map(event=>{
      const site=sites.find(item=>item.id===event.siteId)!
      const sources=site.officialSources.filter(source=>event.sourceIds.includes(source.id))
      return <article key={`${event.siteId}-${event.year}`}><strong>{event.year}</strong><div>
        <span>EVENT / {event.date??event.year} · {event.eventType==='red-history'?'革命历史':'MEMORIAL / 纪念与保护史'}</span>
        <h3>{event.title}</h3><p>{event.summary}</p><a href="#map">SITE / {site.shortName}</a>
        {sources.map(source=><a key={source.id} href={source.url} target="_blank" rel="noopener noreferrer">SOURCE / {source.publisher}<ExternalLink size={11}/></a>)}
      </div></article>
    })}</div>
  </section>
}
