import { useEffect, useMemo, useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { buildThematicRoutes, coordinatePrecisionLabel, hasFieldVerified, presenceFor, resourceActionLabel, resourceLabels } from '../data/analytics'
import { mapNavigationEvent, type MapNavigationDetail } from '../data/mapNavigation'
import { sites } from '../data/sites'
import { MapView } from '../components/MapView'
import { SectionHeading } from '../components/SectionHeading'

export function MapSection(){
  const routes=buildThematicRoutes(sites)
  const [routeTag,setRouteTag]=useState('全部')
  const [layer,setLayer]=useState<'archive'|'field'>('archive')
  const hasFieldLayer=sites.some(hasFieldVerified)
  const routeMembers=useMemo(()=>new Set(routes.find(route=>route.tag===routeTag)?.members.map(site=>site.id)??sites.map(site=>site.id)),[routeTag,routes])
  const filtered=useMemo(()=>sites.filter(site=>routeMembers.has(site.id)&&(layer==='archive'||hasFieldVerified(site))),[routeMembers,layer])
  const [selectedId,setSelectedId]=useState(sites[0].id)
  const selected=filtered.find(site=>site.id===selectedId)??filtered[0]

  useEffect(()=>{
    const handle=(event:Event)=>{
      const detail=(event as CustomEvent<MapNavigationDetail>).detail
      if(detail.routeTag)setRouteTag(detail.routeTag)
      else setRouteTag('全部')
      if(detail.siteId)setSelectedId(detail.siteId)
    }
    window.addEventListener(mapNavigationEvent,handle)
    return()=>window.removeEventListener(mapNavigationEvent,handle)
  },[])

  return <section id="map" className="section map-section">
    <SectionHeading index="01" eyebrow="RED HERITAGE DATA MAP" title="红色数字地图" description="所有坐标统一为 WGS84，并保留空间精度与原始来源；近似坐标不会被标记为精确定位。"/>
    <div className="map-filters" aria-label="地图路线筛选"><button className={routeTag==='全部'?'active':''} onClick={()=>setRouteTag('全部')}>全部点位</button>{routes.map(route=><button className={routeTag===route.tag?'active':''} key={route.tag} onClick={()=>{setRouteTag(route.tag);setSelectedId(route.members[0].id)}}>{route.tag}</button>)}<span/><button className={layer==='archive'?'active':''} onClick={()=>setLayer('archive')}>DIGITAL ARCHIVE</button>{hasFieldLayer&&<button className={layer==='field'?'active':''} onClick={()=>setLayer('field')}>FIELD VERIFIED</button>}</div>
    {selected?<div className="map-layout"><div className="map-shell"><MapView sites={filtered} selected={selected} onSelect={site=>setSelectedId(site.id)}/><div className="map-badge">WGS84 · DIGITAL ARCHIVE · OSM</div></div><aside className="site-panel"><div className="panel-head"><span>ARCHIVE SITES / {filtered.length}</span><span>VERIFIED DATA</span></div><div className="site-list">{filtered.map(site=><button key={site.id} className={site.id===selected.id?'site-item active':'site-item'} onClick={()=>setSelectedId(site.id)}><span className="site-number">{site.siteCode.replace('NJ-R-','')}</span><span><b>{site.shortName}</b><small>{site.district} · {site.coordinates.lat.toFixed(3)}, {site.coordinates.lng.toFixed(3)}</small></span><span className="site-status">{hasFieldVerified(site)?'FIELD VERIFIED':'ARCHIVE'}</span></button>)}</div><div className="site-detail archive-card"><div className="archive-header"><div><span>SITE / {selected.siteCode}</span><b>DIGITAL ARCHIVE</b></div><span className="site-status">{selected.dataStatus.toUpperCase()}</span></div><h3>{selected.name}</h3><p className="archive-location">{selected.resourceType} / {selected.district}</p><p className="mono"><b>{selected.coordinates.lat.toFixed(4)}° N</b><b>{selected.coordinates.lng.toFixed(4)}° E</b><span>WGS84 · {coordinatePrecisionLabel(selected.coordinates.precision)}</span></p><p className="coordinate-source"><a href={selected.coordinates.provenance.sourceUrl} target="_blank" rel="noopener noreferrer">COORDINATE SOURCE / {selected.coordinates.provenance.sourceName}</a> · {selected.coordinates.provenance.verifiedAt}{selected.coordinates.provenance.originalCoordinateSystem&&<><br/>CONVERTED COORDINATE / {selected.coordinates.provenance.originalCoordinateSystem} → WGS84</>}</p><p className="archive-summary">{selected.historicalSummary}</p><div className="archive-groups"><div><b>历史时期</b><span>{selected.historicalPeriods.join('、')}</span></div><div><b>权威来源</b><span>{selected.officialSources.length} 条已核验</span></div><div><b>数字资源</b><span>{presenceFor(selected).verified} / 8 已核验</span></div><div><b>坐标精度</b><span>{coordinatePrecisionLabel(selected.coordinates.precision)}</span></div></div><div className="sources"><b>资料与数字资源</b>{selected.officialSources.map(source=><a key={source.id} href={source.url} target="_blank" rel="noopener noreferrer">[{source.sourceLevel}] {source.publisher} · {source.title}<ExternalLink size={12}/></a>)}{Object.entries(selected.digitalResources).filter(([,resource])=>resource.status==='verified').map(([key,resource])=><a key={key} href={resource.resourceUrl??resource.sourceUrl} target="_blank" rel="noopener noreferrer">{resourceLabels[key as keyof typeof resourceLabels]} · {resource.scope==='site'?'SITE SERVICE':'PLATFORM SERVICE'} · {resourceActionLabel(resource)}<ExternalLink size={12}/></a>)}</div></div></aside></div>:<div className="research-empty">当前没有符合该筛选条件的实地验证记录。</div>}
  </section>
}
