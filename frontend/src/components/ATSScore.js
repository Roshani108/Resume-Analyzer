import React from "react";
const C={white:"#FFFFFF",ink:"#1C1B29",ink2:"#4A4960",ink3:"#9896B0",accent:"#5B4CF5",accentLight:"#EEEAFF",green:"#00C896",greenLight:"#E0FAF4",red:"#FF4458",redLight:"#FFF0F2",amber:"#F59E0B",amberLight:"#FFFBEB",border:"#E8E7F0",bg:"#F7F6F3"};
function col(s){return s>=75?C.green:s>=50?C.amber:C.red}
function Bar({label,value}){
  const c=col(value);
  return(
    <div style={{marginBottom:20}}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:9,alignItems:"center"}}>
        <span style={{fontSize:13,color:C.ink2,fontWeight:500}}>{label}</span>
        <span style={{fontFamily:"'Fraunces',serif",fontSize:15,fontWeight:900,color:c}}>{value}</span>
      </div>
      <div style={{background:C.border,borderRadius:100,height:7,overflow:"hidden"}}>
        <div style={{height:"100%",borderRadius:100,width:`${value}%`,background:`linear-gradient(90deg,${c}99,${c})`,transition:"width 1.3s cubic-bezier(0.4,0,0.2,1)"}}/>
      </div>
    </div>
  );
}
export default function ATSScore({analysis}){
  const{scoreBreakdown={},sectionFeedback={},atsScore=0,alignmentIssues=[]}=analysis;
  const c=col(atsScore);
  const circ=2*Math.PI*54;
  const offset=circ-(atsScore/100)*circ;
  return(
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      <div style={{display:"grid",gridTemplateColumns:"340px 1fr",gap:20}}>
        {/* Score card */}
        <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:20,padding:"28px",boxShadow:"0 2px 8px rgba(28,27,41,0.05)"}}>
          <div style={{textAlign:"center",marginBottom:24}}>
            <div style={{position:"relative",width:130,height:130,margin:"0 auto 16px"}}>
              <svg width="130" height="130" viewBox="0 0 130 130">
                <circle cx="65" cy="65" r="54" fill="none" stroke={C.border} strokeWidth="9"/>
                <circle cx="65" cy="65" r="54" fill="none" stroke={c} strokeWidth="9"
                  strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset}
                  transform="rotate(-90 65 65)"
                  style={{transition:"stroke-dashoffset 1.5s cubic-bezier(0.4,0,0.2,1)",filter:`drop-shadow(0 0 10px ${c}70)`}}/>
              </svg>
              <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
                <div style={{fontFamily:"'Fraunces',serif",fontSize:38,fontWeight:900,color:c,lineHeight:1}}>{atsScore}</div>
                <div style={{fontSize:11,color:C.ink3,fontWeight:600}}>out of 100</div>
              </div>
            </div>
            <div style={{fontFamily:"'Fraunces',serif",fontSize:17,fontWeight:800,color:C.ink,marginBottom:6}}>
              {atsScore>=75?"Strong Match! 🎉":atsScore>=50?"Moderate Match ⚡":"Needs Improvement 🔧"}
            </div>
            <div style={{fontSize:13,color:C.ink3,lineHeight:1.6}}>
              {atsScore>=75?"Likely to pass ATS screening.":atsScore>=50?"Apply the suggestions to improve.":"Significant improvements needed."}
            </div>
          </div>
          <div style={{height:1,background:C.border,margin:"0 0 20px"}}/>
          <div style={{fontSize:11,fontWeight:800,letterSpacing:"2px",textTransform:"uppercase",color:C.ink3,marginBottom:16}}>SCORE BREAKDOWN</div>
          <Bar label="Keyword Match" value={scoreBreakdown.keywordMatch??0}/>
          <Bar label="Job Relevance" value={scoreBreakdown.relevance??0}/>
          <Bar label="Formatting & Alignment" value={scoreBreakdown.formatting??0}/>
          <Bar label="Completeness" value={scoreBreakdown.completeness??0}/>
        </div>

        {/* Section feedback */}
        <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:20,padding:"28px",boxShadow:"0 2px 8px rgba(28,27,41,0.05)"}}>
          <div style={{fontSize:11,fontWeight:800,letterSpacing:"2px",textTransform:"uppercase",color:C.ink3,marginBottom:20}}>SECTION FEEDBACK</div>
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            {Object.entries(sectionFeedback).map(([k,v])=>(
              <div key={k} style={{padding:"14px 16px",background:C.bg,borderRadius:12,border:`1px solid ${C.border}`,borderLeft:`4px solid ${k==="formatting"?C.amber:C.accent}`}}>
                <div style={{fontFamily:"'Fraunces',serif",fontSize:11,fontWeight:900,textTransform:"uppercase",letterSpacing:"0.8px",color:k==="formatting"?C.amber:C.accent,marginBottom:6}}>{k==="formatting"?"📐 Formatting & Alignment":k}</div>
                <div style={{fontSize:13,color:C.ink2,lineHeight:1.65}}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Alignment Issues Panel */}
      {alignmentIssues && alignmentIssues.length > 0 && (
        <div style={{background:C.white,border:`1.5px solid #FDE68A`,borderRadius:20,padding:"24px 28px",boxShadow:"0 2px 8px rgba(28,27,41,0.05)"}}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}>
            <div style={{width:36,height:36,borderRadius:10,background:C.amberLight,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>📐</div>
            <div>
              <div style={{fontFamily:"'Fraunces',serif",fontSize:16,fontWeight:800,color:C.ink}}>Formatting & Alignment Issues</div>
              <div style={{fontSize:12,color:C.ink3}}>Fix these to improve your formatting score</div>
            </div>
            <span style={{marginLeft:"auto",fontFamily:"'Fraunces',serif",fontWeight:900,fontSize:20,color:C.amber}}>{alignmentIssues.length}</span>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {alignmentIssues.map((issue,i)=>(
              <div key={i} style={{display:"flex",gap:12,alignItems:"flex-start",padding:"12px 14px",background:C.amberLight,borderRadius:10,border:"1px solid #FDE68A"}}>
                <div style={{width:24,height:24,borderRadius:"50%",background:C.amber,color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:800,flexShrink:0}}>!</div>
                <div style={{fontSize:13,color:"#92400E",lineHeight:1.6,fontWeight:500}}>{issue}</div>
              </div>
            ))}
          </div>
          <div style={{marginTop:14,padding:"10px 14px",background:"#FFFBEB",borderRadius:10,border:"1px solid #FDE68A"}}>
            <div style={{fontSize:12,color:"#92400E",fontWeight:600}}>💡 Pro tip: Fixing alignment issues can boost your ATS score by 10–15 points. Use a consistent format throughout.</div>
          </div>
        </div>
      )}
    </div>
  );
}