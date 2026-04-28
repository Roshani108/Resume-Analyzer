import React from "react";
const C={white:"#FFFFFF",ink:"#1C1B29",ink2:"#4A4960",ink3:"#9896B0",accent:"#5B4CF5",accentLight:"#EEEAFF",accentMid:"#B8B0FA",green:"#00C896",greenLight:"#E0FAF4",red:"#FF4458",redLight:"#FFF0F2",amber:"#F59E0B",amberLight:"#FFFBEB",border:"#E8E7F0",bg:"#F7F6F3"};

function MatchBadge({score}){
  const c=score>=80?C.green:score>=60?C.amber:C.red;
  const bg=score>=80?C.greenLight:score>=60?C.amberLight:C.redLight;
  const circ=2*Math.PI*16;
  const off=circ-(score/100)*circ;
  return(
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4,flexShrink:0}}>
      <div style={{position:"relative",width:56,height:56,background:bg,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center"}}>
        <svg width="56" height="56" viewBox="0 0 56 56" style={{position:"absolute"}}>
          <circle cx="28" cy="28" r="16" fill="none" stroke={C.border} strokeWidth="5"/>
          <circle cx="28" cy="28" r="16" fill="none" stroke={c} strokeWidth="5" strokeLinecap="round"
            strokeDasharray={circ} strokeDashoffset={off} transform="rotate(-90 28 28)"/>
        </svg>
        <span style={{fontFamily:"'Fraunces',serif",fontSize:13,fontWeight:900,color:c,position:"relative",zIndex:1}}>{score}</span>
      </div>
      <div style={{fontSize:9,color:C.ink3,fontWeight:800,letterSpacing:"0.5px",textTransform:"uppercase"}}>Match</div>
    </div>
  );
}

export default function JobsPanel({jobs=[],isMock,noApiConfigured}){
  if(noApiConfigured && jobs.length===0){
    return(
      <div style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:20,padding:40,textAlign:"center"}}>
        <div style={{fontSize:44,marginBottom:12}}>💼</div>
        <h3 style={{fontFamily:"'Fraunces',serif",fontSize:20,fontWeight:900,color:C.ink,marginBottom:8}}>No jobs found</h3>
        <p style={{color:C.ink3,fontSize:14}}>Try analyzing again with a different job description.</p>
      </div>
    );
  }

  return(
    <div>
      <div style={{marginBottom:16,padding:"12px 18px",background:C.greenLight,border:`1.5px solid rgba(0,200,150,0.3)`,borderRadius:12,fontSize:13,color:"#00A87E",fontWeight:600,display:"flex",alignItems:"center",gap:8}}>
        🇮🇳 Showing {jobs.length} Indian job portals matched to your skills — click any card to see live listings
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        {jobs.map((job,i)=>(
          <a key={job.id||i}
            href={job.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{textDecoration:"none",display:"block"}}
          >
            <div style={{background:C.white,border:`1.5px solid ${C.border}`,borderRadius:20,padding:"22px 24px",boxShadow:"0 2px 8px rgba(28,27,41,0.05)",transition:"all 0.2s",height:"100%"}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor=C.accentMid;e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.boxShadow="0 12px 36px rgba(28,27,41,0.10)"}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor=C.border;e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="0 2px 8px rgba(28,27,41,0.05)"}}>
              <div style={{display:"flex",gap:14,alignItems:"flex-start"}}>
                {/* Logo */}
                <div style={{width:48,height:48,borderRadius:14,flexShrink:0,background:job.logoColor||C.accent,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Fraunces',serif",fontWeight:900,fontSize:16,color:"#fff",letterSpacing:"-0.5px"}}>
                  {job.logo||job.company?.[0]||"J"}
                </div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4,flexWrap:"wrap"}}>
                    <div style={{fontFamily:"'Fraunces',serif",fontSize:15,fontWeight:800,color:C.ink,lineHeight:1.3}}>{job.title}</div>
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
                    <span style={{fontSize:13,color:C.accent,fontWeight:700}}>{job.company}</span>
                    {job.badge && (
                      <span style={{fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:100,background:C.accentLight,color:C.accent,border:`1px solid ${C.accentMid}`,whiteSpace:"nowrap"}}>{job.badge}</span>
                    )}
                  </div>
                  <div style={{display:"flex",gap:12,fontSize:12,color:C.ink3,marginBottom:10,flexWrap:"wrap"}}>
                    <span>📍 {job.location}</span>
                    <span>💰 {job.salary}</span>
                  </div>
                  <div style={{fontSize:13,color:C.ink2,lineHeight:1.6,marginBottom:14,display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"}}>{job.description}</div>
                  <div style={{display:"inline-flex",alignItems:"center",gap:6,fontSize:13,fontWeight:700,color:C.accent,background:C.accentLight,border:`1.5px solid ${C.accentMid}`,borderRadius:100,padding:"8px 18px"}}>
                    Search Jobs →
                  </div>
                </div>
                <MatchBadge score={job.matchScore}/>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}