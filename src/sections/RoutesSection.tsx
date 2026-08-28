import { buildThematicRoutes } from '../data/analytics'
import { navigateMap } from '../data/mapNavigation'
import { sites } from '../data/sites'
import { SectionHeading } from '../components/SectionHeading'

export function RoutesSection(){const routes=buildThematicRoutes(sites);if(!routes.length)return null;return <section id="routes" className="section dark-section routes-section"><SectionHeading index="03" eyebrow="THEMATIC ROUTES" title="主题红色线路" description="DIGITAL CURATED ROUTE / 数字策划路线。线路由主题标签与革命历史事件组织，不代表团队实地行程。"/><div className="route-grid">{routes.map((route,index)=><article key={route.tag}><span>ROUTE / {String(index+1).padStart(2,'0')}</span><h3>{route.tag}</h3><b>{route.members.length} 个数字档案</b><p>{route.members.map(site=>site.shortName).join(' → ')}</p><small>{route.historicalSpan?`革命历史跨度 / ${route.historicalSpan[0]}—${route.historicalSpan[1]}`:'革命历史跨度 / 暂无可核验事件'} · 来源 / {route.sourceCount}</small><a href="#map" onClick={()=>navigateMap({routeTag:route.tag,siteId:route.members[0].id})}>在地图中查看路线</a></article>)}</div></section>}
