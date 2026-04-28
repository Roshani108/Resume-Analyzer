import React, { useState } from "react";
import ATSScore from "../components/ATSScore";
import SkillsPanel from "../components/SkillsPanel";
import ImprovementsPanel from "../components/ImprovementsPanel";
import SkillGapPanel from "../components/SkillGapPanel";
import JobsPanel from "../components/JobsPanel";

const C = {
  bg:"#F7F6F3",white:"#FFFFFF",ink:"#1C1B29",ink2:"#4A4960",ink3:"#9896B0",
  accent:"#5B4CF5",accentLight:"#EEEAFF",accentMid:"#B8B0FA",
  green:"#00C896",greenLight:"#E0FAF4",red:"#FF4458",redLight:"#FFF0F2",
  amber:"#F59E0B",amberLight:"#FFFBEB",border:"#E8E7F0",border2:"#D0CEEA",
};

const TABS = [
  {id:"ats",icon:"📊",label:"ATS Score"},
  {id:"keywords",icon:"🔑",label:"Keywords"},
  {id:"improve",icon:"✍️",label:"Improvements"},
  {id:"gaps",icon:"🎯",label:"Skill Gaps"},
  {id:"jobs",icon:"💼",label:"Job Matches"},
];

function scoreCol(s){return s>=75?C.green:s>=50?C.amber:C.red}
function scoreBg(s){return s>=75?C.greenLight:s>=50?C.amberLight:C.redLight}
function scoreLabel(s){return s>=75?"Strong Match 🎉":s>=50?"Moderate Match ⚡":"Needs Improvement 🔧"}

export default function ResultsPage({ result, onReset }) {
  const [tab, setTab] = useState("ats");
  const { analysis, jobs, jobsAreMock, noApiConfigured } = result;
  const score = analysis?.atsScore ?? 0;
  const col = scoreCol(score);
  const circ = 2 * Math.PI * 44;
  const offset = circ - (score / 100) * circ;

  return (
    <div style={{minHeight:"100vh",background:C.bg}}>
      {/* NAV */}
      <nav style={{position:"sticky",top:0,zIndex:100,background:"rgba(247,246,243,0.95)",backdropFilter:"blur(20px)",borderBottom:`1px solid ${C.border}`,height:64,display:"flex",alignItems:"center",padding:"0 40px",justifyContent:"space-between"}}>
        <div style={{display:"flex",alignItems:"center",gap:10,cursor:"pointer"}} onClick={onReset}>
          <div style={{width:36,height:36,borderRadius:10,background:"linear-gradient(135deg,#5B4CF5,#8B7FF8)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 12px rgba(91,76,245,0.3)"}}>
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><rect x="3" y="3" width="14" height="2.5" rx="1.25" fill="white"/><rect x="3" y="7.5" width="10" height="2" rx="1" fill="white" opacity="0.75"/><rect x="3" y="11.5" width="12" height="2" rx="1" fill="white" opacity="0.75"/><circle cx="15" cy="15" r="3.5" fill="white"/><path d="M13.5 15l1 1.2 2.2-2.2" stroke="#5B4CF5" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <span style={{fontFamily:"'Fraunces',serif",fontSize:18,fontWeight:900,color:C.ink}}>ResumeAI</span>
        </div>
        <button onClick={onReset} style={{display:"flex",alignItems:"center",gap:7,background:C.white,color:C.ink2,border:`1.5px solid ${C.border}`,padding:"9px 20px",borderRadius:100,fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"'Plus Jakarta Sans',sans-serif",boxShadow:"0 2px 6px rgba(28,27,41,0.06)"}}>
          ← Analyze Another Resume
        </button>
      </nav>

      {/* RESULTS HERO */}
      <div style={{background:C.white,borderBottom:`1px solid ${C.border}`,padding:"36px 40px"}}>
        <div style={{maxWidth:1060,margin:"0 auto",display:"flex",alignItems:"center",gap:36,flexWrap:"wrap"}}>
          {/* Score ring */}
          <div style={{position:"relative",width:110,height:110,flexShrink:0}}>
            <svg width="110" height="110" viewBox="0 0 110 110">
              <circle cx="55" cy="55" r="44" fill="none" stroke={C.border} strokeWidth="8"/>
              <circle cx="55" cy="55" r="44" fill="none" stroke={col} strokeWidth="8"
                strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset}
                transform="rotate(-90 55 55)"
                style={{transition:"stroke-dashoffset 1.5s cubic-bezier(0.4,0,0.2,1)",filter:`drop-shadow(0 0 8px ${col}80)`}}
              />
            </svg>
            <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
              <div style={{fontFamily:"'Fraunces',serif",fontSize:28,fontWeight:900,color:col,lineHeight:1}}>{score}</div>
              <div style={{fontSize:9,color:C.ink3,fontWeight:700,letterSpacing:"0.5px",textTransform:"uppercase"}}>ATS</div>
            </div>
          </div>

          <div style={{flex:1,minWidth:200}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10,flexWrap:"wrap"}}>
              <h1 style={{fontFamily:"'Fraunces',serif",fontSize:26,fontWeight:900,color:C.ink,letterSpacing:"-0.5px"}}>Analysis Complete</h1>
              <span style={{fontSize:13,fontWeight:700,padding:"5px 14px",borderRadius:100,background:scoreBg(score),color:col}}>{scoreLabel(score)}</span>
            </div>
            <p style={{color:C.ink2,fontSize:14,lineHeight:1.7,marginBottom:20,maxWidth:600}}>{analysis?.overallFeedback}</p>
            <div style={{display:"flex",gap:16,flexWrap:"wrap"}}>
              {[
                {label:"Missing Keywords",val:analysis?.missingKeywords?.length??0,color:C.red,bg:C.redLight},
                {label:"Skill Gaps",val:analysis?.skillGaps?.length??0,color:C.amber,bg:C.amberLight},
                {label:"Job Matches",val:jobs?.length??0,color:C.green,bg:C.greenLight},
                {label:"Improvements",val:analysis?.improvements?.length??0,color:C.accent,bg:C.accentLight},
              ].map(m=>(
                <div key={m.label} style={{background:m.bg,padding:"10px 18px",borderRadius:14,textAlign:"center"}}>
                  <div style={{fontFamily:"'Fraunces',serif",fontSize:24,fontWeight:900,color:m.color,lineHeight:1}}>{m.val}</div>
                  <div style={{fontSize:11,color:C.ink3,marginTop:3,fontWeight:600}}>{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* TABS + CONTENT */}
      <div style={{maxWidth:1060,margin:"0 auto",padding:"0 40px"}}>
        {/* Tab bar */}
        <div style={{display:"flex",gap:0,borderBottom:`2px solid ${C.border}`,marginTop:32,marginBottom:28}}>
          {TABS.map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)} style={{
              padding:"12px 22px",border:"none",background:"transparent",
              color:tab===t.id?C.accent:C.ink3,
              fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:14,fontWeight:700,
              cursor:"pointer",display:"flex",alignItems:"center",gap:7,
              borderBottom:`2.5px solid ${tab===t.id?C.accent:"transparent"}`,
              marginBottom:-2,transition:"all 0.2s",
            }}>
              <span>{t.icon}</span><span>{t.label}</span>
            </button>
          ))}
        </div>

        <div key={tab} style={{animation:"fadeUp 0.4s ease both",paddingBottom:80}}>
          {tab==="ats" && <ATSScore analysis={analysis}/>}
          {tab==="keywords" && <SkillsPanel analysis={analysis}/>}
          {tab==="improve" && <ImprovementsPanel analysis={analysis}/>}
          {tab==="gaps" && <SkillGapPanel analysis={analysis}/>}
          {tab==="jobs" && <JobsPanel jobs={jobs} isMock={jobsAreMock} noApiConfigured={noApiConfigured}/>}
        </div>
      </div>
    </div>
  );
}