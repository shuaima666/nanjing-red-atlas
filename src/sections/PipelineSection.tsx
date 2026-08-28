import { pipeline } from '../data/pipeline'

export function PipelineSection() {
  return <section className="pipeline-section" aria-labelledby="pipeline-title">
    <div className="pipeline-heading">
      <p>RESEARCH-TO-DIGITAL WORKFLOW</p>
      <h2 id="pipeline-title">数据技术路线</h2>
      <span>工科数据思维 · 信息整合 · 数字实现</span>
    </div>
    <ol className="pipeline-list">
      {pipeline.map((step, index) => <li key={step.code}>
        <span>{String(index + 1).padStart(2, '0')}</span>
        <b>{step.code}</b>
        <small>{step.title}</small>
      </li>)}
    </ol>
    <div className="optional-field"><b>OPTIONAL FIELD VERIFICATION</b><span>实地验证作为增强验证层，可在真实记录形成后接入数字档案。</span></div>
  </section>
}
