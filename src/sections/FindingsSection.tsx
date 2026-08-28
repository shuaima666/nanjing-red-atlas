import { findingStats } from '../data/analytics'
import { sites } from '../data/sites'

export function FindingsSection(){
  const stats=findingStats(sites)
  if(stats.verifiedSites<5)return <section id="findings" className="section findings-section compact-finding"><div className="findings-intro"><p className="eyebrow">DESK RESEARCH</p><h2>公开资料研究发现</h2><p>所有结论必须由数据库规模和资料覆盖率共同支持。</p></div><div className="research-notice"><span>DATABASE EXPANDING</span><b>当前数据库仍处于扩充阶段，暂不形成总体比较结论。</b><small>VERIFIED SITES / {stats.verifiedSites} · QUALIFIED SOURCE COVERAGE / {stats.qualifiedSites}</small></div></section>
  return <section id="findings" className="section findings-section"><div className="findings-intro"><p className="eyebrow">DESK RESEARCH</p><h2>公开资料研究发现</h2><p>所有数字由当前数据库实时计算；只有来源覆盖合格点位参与比较。</p></div><div className="findings-grid"><article><span>FINDING / 01</span><h3>数字资源覆盖</h3><p>当前收录 {stats.verifiedSites} 个已核验红色坐标，其中 {stats.qualifiedSites} 个达到指数比较所需资料覆盖。</p></article><article><span>FINDING / 02</span><h3>VR / 全景资源</h3><p>在 {stats.qualifiedSites} 个达到资料覆盖门槛的点位中，{stats.virtualTourSites} 个已核验存在 VR / 全景资源。</p></article><article><span>FINDING / 03</span><h3>线上预约服务</h3><p>在 {stats.qualifiedSites} 个达到资料覆盖门槛的点位中，{stats.reservationSites} 个已核验存在在线预约服务。</p></article></div></section>
}
