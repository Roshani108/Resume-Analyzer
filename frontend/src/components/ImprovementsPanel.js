import React,{useState} from "react";
import toast from "react-hot-toast";
const C={white:"#FFFFFF",ink:"#1C1B29",ink2:"#4A4960",ink3:"#9896B0",accent:"#5B4CF5",accentLight:"#EEEAFF",green:"#00C896",greenLight:"#E0FAF4",red:"#FF4458",redLight:"#FFF0F2",border:"#E8E7F0",bg:"#F7F6F3"};
export default function ImprovementsPanel({analysis}){
  const{improvements=[],improvedBullets=[]}=analysis;
  const[copied,setCopied]=useState(null);
  const copy=(t,i)=>{navigator.clipboard.writeText(t);setCopied(i);toast.success("Copied!");setTimeout(()=>setCopied(null),2000)};
  return(
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:20,padding:"28px",boxShadow:"0 2px 8px rgba(28,27,41,0.05)"}}>
        <div style={{fontSize:11,fontWeight:800,letterSpacing:"2px",textTransform:"uppercase",color:C.ink3,marginBottom:20}}>ACTIONABLE SUGGESTIONS</div>
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {improvements.map((tip,i)=>(
            <div key={i} style={{display:"flex",gap:14,padding:"16px 18px",background:C.bg,borderRadius:14,border:`1px solid ${C.border}`,alignItems:"flex-start"}}>
              <div style={{width:30,height:30,borderRadius:"50%",background:C.accentLight,color:C.accent,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Fraunces',serif",fontSize:13,fontWeight:900,flexShrink:0}}>{i+1}</div>
              <div style={{fontSize:14,color:C.ink2,lineHeight:1.65,paddingTop:2}}>{tip}</div>
            </div>
          ))}
        </div>
      </div>
      {improvedBullets.length>0&&(
        <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:20,padding:"28px",boxShadow:"0 2px 8px rgba(28,27,41,0.05)"}}>
          <div style={{fontSize:11,fontWeight:800,letterSpacing:"2px",textTransform:"uppercase",color:C.ink3,marginBottom:6}}>AI-REWRITTEN BULLET POINTS</div>
          <p style={{fontSize:13,color:C.ink3,marginBottom:20}}>Copy these improved versions directly into your resume.</p>
          <div style={{display:"flex",flexDirection:"column",gap:16}}>
            {improvedBullets.map((b,i)=>(
              <div key={i} style={{border:`1.5px solid ${C.border}`,borderRadius:16,overflow:"hidden"}}>
                <div style={{padding:"14px 18px",background:C.redLight,borderBottom:`1px solid ${C.border}`}}>
                  <div style={{fontSize:10,fontWeight:800,color:C.red,letterSpacing:"1px",textTransform:"uppercase",marginBottom:6}}>ORIGINAL</div>
                  <div style={{fontSize:13,color:C.ink3,lineHeight:1.6}}>{b.original}</div>
                </div>
                <div style={{padding:"14px 18px",background:C.white,display:"flex",gap:12,justifyContent:"space-between",alignItems:"flex-start"}}>
                  <div style={{flex:1}}>
                    <div style={{fontSize:10,fontWeight:800,color:"#00A87E",letterSpacing:"1px",textTransform:"uppercase",marginBottom:6}}>IMPROVED</div>
                    <div style={{fontSize:14,color:C.ink,lineHeight:1.65,fontWeight:500}}>{b.improved}</div>
                  </div>
                  <button onClick={()=>copy(b.improved,i)} style={{flexShrink:0,padding:"8px 18px",borderRadius:100,border:`1.5px solid ${C.border}`,cursor:"pointer",fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:12,fontWeight:700,background:copied===i?C.greenLight:C.white,color:copied===i?"#00A87E":C.ink3,transition:"all 0.2s"}}>
                    {copied===i?"✓ Copied":"Copy"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
