import React from "react";
const C={white:"#FFFFFF",ink:"#1C1B29",ink2:"#4A4960",ink3:"#9896B0",accent:"#5B4CF5",accentLight:"#EEEAFF",green:"#00C896",greenLight:"#E0FAF4",red:"#FF4458",redLight:"#FFF0F2",border:"#E8E7F0",bg:"#F7F6F3"};
export default function SkillsPanel({analysis}){
  const{missingKeywords=[],presentKeywords=[]}=analysis;
  return(
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
      {[
        {title:"Missing Keywords",count:missingKeywords.length,items:missingKeywords,color:C.red,bg:C.redLight,icon:"❌",desc:"Add these keywords from the job description to your resume where naturally applicable.",tagStyle:{background:C.redLight,color:C.red}},
        {title:"Matching Keywords",count:presentKeywords.length,items:presentKeywords,color:C.green,bg:C.greenLight,icon:"✅",desc:"These keywords are already present in your resume. Great job keeping these in!",tagStyle:{background:C.greenLight,color:"#00A87E"}},
      ].map(panel=>(
        <div key={panel.title} style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:20,padding:"28px",boxShadow:"0 2px 8px rgba(28,27,41,0.05)"}}>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:8}}>
            <div style={{width:38,height:38,borderRadius:12,background:panel.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>{panel.icon}</div>
            <h3 style={{fontFamily:"'Fraunces',serif",fontSize:17,fontWeight:800,color:C.ink}}>{panel.title}</h3>
            <span style={{marginLeft:"auto",fontFamily:"'Fraunces',serif",fontWeight:900,fontSize:22,color:panel.color}}>{panel.count}</span>
          </div>
          <p style={{fontSize:13,color:C.ink3,marginBottom:20,lineHeight:1.6}}>{panel.desc}</p>
          <div>
            {panel.items.length===0
              ?<div style={{fontSize:14,color:panel.color,fontWeight:600}}>None found</div>
              :panel.items.map(k=><span key={k} style={{display:"inline-flex",alignItems:"center",padding:"6px 14px",borderRadius:100,fontSize:12,fontWeight:600,margin:3,...panel.tagStyle}}>{k}</span>)
            }
          </div>
        </div>
      ))}
    </div>
  );
}
