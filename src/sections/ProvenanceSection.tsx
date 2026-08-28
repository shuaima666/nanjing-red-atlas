import { SectionHeading } from '../components/SectionHeading'
import { sourceStats } from '../data/analytics'
import { sites } from '../data/sites'

export function ProvenanceSection(){
  const stats=sourceStats(sites)
  const summary=[['SOURCE LEVEL A',stats.A],['SOURCE LEVEL B',stats.B],['SOURCE LEVEL C',stats.C],['PUBLISHERS',stats.publishers],['TOTAL SOURCES',stats.total],['LAST VERIFIED',stats.lastVerified]]
  return <section id="provenance" className="section provenance-section"><SectionHeading index="09" eyebrow="DATA PROVENANCE" title="数据溯源" description="平台采用字段级资料溯源机制，历史信息、数字资源状态和重要事件均保留来源记录。"/><div className="provenance-stats">{summary.map(([key,value])=><div key={key}><span>{key}</span><b>{value}</b></div>)}</div><div className="source-register">{sites.flatMap(site=>site.officialSources).map(source=><a key={source.id} href={source.url} target="_blank" rel="noopener noreferrer"><span>{source.sourceLevel} / {source.sourceType.toUpperCase()}</span><b>{source.publisher}</b><small>{source.title} · 核验 {source.accessedAt}</small></a>)}</div></section>
}
