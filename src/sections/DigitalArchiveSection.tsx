import { ArrowUpRight } from 'lucide-react'
import { coordinatePrecisionLabel, presenceFor } from '../data/analytics'
import { navigateMap } from '../data/mapNavigation'
import { sites } from '../data/sites'
import { SectionHeading } from '../components/SectionHeading'

export function DigitalArchiveSection(){return <section id="archive" className="section archive-section"><SectionHeading index="02" eyebrow="DIGITAL ARCHIVE" title="数字档案" description="以坐标为索引，将历史信息、权威来源与公开数字资源组织为可追溯的数据对象。"/><div className="archive-grid">{sites.map(site=>{const presence=presenceFor(site);return <article key={site.id}><span>SITE / {site.siteCode}</span><h3>{site.name}</h3><dl><div><dt>COORDINATE / WGS84</dt><dd>{site.coordinates.lat.toFixed(4)} / {site.coordinates.lng.toFixed(4)}<small>{coordinatePrecisionLabel(site.coordinates.precision)}</small></dd></div><div><dt>TYPE</dt><dd>{site.resourceType}</dd></div><div><dt>PERIOD</dt><dd>{site.historicalPeriods.join('、')}</dd></div><div><dt>SOURCE</dt><dd>{site.officialSources.length} VERIFIED SOURCES</dd></div><div><dt>DIGITAL</dt><dd>{presence.verified} VERIFIED RESOURCES</dd></div><div><dt>LAST VERIFIED</dt><dd>{site.lastVerified}</dd></div></dl><p>{site.keywords.map(keyword=><em key={keyword}>{keyword}</em>)}</p><a href="#map" onClick={()=>navigateMap({siteId:site.id})}>在地图中查看 <ArrowUpRight size={13}/></a></article>})}</div></section>}
