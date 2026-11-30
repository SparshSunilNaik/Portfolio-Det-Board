import { Fragment, memo, type CSSProperties, type PointerEvent } from 'react'
import type { Project } from '../../types'

const visuals:Record<Project['kind'],string>={dossier:'PERSONNEL FILE',polaroid:'FIELD PHOTOGRAPH',terminal:'TERMINAL RECORD',blueprint:'TECHNICAL SCHEMATIC',report:'RESEARCH REPORT',clipping:'ARCHIVED CLIPPING',telemetry:'TELEMETRY RECORD',note:'INVESTIGATOR NOTE'}

export const EvidenceCard=memo(function EvidenceCard({project,selected,dimmed,connectionCount=0,onSelect,onPreview,onPointerDown}:{project:Project;selected:boolean;dimmed:boolean;connectionCount?:number;onSelect:(id:string)=>void;onPreview?:(id:string|null)=>void;onPointerDown:(event:PointerEvent<HTMLElement>)=>void}){
  const p=project.position;const style={left:p.x,top:p.y,width:p.width,height:p.height,'--rotation':`${p.rotation}deg`} as CSSProperties
  return <article className={`evidence evidence--${project.kind} evidence--${project.category} ${project.id==='cobot'?'evidence--cobot':''} ${project.status==='Current'?'evidence--current':''} ${selected?'is-selected':''} ${dimmed?'is-dimmed':''}`} style={style} tabIndex={0} role="button" aria-label={`Inspect ${project.title}`} onPointerDown={onPointerDown} onPointerEnter={()=>onPreview?.(project.id)} onPointerLeave={()=>onPreview?.(null)} onFocus={()=>onPreview?.(project.id)} onBlur={()=>onPreview?.(null)} onClick={(e)=>{e.stopPropagation();onSelect(project.id)}} onKeyDown={(e)=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onSelect(project.id)}}}>
    <span className="pin"/><span className="evidence-code">{project.caseNo} / {project.recordType==='experience'?'EMPLOYMENT RECORD':project.recordType==='assignment'?'ENGINEERING ASSIGNMENT':visuals[project.kind]}</span>
    {project.category==='experience'&&<div className="employment-band"><span>{project.status==='Current'?'CURRENT EXPERIENCE':'PROFESSIONAL EXPERIENCE'}</span><b>{project.employer}</b></div>}
    {project.kind==='polaroid'&&!project.pipeline&&<div className="schematic-art" aria-hidden="true"><span>{project.id==='egonav'?'◉ — ◉ — ◉':project.id==='peter'?'◖  ◗':'◇───◇'}</span><i>{project.category.toUpperCase()} // OPTICAL RECORD</i></div>}
    {project.kind==='terminal'&&!project.pipeline&&<pre aria-hidden="true">$ inspect --case {project.caseNo.toLowerCase()}<br/>status: {project.status.toLowerCase()}<br/>trace: verified_</pre>}
    {project.id==='cobot'&&<div className="cobot-schematic" aria-hidden="true"><span>BROWSER</span><i>→</i><span>NEXT.JS</span><i>→</i><span>FASTAPI</span><b>↙ SQLITE&nbsp;&nbsp;↘ OLLAMA</b></div>}
    {project.kind==='telemetry'&&!project.pipeline&&<div className="telemetry-grid" aria-hidden="true"><i/><i/><i/><i/></div>}
    {project.pipeline&&<div className="evidence-pipeline" aria-hidden="true">{project.pipeline.map((stage,index)=><Fragment key={stage}>{index>0&&<i>→</i>}<span>{stage}</span></Fragment>)}</div>}
    <h2>{project.shortTitle}</h2><p>{project.summary}</p>{connectionCount>0&&<span className="evidence-context">{connectionCount.toString().padStart(2,'0')} CONNECTED {connectionCount===1?'CASE':'CASES'}</span>}
    <div className="evidence-footer"><span>{project.year}</span><span>{project.status}</span><b>OPEN FILE ↗</b></div>
  </article>
})
