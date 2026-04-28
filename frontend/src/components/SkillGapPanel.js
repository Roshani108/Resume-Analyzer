import React from "react";
const C={white:"#FFFFFF",ink:"#1C1B29",ink2:"#4A4960",ink3:"#9896B0",accent:"#5B4CF5",accentLight:"#EEEAFF",green:"#00C896",greenLight:"#E0FAF4",red:"#FF4458",redLight:"#FFF0F2",amber:"#F59E0B",amberLight:"#FFFBEB",border:"#E8E7F0",bg:"#F7F6F3"};
const PCOLS={high:{bg:C.redLight,color:C.red,border:"#FFCCD5"},medium:{bg:C.amberLight,color:C.amber,border:"#FDE68A"},low:{bg:C.greenLight,color:C.green,border:"#B3EFE0"}};
export default function SkillGapPanel({analysis}){
  const{skillGaps=[],learningRoadmap=[]}=analysis;
  return(
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:20,padding:"28px",boxShadow:"0 2px 8px rgba(28,27,41,0.05)"}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
          <h3 style={{fontFamily:"'Fraunces',serif",fontSize:17,fontWeight:800,color:C.ink}}>Identified Skill Gaps</h3>
          <span style={{fontFamily:"'Fraunces',serif",fontWeight:900,fontSize:22,color:C.red,marginLeft:"auto"}}>{skillGaps.length}</span>
        </div>
        <p style={{fontSize:13,color:C.ink3,marginBottom:18,lineHeight:1.6}}>Skills required by the job that are missing from your resume.</p>
        {skillGaps.length===0?<div style={{color:"#00A87E",fontSize:14,fontWeight:700}}>✅ No major skill gaps!</div>
          :<div>{skillGaps.map(s=><span key={s} style={{display:"inline-flex",padding:"7px 16px",borderRadius:100,fontSize:13,fontWeight:700,margin:4,background:C.redLight,color:C.red}}>{s}</span>)}</div>}
      </div>
      {learningRoadmap.length>0&&(
        <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:20,padding:"28px",boxShadow:"0 2px 8px rgba(28,27,41,0.05)"}}>
          <div style={{fontSize:11,fontWeight:800,letterSpacing:"2px",textTransform:"uppercase",color:C.ink3,marginBottom:20}}>LEARNING ROADMAP</div>
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            {learningRoadmap.map((item,i)=>{
              const p=(item.priority||"medium").toLowerCase();
              const pc=PCOLS[p]||PCOLS.medium;
              return(
                <div key={i} style={{display:"flex",gap:16,alignItems:"flex-start",padding:"18px 20px",background:C.white,border:`1px solid ${C.border}`,borderRadius:16,boxShadow:"0 1px 4px rgba(28,27,41,0.04)",transition:"box-shadow 0.2s"}}
                  onMouseEnter={e=>e.currentTarget.style.boxShadow="0 6px 20px rgba(28,27,41,0.08)"}
                  onMouseLeave={e=>e.currentTarget.style.boxShadow="0 1px 4px rgba(28,27,41,0.04)"}>
                  <div style={{width:44,height:44,borderRadius:14,flexShrink:0,background:pc.bg,border:`1.5px solid ${pc.border}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>📚</div>
                  <div style={{flex:1}}>
                    <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:5}}>
                      <span style={{fontFamily:"'Fraunces',serif",fontSize:15,fontWeight:800,color:C.ink}}>{item.skill}</span>
                      <span style={{fontSize:10,fontWeight:800,padding:"3px 10px",borderRadius:100,background:pc.bg,color:pc.color,border:`1px solid ${pc.border}`,textTransform:"uppercase",letterSpacing:"0.5px"}}>{item.priority}</span>
                    </div>
                    <div style={{fontSize:13,color:C.ink3,lineHeight:1.55}}>{item.resources}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
