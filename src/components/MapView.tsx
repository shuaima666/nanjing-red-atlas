import { useEffect, useState } from 'react'
import { MapContainer, Marker, TileLayer, Tooltip, useMap } from 'react-leaflet'
import L from 'leaflet'
import type { RedSite } from '../types'
const markerIcon = (id: string, active: boolean) => L.divIcon({ className: 'custom-marker-wrap', html: `<span class="custom-marker${active ? ' active' : ''}">${id}</span>`, iconSize: [38, 46], iconAnchor: [19, 42] })
function MapFocus({ site }: { site: RedSite }) { const map = useMap(); useEffect(() => { map.flyTo([site.coordinates.lat, site.coordinates.lng], Math.max(map.getZoom(), 13), { duration: .7 }) }, [site, map]); return null }
export function MapView({ sites, selected, onSelect }: { sites: RedSite[]; selected: RedSite; onSelect: (site: RedSite) => void }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <div className="map-fallback"><strong>地图底图暂时无法加载</strong><p>仍可通过右侧实践点位浏览数字档案。</p><button onClick={() => setFailed(false)}>重新加载</button></div>
  return <MapContainer center={[32.0603, 118.7969]} zoom={11} scrollWheelZoom className="map-canvas" aria-label="南京红色实践点位地图">
    <TileLayer eventHandlers={{ tileerror: () => setFailed(true) }} attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
    {sites.map(site => <Marker key={site.id} position={[site.coordinates.lat,site.coordinates.lng]} icon={markerIcon(site.siteCode.replace('NJ-R-',''), site.id === selected.id)} eventHandlers={{ click: () => onSelect(site), mouseover: e => e.target.openTooltip() }}><Tooltip>{site.shortName}</Tooltip></Marker>)}
    <MapFocus site={selected} />
  </MapContainer>
}
