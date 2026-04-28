import React, { useState } from "react";
import { Toaster } from "react-hot-toast";
import UploadPage from "./pages/UploadPage";
import ResultsPage from "./pages/ResultsPage";

export default function App() {
  const [result, setResult] = useState(null);
  return (
    <>
      <Toaster position="top-right" toastOptions={{
        style:{background:"#fff",color:"#1C1B29",border:"1px solid #E8E7F0",borderRadius:"14px",fontSize:"14px",fontFamily:"'Plus Jakarta Sans',sans-serif",boxShadow:"0 8px 32px rgba(28,27,41,0.12)"},
        success:{iconTheme:{primary:"#00C896",secondary:"#fff"}},
        error:{iconTheme:{primary:"#FF4458",secondary:"#fff"}},
      }}/>
      {!result ? <UploadPage onDone={setResult}/> : <ResultsPage result={result} onReset={()=>setResult(null)}/>}
    </>
  );
}
