import { Maximize2 } from 'lucide-react'
import { useState } from 'react'
import { SectionHeading } from '../components/SectionHeading'
import { sites } from '../data/sites'
import type { SiteImage } from '../types'
export function GallerySection(){const [preview,setPreview]=useState<SiteImage|null>(null);const images=sites.flatMap(site=>(site.fieldRecord?.photos??[]).map(image=>({...image,place:site.shortName})));if(!images.length)return null;return <section id="gallery" className="section gallery-section"><SectionHeading index="F" eyebrow="FIELD ARCHIVE" title="现场档案" description="仅展示团队真实产生并确认可公开使用的现场影像。"/><div className="gallery-grid">{images.map((img,i)=><button key={img.src+i} onClick={()=>setPreview(img)}><img src={img.src} alt={img.alt}/><span>{img.place} · {img.date}<small>{img.caption}</small></span><Maximize2/></button>)}</div>{preview&&<div className="lightbox" role="dialog" aria-modal="true" onClick={()=>setPreview(null)}><button aria-label="关闭预览">×</button><img src={preview.src} alt={preview.alt}/><p>{preview.caption}</p></div>}</section>}
