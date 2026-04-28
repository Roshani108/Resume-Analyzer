import React, { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import api from "../utils/api";
import toast from "react-hot-toast";

const C = {
  bg: "#F7F6F3", white: "#FFFFFF", ink: "#1C1B29", ink2: "#4A4960", ink3: "#9896B0",
  accent: "#5B4CF5", accentLight: "#EEEAFF", accentMid: "#B8B0FA",
  green: "#00C896", greenLight: "#E0FAF4", red: "#FF4458", redLight: "#FFF0F2",
  amber: "#F59E0B", amberLight: "#FFFBEB", border: "#E8E7F0", border2: "#D0CEEA",
};

const S = {
  nav: { position:"fixed",top:0,left:0,right:0,zIndex:100,background:"rgba(247,246,243,0.92)",backdropFilter:"blur(20px)",borderBottom:`1px solid ${C.border}`,height:64,display:"flex",alignItems:"center",padding:"0 40px",justifyContent:"space-between" },
  logo: { display:"flex",alignItems:"center",gap:10,cursor:"pointer",textDecoration:"none" },
  logoMark: { width:38,height:38,borderRadius:11,background:"linear-gradient(135deg,#5B4CF5,#8B7FF8)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 14px rgba(91,76,245,0.35)" },
  pill: { display:"flex",alignItems:"center",gap:6,background:C.greenLight,border:`1px solid rgba(0,200,150,0.3)`,borderRadius:100,padding:"6px 14px" },
  hero: { background:C.white,borderBottom:`1px solid ${C.border}`,paddingTop:100,paddingBottom:72 },
  badge: { display:"inline-flex",alignItems:"center",gap:8,background:C.accentLight,border:`1.5px solid ${C.accentMid}`,color:C.accent,padding:"8px 18px",borderRadius:100,fontSize:12,fontWeight:700,marginBottom:28,letterSpacing:"0.4px" },
  h1: { fontFamily:"'Fraunces',serif",fontSize:58,fontWeight:900,lineHeight:1.05,letterSpacing:"-2px",marginBottom:24,color:C.ink },
  subtext: { fontSize:18,color:C.ink2,lineHeight:1.7,marginBottom:40,maxWidth:480,fontWeight:400 },
  btnPrimary: { display:"inline-flex",alignItems:"center",gap:10,background:C.accent,color:"#fff",border:"none",padding:"16px 38px",borderRadius:100,fontSize:16,fontWeight:700,cursor:"pointer",boxShadow:"0 6px 28px rgba(91,76,245,0.35)",letterSpacing:"-0.2px",transition:"all 0.22s",fontFamily:"'Plus Jakarta Sans',sans-serif" },
  btnOutline: { display:"inline-flex",alignItems:"center",gap:8,background:"transparent",color:C.ink2,border:`2px solid ${C.border2}`,padding:"15px 28px",borderRadius:100,fontSize:15,fontWeight:600,cursor:"pointer",transition:"all 0.2s",fontFamily:"'Plus Jakarta Sans',sans-serif" },
  section: { padding:"72px 40px",maxWidth:1100,margin:"0 auto" },
  card: { background:C.white,border:`1px solid ${C.border}`,borderRadius:20,boxShadow:"0 2px 8px rgba(28,27,41,0.05)" },
  formCard: { background:C.white,border:`1px solid ${C.border}`,borderRadius:24,boxShadow:"0 8px 40px rgba(28,27,41,0.08)",padding:"44px 48px" },
  eyebrow: { fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:11,fontWeight:800,letterSpacing:"2px",textTransform:"uppercase",color:C.ink3,display:"block",marginBottom:12 },
  stepNum: { width:34,height:34,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Fraunces',serif",fontSize:15,fontWeight:900,color:"#fff",flexShrink:0 },
  divider: { height:1,background:C.border,margin:"28px 0" },
  textarea: { width:"100%",minHeight:180,background:C.bg,border:`1.5px solid ${C.border}`,borderRadius:16,color:C.ink,fontSize:14,padding:"18px 20px",lineHeight:1.75,resize:"vertical",outline:"none",fontFamily:"'Plus Jakarta Sans',sans-serif",transition:"border-color 0.2s",fontWeight:400 },
};

const FEATURES = [
  { icon:"📊", title:"ATS Score", desc:"0–100 match score against any job posting", color:"#EEEAFF", accent:C.accent },
  { icon:"🔑", title:"Missing Keywords", desc:"Every keyword recruiters scan for — highlighted", color:C.redLight, accent:C.red },
  { icon:"✍️", title:"AI Bullet Rewrites", desc:"Stronger bullet points, ready to paste in", color:C.greenLight, accent:C.green },
  { icon:"🎯", title:"Skill Gap Roadmap", desc:"Exactly what to learn and where to learn it", color:C.amberLight, accent:C.amber },
  { icon:"💼", title:"Job Matches", desc:"Live jobs matched and scored to your profile", color:"#EEF8FF", accent:"#0EA5E9" },
];

function HeroIllustration() {
  return (
    <div style={{position:"relative",width:"100%",maxWidth:500,height:420}}>
      {/* bg blobs */}
      <div style={{position:"absolute",top:20,left:40,width:280,height:280,borderRadius:"50%",background:"radial-gradient(circle,#EEEAFF 0%,transparent 70%)",animation:"float 6s ease-in-out infinite"}}/>
      <div style={{position:"absolute",bottom:20,right:20,width:180,height:180,borderRadius:"50%",background:"radial-gradient(circle,#E0FAF4 0%,transparent 70%)",animation:"float 8s 1s ease-in-out infinite"}}/>

      {/* Main resume card */}
      <div style={{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%,-50%)",width:220,height:290,background:C.white,borderRadius:18,boxShadow:"0 20px 60px rgba(28,27,41,0.14)",border:`1px solid ${C.border}`,overflow:"hidden"}}>
        <div style={{height:6,background:"linear-gradient(90deg,#5B4CF5,#8B7FF8)"}}/>
        <div style={{padding:"20px 18px"}}>
          <div style={{width:48,height:48,borderRadius:"50%",background:C.accentLight,margin:"0 auto 12px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>👤</div>
          <div style={{height:9,background:"#1C1B29",borderRadius:6,opacity:0.12,marginBottom:6}}/>
          <div style={{height:6,background:"#1C1B29",borderRadius:6,opacity:0.07,width:"70%",margin:"0 auto 16px"}}/>
          <div style={{height:4,background:C.accent,borderRadius:4,opacity:0.4,width:60,marginBottom:10}}/>
          {[100,80,90,70,85].map((w,i)=><div key={i} style={{height:4,background:"#1C1B29",borderRadius:4,opacity:0.07,width:`${w}%`,marginBottom:7}}/>)}
          <div style={{height:4,background:C.accent,borderRadius:4,opacity:0.4,width:60,marginBottom:10,marginTop:4}}/>
          {[95,75,88].map((w,i)=><div key={i} style={{height:4,background:"#1C1B29",borderRadius:4,opacity:0.07,width:`${w}%`,marginBottom:7}}/>)}
        </div>
      </div>

      {/* ATS Score badge */}
      <div style={{position:"absolute",top:30,right:10,background:C.white,borderRadius:16,padding:"14px 16px",boxShadow:"0 8px 28px rgba(28,27,41,0.12)",border:`1px solid ${C.border}`,minWidth:130,animation:"float 4s ease-in-out infinite"}}>
        <div style={{fontSize:10,fontWeight:800,color:C.ink3,letterSpacing:"1px",textTransform:"uppercase",marginBottom:8}}>ATS SCORE</div>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:42,height:42,borderRadius:"50%",background:"conic-gradient(#5B4CF5 295deg, #EEEAFF 0deg)",display:"flex",alignItems:"center",justifyContent:"center"}}>
            <div style={{width:32,height:32,borderRadius:"50%",background:C.white,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Fraunces',serif",fontSize:13,fontWeight:900,color:C.accent}}>82</div>
          </div>
          <div>
            <div style={{fontFamily:"'Fraunces',serif",fontSize:20,fontWeight:900,color:C.accent,lineHeight:1}}>82</div>
            <div style={{fontSize:10,color:C.green,fontWeight:700}}>Strong ✓</div>
          </div>
        </div>
      </div>

      {/* Missing keywords badge */}
      <div style={{position:"absolute",bottom:80,left:0,background:C.white,borderRadius:14,padding:"12px 14px",boxShadow:"0 6px 20px rgba(28,27,41,0.1)",border:`1px solid ${C.border}`,animation:"float 5s 0.5s ease-in-out infinite"}}>
        <div style={{fontSize:10,fontWeight:800,color:C.red,letterSpacing:"0.8px",marginBottom:6}}>MISSING KEYWORDS</div>
        <div style={{display:"flex",gap:5,flexWrap:"wrap",maxWidth:140}}>
          {["React","TypeScript","AWS"].map(k=><span key={k} style={{background:C.redLight,color:C.red,fontSize:10,fontWeight:700,padding:"3px 8px",borderRadius:100}}>{k}</span>)}
        </div>
      </div>

      {/* Job match badge */}
      <div style={{position:"absolute",bottom:30,right:5,background:C.white,borderRadius:14,padding:"12px 16px",boxShadow:"0 6px 20px rgba(28,27,41,0.1)",border:`1px solid ${C.border}`,animation:"float 7s 1s ease-in-out infinite"}}>
        <div style={{fontSize:10,fontWeight:800,color:C.ink3,letterSpacing:"0.8px",marginBottom:6}}>TOP JOB MATCH</div>
        <div style={{fontSize:12,fontWeight:700,color:C.ink,marginBottom:2}}>Senior React Developer</div>
        <div style={{display:"flex",alignItems:"center",gap:6}}>
          <div style={{background:C.greenLight,color:C.green,fontSize:10,fontWeight:800,padding:"3px 10px",borderRadius:100}}>94% Match</div>
        </div>
      </div>
    </div>
  );
}

export default function UploadPage({ onDone }) {
  const [file, setFile] = useState(null);
  const [jd, setJd] = useState("");
  const [loading, setLoading] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const STEPS = ["Reading your resume…","Analyzing with AI…","Scoring ATS compatibility…","Finding matching jobs…"];

  const onDrop = useCallback((accepted) => {
    const f = accepted[0];
    if (f?.type === "application/pdf") { setFile(f); toast.success("Resume uploaded!"); }
    else toast.error("PDF files only please");
  }, []);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, accept:{"application/pdf":[".pdf"]}, maxFiles:1 });

  const analyze = async () => {
    if (!file) return toast.error("Upload your resume PDF first");
    if (!jd.trim() || jd.trim().length < 30) return toast.error("Paste the full job description");
    setLoading(true); setStepIdx(0);
    try {
      const fd = new FormData();
      fd.append("resume", file); fd.append("jobDescription", jd);
      setStepIdx(1);
      const res = await api.post("/api/analyze", fd, { headers:{"Content-Type":"multipart/form-data"} });
      setStepIdx(2);
      const skills = res.data.analysis?.extractedSkills || [];
      setStepIdx(3);
      const jobsRes = await api.post("/api/jobs", { skills, location: "india" });
      onDone({ ...res.data, jobs: jobsRes.data.jobs, jobsAreMock: jobsRes.data.isMock, noApiConfigured: jobsRes.data.noApiConfigured });
      toast.success("Analysis complete! 🎉");
    } catch (err) {
      const msg = err.response?.data?.error || "Something went wrong";
      toast.error(msg);
    } finally { setLoading(false); setStepIdx(0); }
  };

  return (
    <div style={{minHeight:"100vh",background:C.bg}}>
      {/* NAV */}
      <nav style={S.nav}>
        <div style={S.logo}>
          <div style={S.logoMark}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <rect x="3" y="3" width="14" height="2.5" rx="1.25" fill="white"/>
              <rect x="3" y="7.5" width="10" height="2" rx="1" fill="white" opacity="0.75"/>
              <rect x="3" y="11.5" width="12" height="2" rx="1" fill="white" opacity="0.75"/>
              <circle cx="15" cy="15" r="3.5" fill="white" opacity="0.95"/>
              <path d="M13.5 15l1 1.2 2.2-2.2" stroke="#5B4CF5" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span style={{fontFamily:"'Fraunces',serif",fontSize:20,fontWeight:900,color:C.ink,letterSpacing:"-0.5px"}}>ResumeAI</span>
        </div>
        <div style={S.pill}>
          <div style={{width:7,height:7,borderRadius:"50%",background:C.green,animation:"pulse 2s infinite"}}/>
          <span style={{fontSize:12,color:"#00A87E",fontWeight:700}}>AI Online</span>
        </div>
      </nav>

      {/* HERO */}
      <div style={S.hero}>
        <div style={{maxWidth:1100,margin:"0 auto",padding:"0 40px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:60,alignItems:"center"}}>
          <div style={{animation:"fadeUp 0.6s ease both"}}>
            <div style={S.badge}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1l1.8 3.6L13 5.5l-3 2.9.7 4.1L7 10.5l-3.7 2 .7-4.1-3-2.9 4.2-.9z" fill="currentColor"/></svg>
              Powered by GPT-4o Mini
            </div>
            <h1 style={S.h1}>
              Beat ATS.<br/>
              <span style={{background:"linear-gradient(135deg,#5B4CF5 0%,#A78BFA 50%,#5B4CF5 100%)",backgroundSize:"200% auto",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",animation:"shimmer 4s linear infinite"}}>
                Land the Job.
              </span>
            </h1>
            <p style={S.subtext}>Upload your resume, paste a job description. Get your ATS score, missing keywords, AI-improved bullets, and matching jobs — in 20 seconds.</p>
            <div style={{display:"flex",gap:14,alignItems:"center",flexWrap:"wrap"}}>
              <button style={S.btnPrimary} onClick={()=>document.getElementById("form-section").scrollIntoView({behavior:"smooth"})}
                onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.boxShadow="0 12px 40px rgba(91,76,245,0.45)"}}
                onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="0 6px 28px rgba(91,76,245,0.35)"}}>
                Analyze My Resume
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3.5 9h11M10 4.5L14.5 9 10 13.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
              <div style={{fontSize:13,color:C.ink3,display:"flex",alignItems:"center",gap:6}}>
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><circle cx="7.5" cy="7.5" r="6.5" stroke={C.ink3} strokeWidth="1.3"/><path d="M7.5 4.5v3.5l2 2" stroke={C.ink3} strokeWidth="1.3" strokeLinecap="round"/></svg>
                ~20 seconds
              </div>
            </div>
            {/* Stats row */}
            <div style={{display:"flex",gap:32,marginTop:44,paddingTop:36,borderTop:`1px solid ${C.border}`}}>
              {[["Free to start","No credit card"],["GPT-4o Mini","Latest AI model"],["ATS-Optimized","Beat the bots"]].map(([a,b])=>(
                <div key={a}>
                  <div style={{fontFamily:"'Fraunces',serif",fontSize:15,fontWeight:800,color:C.ink,marginBottom:2}}>{a}</div>
                  <div style={{fontSize:12,color:C.ink3}}>{b}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{display:"flex",justifyContent:"center",animation:"fadeUp 0.7s 0.1s ease both"}}>
            <HeroIllustration/>
          </div>
        </div>
      </div>

      {/* FEATURES STRIP */}
      <div style={{background:C.white,borderBottom:`1px solid ${C.border}`,padding:"48px 40px"}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:36}}>
            <span style={S.eyebrow}>What you get</span>
            <h2 style={{fontFamily:"'Fraunces',serif",fontSize:36,fontWeight:900,letterSpacing:"-1px",color:C.ink}}>Everything in one analysis</h2>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:16}}>
            {FEATURES.map((f,i)=>(
              <div key={i} style={{...S.card,padding:"22px 18px",borderRadius:18,transition:"all 0.2s",cursor:"default",animation:`fadeUp 0.5s ${i*0.08}s ease both`}}
                onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-4px)";e.currentTarget.style.boxShadow="0 12px 36px rgba(28,27,41,0.1)"}}
                onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="0 2px 8px rgba(28,27,41,0.05)"}}>
                <div style={{width:46,height:46,borderRadius:14,background:f.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,marginBottom:14}}>{f.icon}</div>
                <div style={{fontFamily:"'Fraunces',serif",fontSize:15,fontWeight:800,color:C.ink,marginBottom:6}}>{f.title}</div>
                <div style={{fontSize:12,color:C.ink3,lineHeight:1.55}}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FORM */}
      <div id="form-section" style={{padding:"80px 40px",maxWidth:820,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:44}}>
          <span style={S.eyebrow}>Get started free</span>
          <h2 style={{fontFamily:"'Fraunces',serif",fontSize:40,fontWeight:900,letterSpacing:"-1.5px",color:C.ink,marginBottom:12}}>Analyze your resume now</h2>
          <p style={{fontSize:16,color:C.ink2}}>Two steps. No sign-up required.</p>
        </div>

        <div style={S.formCard}>
          {/* Step 1 */}
          <div style={{marginBottom:28}}>
            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:18}}>
              <div style={{...S.stepNum,background:C.accent}}>1</div>
              <span style={{fontFamily:"'Fraunces',serif",fontSize:18,fontWeight:800,color:C.ink}}>Upload your resume</span>
              <span style={{marginLeft:"auto",fontSize:12,color:C.ink3,background:C.bg,padding:"4px 12px",borderRadius:100,border:`1px solid ${C.border}`,fontWeight:600}}>PDF only</span>
            </div>
            <div {...getRootProps()} style={{
              border:`2px dashed ${isDragActive?C.accent:file?C.green:C.border2}`,
              borderRadius:18,padding:"40px 28px",textAlign:"center",cursor:"pointer",
              background:isDragActive?C.accentLight:file?C.greenLight:C.bg,
              transition:"all 0.2s",
            }}>
              <input {...getInputProps()}/>
              {file ? (
                <>
                  <div style={{width:56,height:56,borderRadius:16,background:C.greenLight,margin:"0 auto 14px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,border:`2px solid rgba(0,200,150,0.3)`}}>✅</div>
                  <div style={{fontFamily:"'Fraunces',serif",fontWeight:800,color:"#00A87E",fontSize:16,marginBottom:4}}>{file.name}</div>
                  <div style={{fontSize:13,color:C.ink3}}>{(file.size/1024).toFixed(1)} KB · Click to replace</div>
                </>
              ) : (
                <>
                  <div style={{width:60,height:60,borderRadius:18,background:C.accentLight,margin:"0 auto 16px",display:"flex",alignItems:"center",justifyContent:"center",border:`2px dashed ${C.accentMid}`}}>
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <path d="M14 18V10M11 13l3-3 3 3" stroke={C.accent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M23 19A5 5 0 0018 14h-1.5A7 7 0 104 17.5" stroke={C.accent} strokeWidth="1.8" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <div style={{fontFamily:"'Fraunces',serif",fontWeight:800,color:C.ink,fontSize:17,marginBottom:6}}>{isDragActive?"Drop it here!":"Drag & drop your resume"}</div>
                  <div style={{fontSize:14,color:C.ink3}}>or <span style={{color:C.accent,fontWeight:700,textDecoration:"underline"}}>browse files</span></div>
                </>
              )}
            </div>
          </div>

          <div style={S.divider}/>

          {/* Step 2 */}
          <div style={{marginBottom:32}}>
            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:18}}>
              <div style={{...S.stepNum,background:C.ink}}> 2</div>
              <span style={{fontFamily:"'Fraunces',serif",fontSize:18,fontWeight:800,color:C.ink}}>Paste the job description</span>
              <span style={{marginLeft:"auto",fontSize:12,color:jd.length>0&&jd.length<30?C.red:C.ink3,background:C.bg,padding:"4px 12px",borderRadius:100,border:`1px solid ${C.border}`,fontWeight:600}}>{jd.length} chars</span>
            </div>
            <textarea value={jd} onChange={e=>setJd(e.target.value)} style={S.textarea}
              placeholder={"Paste the full job description here...\n\nExample: We are looking for a Software Engineer with 3+ years of experience in React, Node.js, and AWS. The candidate should have strong problem-solving skills..."}
              onFocus={e=>e.target.style.borderColor=C.accent}
              onBlur={e=>e.target.style.borderColor=C.border}
            />
          </div>

          {/* CTA */}
          {loading ? (
            <div style={{textAlign:"center",padding:"16px 0"}}>
              <div style={{width:48,height:48,border:`3px solid ${C.accentLight}`,borderTopColor:C.accent,borderRadius:"50%",animation:"spin 0.75s linear infinite",margin:"0 auto 20px"}}/>
              <div style={{fontFamily:"'Fraunces',serif",fontSize:17,fontWeight:800,color:C.ink,marginBottom:8}}>{STEPS[stepIdx]}</div>
              <div style={{fontSize:13,color:C.ink3,marginBottom:20}}>This usually takes 15–30 seconds</div>
              <div style={{display:"flex",gap:8,justifyContent:"center"}}>
                {STEPS.map((_,i)=>(
                  <div key={i} style={{width:32,height:5,borderRadius:100,background:i<stepIdx?C.green:i===stepIdx?C.accent:C.border,transition:"background 0.4s"}}/>
                ))}
              </div>
            </div>
          ) : (
            <button style={{...S.btnPrimary,width:"100%",justifyContent:"center",padding:"18px 24px",borderRadius:16,fontSize:17}}
              onClick={analyze}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 14px 44px rgba(91,76,245,0.45)"}}
              onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="0 6px 28px rgba(91,76,245,0.35)"}}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 2l2.4 4.9L18 7.6l-4 3.9.95 5.5L10 14.5l-4.95 2.5L6 11.5 2 7.6l5.6-.7z" fill="white" opacity="0.9"/></svg>
              Analyze My Resume
            </button>
          )}

          {/* Privacy note */}
          <div style={{textAlign:"center",marginTop:18,display:"flex",gap:20,justifyContent:"center",flexWrap:"wrap"}}>
            {["🔒 Your data stays private","⚡ Results in ~20 seconds","🎯 ATS-optimized insights"].map(t=>(
              <span key={t} style={{fontSize:12,color:C.ink3}}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div style={{background:C.white,borderTop:`1px solid ${C.border}`,padding:"28px 40px",textAlign:"center"}}>
        <div style={{fontFamily:"'Fraunces',serif",fontSize:18,fontWeight:900,color:C.ink,marginBottom:6}}>ResumeAI</div>
        <div style={{fontSize:13,color:C.ink3}}>Built with GPT-4o Mini · Beat ATS · Land More Interviews</div>
      </div>
    </div>
  );
}