import { useState } from 'react'
import { Expand, Menu, X } from 'lucide-react'
import { buildThematicRoutes, fieldStats } from './data/analytics'
import { release } from './data/release'
import { sites } from './data/sites'
import { DigitalArchiveSection } from './sections/DigitalArchiveSection'
import { FindingsSection } from './sections/FindingsSection'
import { GallerySection } from './sections/GallerySection'
import { Hero } from './sections/Hero'
import { HistoricalSection } from './sections/HistoricalSection'
import { MapSection } from './sections/MapSection'
import { MethodSection } from './sections/MethodSection'
import { ObservationSection } from './sections/ObservationSection'
import { OutcomesSection } from './sections/OutcomesSection'
import { PipelineSection } from './sections/PipelineSection'
import { ProvenanceSection } from './sections/ProvenanceSection'
import { RoutesSection } from './sections/RoutesSection'

export default function App(){
  const [presentation,setPresentation]=useState(false)
  const [menu,setMenu]=useState(false)
  const field=fieldStats(sites)
  const nav=[['home','首页'],['map','数字地图'],['archive','数字档案'],['history','时空脉络'],['presence','数字传播'],['outcomes','成果展示'],['method','数据方法']]
  if(buildThematicRoutes(sites).length)nav.splice(3,0,['routes','主题线路'])
  if(field.photos)nav.splice(7,0,['gallery','现场档案'])
  return <div className={presentation?'app presentation':'app'}>
    <header className="topbar"><a className="brand" href="#home"><span className="brand-mark">NJ</span><span>南京红色坐标<br/><b>数字地图</b></span></a><div className="presentation-meta"><span>南京师范大学</span><b>数字研究与活化平台</b></div><nav className={menu?'nav open':'nav'}>{nav.map(([id,label])=><a key={id} href={`#${id}`} onClick={()=>setMenu(false)}>{label}</a>)}</nav><div className="header-actions"><a className="presentation-map-link" href="#map">地图入口</a><button className="mode-button" onClick={()=>setPresentation(value=>!value)} aria-pressed={presentation}><Expand size={15}/>{presentation?'退出展示':'展示模式'}</button><button className="menu-button" onClick={()=>setMenu(value=>!value)} aria-label="切换导航">{menu?<X/>:<Menu/>}</button></div></header>
    <main><Hero/><PipelineSection/><MapSection/><DigitalArchiveSection/><RoutesSection/><HistoricalSection/><ObservationSection/><FindingsSection/>{field.photos>0&&<GallerySection/>}<OutcomesSection/><MethodSection/><ProvenanceSection/></main>
    <footer><span>NANJING RED HERITAGE DIGITAL ATLAS</span><span>DATASET / v{release.releaseVersion} · LAST VERIFIED / {release.dataVerifiedAt}</span><span>南京师范大学暑期社会实践数字成果</span><a href="#home">返回顶部 ↑</a></footer>
  </div>
}
