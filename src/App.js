import { useState, useCallback, useRef, useEffect } from "react";

const JAZ_LOGO = "data:image/jpeg;base64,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";

// ── CONFIG ────────────────────────────────────────────────────────────────────
const GOOGLE_CLIENT_ID = "94599374727-d5nhuvqfes1vlpj8buf2n3h8hhu2lnem.apps.googleusercontent.com";
const DRIVE_SCOPE = "https://www.googleapis.com/auth/drive.file";

// ── DESIGN TOKENS ─────────────────────────────────────────────────────────────
const C = {
  bg:"#f5f5f7", surface:"#ffffff", border:"#e4e4e7",
  accent:"#1a7fd4", accentSoft:"#e0f2fe",
  green:"#16a34a", greenSoft:"#dcfce7",
  red:"#dc2626", redSoft:"#fee2e2",
  amber:"#d97706", amberSoft:"#fef3c7",
  text:"#111118", sub:"#52525b", muted:"#a1a1aa",
};

// ── CRYPTO ────────────────────────────────────────────────────────────────────
async function deriveKey(password, salt) {
  const km = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey(
    { name:"PBKDF2", salt, iterations:100000, hash:"SHA-256" },
    km, { name:"AES-GCM", length:256 }, false, ["encrypt","decrypt"]
  );
}
async function encryptFile(file, password) {
  const buf  = await file.arrayBuffer();
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv   = crypto.getRandomValues(new Uint8Array(12));
  const key  = await deriveKey(password, salt);
  const enc  = await crypto.subtle.encrypt({ name:"AES-GCM", iv }, key, buf);
  const magic = new Uint8Array([74,65,90,49]);
  const out  = new Uint8Array(4+16+12+enc.byteLength);
  out.set(magic,0); out.set(salt,4); out.set(iv,20); out.set(new Uint8Array(enc),32);
  return new Blob([out], { type:"application/octet-stream" });
}
async function decryptFile(file, password) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (String.fromCharCode(...bytes.slice(0,4)) !== "JAZ1") throw new Error("Not a JAZ file or wrong key");
  const key = await deriveKey(password, bytes.slice(4,20));
  const dec = await crypto.subtle.decrypt({ name:"AES-GCM", iv:bytes.slice(20,32) }, key, bytes.slice(32));
  return new Blob([dec]);
}
function generateKey() {
  return btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(24)))).slice(0,32);
}

// ── KEY FILE ──────────────────────────────────────────────────────────────────
function downloadKeyFile(key) {
  const data = JSON.stringify({ version:"JAZ1", key, created: new Date().toISOString() });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([data],{type:"application/json"}));
  a.download = `jaz-key-${Date.now()}.jazkey`;
  a.click();
}
async function readKeyFile(file) {
  const json = JSON.parse(await file.text());
  if (!json.key) throw new Error("Invalid .jazkey file");
  return json.key;
}

// ── GOOGLE DRIVE ──────────────────────────────────────────────────────────────
function loadGIS() {
  return new Promise(res => {
    if (window.google) return res();
    const s = document.createElement("script");
    s.src = "https://accounts.google.com/gsi/client";
    s.onload = res;
    document.head.appendChild(s);
  });
}
async function getAccessToken(clientId) {
  await loadGIS();
  return new Promise((resolve, reject) => {
    const tid = setTimeout(() => reject(new Error("Timed out — close popup and try again")), 25000);
    window.google.accounts.oauth2.initTokenClient({
      client_id: clientId, scope: DRIVE_SCOPE,
      callback: r => { clearTimeout(tid); r.error ? reject(new Error(r.error)) : resolve(r.access_token); },
    }).requestAccessToken();
  });
}
async function driveUpload(blob, filename, token, onPct) {
  const loc = await fetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable",{
    method:"POST",
    headers:{ Authorization:`Bearer ${token}`, "Content-Type":"application/json; charset=UTF-8",
      "X-Upload-Content-Type":"application/octet-stream", "X-Upload-Content-Length":blob.size },
    body: JSON.stringify({ name:filename, mimeType:"application/octet-stream" }),
  }).then(r=>{ if(!r.ok) throw new Error("Init failed"); return r.headers.get("Location"); });
  return new Promise((resolve,reject)=>{
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", loc);
    xhr.setRequestHeader("Content-Type","application/octet-stream");
    xhr.upload.onprogress = e => e.lengthComputable && onPct(Math.round(e.loaded/e.total*100));
    xhr.onload = () => {
      if (xhr.status===200||xhr.status===201) {
        const d = JSON.parse(xhr.responseText);
        resolve({ id:d.id, link:`https://drive.google.com/file/d/${d.id}/view` });
      } else reject(new Error(`Upload ${xhr.status}`));
    };
    xhr.onerror = () => reject(new Error("Network error"));
    xhr.send(blob);
  });
}
async function driveListJaz(token) {
  const res = await fetch(
    "https://www.googleapis.com/drive/v3/files?q=name+contains+'.jaz'&fields=files(id,name,size,modifiedTime)",
    { headers:{ Authorization:`Bearer ${token}` } }
  );
  const d = await res.json();
  return d.files||[];
}
async function driveDownload(fileId, token) {
  const res = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`,
    { headers:{ Authorization:`Bearer ${token}` } });
  return res.blob();
}

// ── SMALL UI BITS ─────────────────────────────────────────────────────────────
const Card = ({children,style}) => (
  <div style={{background:C.surface,border:`1.5px solid ${C.border}`,borderRadius:14,padding:20,...style}}>{children}</div>
);
const Sec = ({children}) => (
  <div style={{fontSize:11,fontWeight:700,color:C.muted,letterSpacing:1.2,textTransform:"uppercase",marginBottom:12}}>{children}</div>
);
const Badge = ({label,color=C.accent,bg=C.accentSoft}) => (
  <span style={{fontSize:10,fontWeight:700,letterSpacing:.8,padding:"3px 9px",borderRadius:6,background:bg,color,fontFamily:"'DM Mono',monospace",textTransform:"uppercase",whiteSpace:"nowrap"}}>{label}</span>
);
const Hr = () => <div style={{height:1,background:C.border,margin:"12px 0"}} />;

function Btn({children,onClick,variant="primary",disabled,full,size="md",loading}) {
  const p = size==="sm"?"6px 14px":"10px 22px";
  const f = size==="sm"?11:13;
  const V = {
    primary:{background:disabled||loading?"#1a7fd499":"linear-gradient(135deg,#1de9c6,#1a6cff)",color:"#fff",border:"none"},
    outline:{background:"#fff",color:"#1a7fd4",border:"1.5px solid #1a7fd4"},
    ghost:  {background:"transparent",color:C.sub,border:`1.5px solid ${C.border}`},
    danger: {background:C.red,color:"#fff",border:"none"},
    success:{background:C.green,color:"#fff",border:"none"},
    teal:   {background:"linear-gradient(135deg,#1de9c6,#0ea5e9)",color:"#fff",border:"none"},
    google: {background:"#fff",color:"#444",border:`1.5px solid ${C.border}`,boxShadow:"0 1px 4px #0000001a"},
  };
  return (
    <button onClick={onClick} disabled={disabled||loading} style={{
      ...V[variant],padding:p,borderRadius:9,cursor:disabled||loading?"not-allowed":"pointer",
      fontFamily:"'DM Mono',monospace",fontSize:f,fontWeight:600,letterSpacing:.5,
      opacity:disabled?.45:1,transition:"all .15s",width:full?"100%":"auto",
      display:"inline-flex",alignItems:"center",justifyContent:"center",gap:7,
    }}>
      {loading&&<span style={{width:12,height:12,border:"2px solid currentColor",borderTopColor:"transparent",borderRadius:"50%",animation:"spin .7s linear infinite",display:"inline-block"}}/>}
      {children}
    </button>
  );
}

function Input({value,onChange,type="text",placeholder,label,right}) {
  const [foc,setFoc]=useState(false);
  return (
    <div style={{width:"100%"}}>
      {label&&<div style={{fontSize:11,fontWeight:600,color:C.sub,marginBottom:6,letterSpacing:.5,textTransform:"uppercase"}}>{label}</div>}
      <div style={{position:"relative"}}>
        <input type={type} value={value} onChange={onChange} placeholder={placeholder}
          onFocus={()=>setFoc(true)} onBlur={()=>setFoc(false)}
          style={{width:"100%",padding:right?"10px 44px 10px 14px":"10px 14px",border:`1.5px solid ${foc?C.accent:C.border}`,
            borderRadius:9,fontSize:13,fontFamily:"'DM Mono',monospace",color:C.text,
            background:C.surface,outline:"none",boxSizing:"border-box",transition:"border .15s"}}/>
        {right&&<div style={{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)"}}>{right}</div>}
      </div>
    </div>
  );
}

// ── KEY CARD ──────────────────────────────────────────────────────────────────
function KeyCard({password,setPassword,onGenerate,onDownloadKey,onLoadKey,keyFileRef,keyLoaded}) {
  const [show,setShow]=useState(false);
  const len=password.length;
  const bars=[
    {min:0,label:"",c:C.border},{min:1,label:"Weak",c:C.red},
    {min:8,label:"Fair",c:C.amber},{min:16,label:"Good",c:"#2563eb"},
    {min:24,label:"Strong",c:C.green},
  ];
  const cur=[...bars].reverse().find(b=>len>=b.min);
  const idx=bars.findIndex(b=>b===cur);
  return (
    <Card>
      <Sec>🔑 Encryption Key</Sec>
      <div style={{display:"flex",gap:12,alignItems:"flex-end"}}>
        <div style={{flex:1}}>
          <Input type={show?"text":"password"} value={password} onChange={e=>setPassword(e.target.value)}
            placeholder="Load .jazkey file or generate below →"
            right={<button onClick={()=>setShow(p=>!p)} style={{background:"none",border:"none",cursor:"pointer",fontSize:15,color:C.muted}}>{show?"🙈":"👁"}</button>}
          />
          <div style={{display:"flex",alignItems:"center",gap:8,marginTop:8}}>
            <div style={{display:"flex",gap:4,flex:1}}>
              {[1,2,3,4].map(i=>(
                <div key={i} style={{height:4,flex:1,borderRadius:99,background:i<=idx?cur.c:C.border,transition:"background .2s"}}/>
              ))}
            </div>
            {cur?.label&&<span style={{fontSize:11,fontWeight:600,color:cur.c,minWidth:44}}>{cur.label}</span>}
          </div>
        </div>
        <Btn variant="outline" onClick={onGenerate}>✨ Generate</Btn>
      </div>
      <div style={{marginTop:12,display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}}>
        <Btn size="sm" variant="teal" onClick={onDownloadKey} disabled={!password}>⬇ Download .jazkey</Btn>
        <Btn size="sm" variant="ghost" onClick={()=>keyFileRef.current.click()}>📂 Load .jazkey file</Btn>
        <input ref={keyFileRef} type="file" accept=".jazkey" style={{display:"none"}} onChange={onLoadKey}/>
        {keyLoaded&&<Badge label="✓ Key loaded" color={C.green} bg={C.greenSoft}/>}
      </div>
      <div style={{marginTop:10,fontSize:11,color:C.muted,lineHeight:1.6,padding:"8px 12px",background:C.bg,borderRadius:8}}>
        💡 <strong>Flow:</strong> Generate → <strong>Download .jazkey</strong> (keep it safe!) → Encrypt files → Upload to Drive → Load same .jazkey → Decrypt from Drive anytime!
      </div>
    </Card>
  );
}

// ── FILE ROW ──────────────────────────────────────────────────────────────────
function FileRow({file,status,progress,onRemove}) {
  const ext=file.name.split(".").pop().toUpperCase().slice(0,4);
  const sz=file.size>1048576?(file.size/1048576).toFixed(1)+" MB":(file.size/1024).toFixed(1)+" KB";
  const S={
    idle:    {label:"Ready",bg:C.border+"50",c:C.sub},
    working: {label:"Processing",bg:C.accentSoft,c:C.accent},
    done:    {label:"Done ✓",bg:C.greenSoft,c:C.green},
    error:   {label:"Failed",bg:C.redSoft,c:C.red},
  };
  const s=S[status]||S.idle;
  return (
    <div style={{background:C.surface,border:`1.5px solid ${status==="done"?"#bbf7d0":C.border}`,borderRadius:10,padding:"11px 14px",position:"relative",overflow:"hidden"}}>
      {status==="working"&&<div style={{position:"absolute",bottom:0,left:0,height:3,width:`${progress}%`,background:"linear-gradient(90deg,#1de9c6,#1a6cff)",transition:"width .25s"}}/>}
      <div style={{display:"flex",alignItems:"center",gap:12}}>
        <div style={{width:38,height:38,borderRadius:8,background:"linear-gradient(135deg,#e0fdf4,#e0f2fe)",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
          <span style={{fontSize:9,fontWeight:800,color:"#1a7fd4",fontFamily:"'DM Mono',monospace"}}>{ext}</span>
        </div>
        <div style={{flex:1,minWidth:0}}>
          <div style={{fontSize:13,fontWeight:600,color:C.text,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{file.name}</div>
          <div style={{fontSize:11,color:C.muted,marginTop:1}}>{sz}</div>
        </div>
        <Badge label={s.label} color={s.c} bg={s.bg}/>
        {status!=="working"&&<button onClick={onRemove} style={{background:"none",border:"none",cursor:"pointer",color:C.muted,fontSize:18,lineHeight:1,padding:"0 2px",flexShrink:0}}>×</button>}
      </div>
    </div>
  );
}

// ── DRIVE UPLOAD PANEL ────────────────────────────────────────────────────────
function DriveUploadPanel({results,accessToken,onConnect,onUploadAll,uploadStatuses,uploadProgresses,isConnecting,onSignOut}) {
  const connected=!!accessToken;
  return (
    <Card>
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}>
        <div style={{width:34,height:34,borderRadius:8,background:connected?C.greenSoft:C.accentSoft,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>☁️</div>
        <div style={{flex:1}}>
          <div style={{fontSize:14,fontWeight:700}}>Google Drive</div>
          <div style={{fontSize:11,color:C.muted}}>{connected?"Connected — ready to upload":"Connect to upload encrypted files"}</div>
        </div>
        <Badge label={connected?"Connected":"Not Connected"} color={connected?C.green:C.sub} bg={connected?C.greenSoft:C.border+"80"}/>
        {connected&&<button onClick={onSignOut} style={{background:"none",border:`1.5px solid ${C.border}`,borderRadius:7,padding:"3px 10px",fontSize:11,color:C.muted,cursor:"pointer",fontFamily:"'DM Mono',monospace"}}>Sign out</button>}
      </div>
      <Hr/>
      {!connected?(
        <div style={{display:"flex",flexDirection:"column",gap:10,marginTop:8}}>
          <Btn variant="google" onClick={onConnect} full loading={isConnecting}>
            <svg width="16" height="16" viewBox="0 0 48 48">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
              <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.29-8.16 2.29-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
            </svg>
            {isConnecting?"Connecting...":"Sign in with Google"}
          </Btn>
          <div style={{fontSize:11,color:C.muted,padding:"8px 12px",background:C.bg,borderRadius:8,lineHeight:1.6}}>
            🔒 JAZ uses <strong>drive.file</strong> scope — only sees files it creates.
          </div>
        </div>
      ):(
        <div style={{display:"flex",flexDirection:"column",gap:8,marginTop:8}}>
          {results.length===0?(
            <div style={{textAlign:"center",padding:"20px 0",color:C.muted,fontSize:12}}>Encrypt files first, then upload here ↑</div>
          ):(
            <>
              {results.map((r,i)=>{
                const us=uploadStatuses[i]; const up=uploadProgresses[i]||0;
                return (
                  <div key={i} style={{padding:"10px 12px",background:C.bg,borderRadius:9,border:`1.5px solid ${us==="done"?"#bbf7d0":C.border}`,position:"relative",overflow:"hidden"}}>
                    {us==="uploading"&&<div style={{position:"absolute",bottom:0,left:0,height:3,width:`${up}%`,background:C.green,transition:"width .3s"}}/>}
                    <div style={{display:"flex",alignItems:"center",gap:10}}>
                      <span style={{fontSize:16}}>🔒</span>
                      <div style={{flex:1,minWidth:0}}>
                        <div style={{fontSize:12,fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{r.name}</div>
                        <div style={{fontSize:10,color:C.muted}}>{(r.size/1024).toFixed(1)} KB</div>
                      </div>
                      {us==="done"
                        ?<a href={r.driveLink} target="_blank" rel="noreferrer"><Badge label="View in Drive →" color={C.green} bg={C.greenSoft}/></a>
                        :<Badge label={us==="uploading"?`${up}%`:"Pending"} color={us==="uploading"?C.accent:C.sub} bg={us==="uploading"?C.accentSoft:C.border+"80"}/>
                      }
                    </div>
                  </div>
                );
              })}
              <Btn variant="outline" onClick={onUploadAll} full disabled={results.every((_,i)=>uploadStatuses[i]==="done")}>
                ☁️ Upload All to Drive
              </Btn>
            </>
          )}
        </div>
      )}
    </Card>
  );
}

// ── DECRYPT FROM DRIVE ────────────────────────────────────────────────────────
function DriveDecryptPanel({accessToken,password,onConnect,isConnecting,onSignOut,addLog}) {
  const [files,setFiles]=useState([]);
  const [loading,setLoading]=useState(false);
  const [busy,setBusy]=useState(null);
  const connected=!!accessToken;

  const fetchFiles=async()=>{
    setLoading(true);
    try {
      const f=await driveListJaz(accessToken);
      setFiles(f);
      addLog(`Found ${f.length} encrypted file(s) in Drive`,"success");
    } catch(e){ addLog(`Drive list error: ${e.message}`,"error"); }
    setLoading(false);
  };

  const decrypt=async(f)=>{
    if(!password){addLog("Load your .jazkey file first!","warn");return;}
    setBusy(f.id);
    try {
      const blob=await driveDownload(f.id,accessToken);
      const decBlob=await decryptFile(new File([blob],f.name),password);
      const name=f.name.replace(/\.jaz$/,"")||f.name+".dec";
      const a=document.createElement("a");
      a.href=URL.createObjectURL(decBlob); a.download=name; a.click();
      addLog(`✓ Decrypted & downloaded: ${name}`,"success");
    } catch(e){ addLog(`✗ ${f.name}: ${e.message}`,"error"); }
    setBusy(null);
  };

  return (
    <Card>
      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}>
        <div style={{width:34,height:34,borderRadius:8,background:connected?C.greenSoft:C.accentSoft,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>☁️</div>
        <div style={{flex:1}}>
          <div style={{fontSize:14,fontWeight:700}}>Decrypt from Drive</div>
          <div style={{fontSize:11,color:C.muted}}>{connected?"Browse & decrypt your encrypted files":"Connect Drive to see your files"}</div>
        </div>
        <Badge label={connected?"Connected":"Not Connected"} color={connected?C.green:C.sub} bg={connected?C.greenSoft:C.border+"80"}/>
        {connected&&<button onClick={onSignOut} style={{background:"none",border:`1.5px solid ${C.border}`,borderRadius:7,padding:"3px 10px",fontSize:11,color:C.muted,cursor:"pointer",fontFamily:"'DM Mono',monospace"}}>Sign out</button>}
      </div>
      <Hr/>
      {!connected?(
        <div style={{display:"flex",flexDirection:"column",gap:10,marginTop:8}}>
          <Btn variant="google" onClick={onConnect} full loading={isConnecting}>
            <svg width="16" height="16" viewBox="0 0 48 48">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
              <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.29-8.16 2.29-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
            </svg>
            {isConnecting?"Connecting...":"Sign in with Google"}
          </Btn>
        </div>
      ):(
        <div style={{display:"flex",flexDirection:"column",gap:8,marginTop:8}}>
          {!password&&(
            <div style={{padding:"8px 12px",background:C.amberSoft,borderRadius:8,fontSize:11,color:C.amber,fontWeight:600}}>
              ⚠️ Load your .jazkey file first (from Key section above)
            </div>
          )}
          <Btn variant="outline" onClick={fetchFiles} loading={loading} full>
            🔍 Browse Encrypted Files in Drive
          </Btn>
          {files.length>0&&(
            <div style={{display:"flex",flexDirection:"column",gap:6,marginTop:4}}>
              {files.map(f=>(
                <div key={f.id} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 12px",background:C.bg,borderRadius:9,border:`1.5px solid ${C.border}`}}>
                  <span style={{fontSize:18}}>🔒</span>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:12,fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{f.name}</div>
                    <div style={{fontSize:10,color:C.muted}}>{f.modifiedTime?.slice(0,10)}</div>
                  </div>
                  <Btn size="sm" variant="teal" onClick={()=>decrypt(f)} loading={busy===f.id} disabled={!password}>
                    🔓 Decrypt
                  </Btn>
                </div>
              ))}
            </div>
          )}
          {files.length===0&&!loading&&(
            <div style={{fontSize:11,color:C.muted,textAlign:"center",padding:"8px 0"}}>Click browse to see your encrypted files in Drive</div>
          )}
        </div>
      )}
    </Card>
  );
}

// ── LOG ───────────────────────────────────────────────────────────────────────
function LogPanel({log}) {
  return (
    <Card>
      <Sec>Activity Log</Sec>
      <div style={{maxHeight:150,overflowY:"auto",display:"flex",flexDirection:"column",gap:5}}>
        {log.length===0&&<div style={{color:C.muted,fontSize:12,textAlign:"center",padding:"12px 0"}}>No activity yet</div>}
        {log.map((l,i)=>(
          <div key={i} style={{display:"flex",gap:10,fontSize:11,fontFamily:"'DM Mono',monospace",borderLeft:`2px solid ${l.color}`,paddingLeft:8}}>
            <span style={{color:C.muted,flexShrink:0}}>{l.time}</span>
            <span style={{color:l.color}}>{l.msg}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

// ── MAIN ──────────────────────────────────────────────────────────────────────
export default function JAZApp() {
  const [tab,setTab]             = useState("encrypt");
  const [files,setFiles]         = useState([]);
  const [password,setPassword]   = useState(()=>localStorage.getItem("jaz_key")||"");
  const [statuses,setStatuses]   = useState({});
  const [progresses,setProgresses]=useState({});
  const [results,setResults]     = useState([]);
  const [isDrag,setIsDrag]       = useState(false);
  const [log,setLog]             = useState([]);
  const [token,setToken]         = useState(()=>localStorage.getItem("jaz_token")||null);
  const [connecting,setConnecting]=useState(false);
  const [upStats,setUpStats]     = useState({});
  const [upPcts,setUpPcts]       = useState({});
  const [stats,setStats]         = useState({enc:0,dec:0,mb:0});
  const [keyLoaded,setKeyLoaded] = useState(false);
  const fileRef   = useRef();
  const keyRef    = useRef();

  useEffect(()=>{
    const s=document.createElement("style");
    s.textContent="@keyframes spin{to{transform:rotate(360deg)}}";
    document.head.appendChild(s);
  },[]);

  const addLog=useCallback((msg,type="info")=>{
    const colors={info:C.accent,warn:C.amber,error:C.red,success:C.green};
    setLog(p=>[{msg,time:new Date().toLocaleTimeString(),color:colors[type]||C.sub},...p.slice(0,29)]);
  },[]);

  // Key
  const handleGenerate=()=>{
    const k=generateKey();
    setPassword(k);
    localStorage.setItem("jaz_key",k);
    addLog("Strong key generated — download the .jazkey file!","success");
  };
  const handleDownloadKey=()=>{
    if(!password) return;
    downloadKeyFile(password);
    localStorage.setItem("jaz_key",password);
    addLog("✓ .jazkey file downloaded — keep it safe!","success");
  };
  const handleLoadKey=async(e)=>{
    const f=e.target.files[0]; if(!f) return;
    try {
      const k=await readKeyFile(f);
      setPassword(k); localStorage.setItem("jaz_key",k);
      setKeyLoaded(true);
      addLog(`✓ Key loaded from ${f.name}`,"success");
    } catch(err){ addLog(`Key load failed: ${err.message}`,"error"); }
  };

  // Files
  const addFiles=fs=>{ setFiles(p=>[...p,...fs]); fs.forEach(f=>addLog(`Added: ${f.name}`)); };
  const removeFile=i=>{ setFiles(p=>p.filter((_,j)=>j!==i)); setStatuses(p=>{const n={...p};delete n[i];return n;}); };
  const clearAll=()=>{ setFiles([]); setStatuses({}); setProgresses({}); setResults([]); setUpStats({}); setUpPcts({}); };

  const process=async()=>{
    if(!password){addLog("Load your .jazkey file first!","warn");return;}
    if(!files.length){addLog("No files added!","warn");return;}
    addLog(`${tab==="encrypt"?"Encrypting":"Decrypting"} ${files.length} file(s)...`);
    for(let i=0;i<files.length;i++){
      setStatuses(s=>({...s,[i]:"working"}));
      for(let p=0;p<=80;p+=20){ setProgresses(pr=>({...pr,[i]:p})); await new Promise(r=>setTimeout(r,50)); }
      try{
        const blob=tab==="encrypt"?await encryptFile(files[i],password):await decryptFile(files[i],password);
        const name=tab==="encrypt"?files[i].name+".jaz":files[i].name.replace(/\.jaz$/,"")||files[i].name+".dec";
        const url=URL.createObjectURL(blob);
        setResults(p=>[...p,{name,url,size:blob.size,blob}]);
        setStatuses(s=>({...s,[i]:"done"})); setProgresses(pr=>({...pr,[i]:100}));
        setStats(p=>({enc:tab==="encrypt"?p.enc+1:p.enc,dec:tab==="decrypt"?p.dec+1:p.dec,mb:+(p.mb+files[i].size/1048576).toFixed(2)}));
        addLog(`✓ ${files[i].name}`,"success");
      } catch(err){ setStatuses(s=>({...s,[i]:"error"})); addLog(`✗ ${files[i].name}: ${err.message}`,"error"); }
    }
  };

  // Drive
  const connectDrive=async()=>{
    if(GOOGLE_CLIENT_ID==="YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com"){addLog("⚠️ Set your Client ID first!","warn");return;}
    // Clear old expired token first
    localStorage.removeItem("jaz_token");
    setToken(null);
    setConnecting(true);
    try{
      const t=await getAccessToken(GOOGLE_CLIENT_ID);
      setToken(t);
      localStorage.setItem("jaz_token",t);
      addLog("✓ Drive connected!","success");
    }
    catch(e){
      addLog(`Drive error: ${e.message}`,"error");
      setConnecting(false);
    }
    setConnecting(false);
  };
  const signOut=()=>{ setToken(null); localStorage.removeItem("jaz_token"); addLog("Signed out from Drive"); };

  const uploadAll=async()=>{
    if(!token){addLog("Connect Drive first!","warn");return;}
    for(let i=0;i<results.length;i++){
      if(upStats[i]==="done") continue;
      setUpStats(p=>({...p,[i]:"uploading"}));
      try{
        const r=await driveUpload(results[i].blob,results[i].name,token,pct=>setUpPcts(p=>({...p,[i]:pct})));
        setUpStats(p=>({...p,[i]:"done"}));
        setResults(p=>p.map((x,ri)=>ri===i?{...x,driveLink:r.link}:x));
        addLog(`☁️ ${results[i].name} uploaded`,"success");
      } catch(e){ setUpStats(p=>({...p,[i]:"error"})); addLog(`Upload failed: ${e.message}`,"error"); }
    }
  };

  const downloadAll=()=>{ results.forEach(r=>{const a=document.createElement("a");a.href=r.url;a.download=r.name;a.click();}); addLog(`Downloaded ${results.length} files`,"success"); };

  return (
    <div style={{minHeight:"100vh",background:C.bg,color:C.text,fontFamily:"'DM Sans',sans-serif"}}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=DM+Mono:wght@400;500;600&display=swap" rel="stylesheet"/>

      {/* TOP BAR */}
      <div style={{height:56,background:C.surface,borderBottom:`1.5px solid ${C.border}`,display:"flex",alignItems:"center",padding:"0 28px",justifyContent:"space-between",position:"sticky",top:0,zIndex:100,boxShadow:"0 1px 8px #00000008"}}>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <img src={JAZ_LOGO} alt="JAZ" style={{width:40,height:40,borderRadius:8,objectFit:"contain",background:"#fff"}}/>
          <span style={{fontFamily:"'DM Mono',monospace",fontWeight:800,fontSize:16,letterSpacing:2,background:"linear-gradient(135deg,#1de9c6,#1a6cff)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>JAZ</span>
          <Badge label="AES-256-GCM"/>
          <Badge label="Zero-Knowledge" color={C.green} bg={C.greenSoft}/>
        </div>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          <Badge label={`${stats.enc} Encrypted`}/>
          <Badge label={`${stats.dec} Decrypted`} color={C.green} bg={C.greenSoft}/>
          {token&&<Badge label="Drive ✓" color={C.green} bg={C.greenSoft}/>}
        </div>
      </div>

      {/* BODY */}
      <div style={{maxWidth:1100,margin:"0 auto",padding:"28px 24px",display:"grid",gridTemplateColumns:"1fr 320px",gap:20}}>

        {/* LEFT */}
        <div style={{display:"flex",flexDirection:"column",gap:18}}>

          {/* Tabs */}
          <div style={{display:"flex",background:C.surface,borderRadius:10,padding:4,width:"fit-content",border:`1.5px solid ${C.border}`}}>
            {["encrypt","decrypt"].map(t=>(
              <button key={t} onClick={()=>{setTab(t);clearAll();}} style={{
                padding:"8px 24px",borderRadius:7,border:"none",cursor:"pointer",
                fontFamily:"'DM Mono',monospace",fontSize:12,fontWeight:600,letterSpacing:.5,
                background:tab===t?"linear-gradient(135deg,#1de9c6,#1a6cff)":"transparent",
                color:tab===t?"#fff":C.muted,transition:"all .15s",
              }}>
                {t==="encrypt"?"🔒  Encrypt":"🔓  Decrypt"}
              </button>
            ))}
          </div>

          {/* Key Card */}
          <KeyCard
            password={password} setPassword={setPassword}
            onGenerate={handleGenerate} onDownloadKey={handleDownloadKey}
            onLoadKey={handleLoadKey} keyFileRef={keyRef} keyLoaded={keyLoaded}
          />

          {/* Drop Zone - only on encrypt tab */}
          {tab==="encrypt"&&(
            <>
              <div
                onDragOver={e=>{e.preventDefault();setIsDrag(true);}}
                onDragLeave={()=>setIsDrag(false)}
                onDrop={e=>{e.preventDefault();setIsDrag(false);addFiles(Array.from(e.dataTransfer.files));}}
                onClick={()=>fileRef.current.click()}
                style={{border:`2px dashed ${isDrag?"#1de9c6":C.border}`,borderRadius:14,padding:"34px 24px",textAlign:"center",cursor:"pointer",transition:"all .2s",background:isDrag?"#e0fdf4":C.surface}}>
                <input ref={fileRef} type="file" multiple style={{display:"none"}} onChange={e=>addFiles(Array.from(e.target.files))}/>
                <div style={{fontSize:34,marginBottom:10}}>{isDrag?"⚡":"📂"}</div>
                <div style={{fontWeight:700,fontSize:15,color:isDrag?"#1de9c6":C.text}}>{isDrag?"Drop it!":"Drag & drop files here"}</div>
                <div style={{fontSize:12,color:C.muted,marginTop:5}}>Any file type — images, docs, videos · Click to browse</div>
              </div>

              {files.length>0&&(
                <Card>
                  <Sec>Files ({files.length})</Sec>
                  <div style={{display:"flex",flexDirection:"column",gap:8}}>
                    {files.map((f,i)=><FileRow key={i} file={f} status={statuses[i]||"idle"} progress={progresses[i]||0} onRemove={()=>removeFile(i)}/>)}
                  </div>
                </Card>
              )}

              <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                <Btn onClick={process} disabled={!files.length||!password}>🔒 Encrypt All</Btn>
                {results.length>0&&<Btn variant="outline" onClick={downloadAll}>⬇ Download All ({results.length})</Btn>}
                {files.length>0&&<Btn variant="ghost" onClick={clearAll}>🗑 Clear</Btn>}
              </div>

              {results.length>0&&(
                <Card style={{borderColor:"#bbf7d0"}}>
                  <Sec>Encrypted Files</Sec>
                  <div style={{display:"flex",flexDirection:"column",gap:8}}>
                    {results.map((r,i)=>(
                      <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 14px",background:C.greenSoft,borderRadius:9,border:"1.5px solid #bbf7d0"}}>
                        <span style={{fontSize:18}}>✅</span>
                        <div style={{flex:1,minWidth:0}}>
                          <div style={{fontSize:13,fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{r.name}</div>
                          <div style={{fontSize:11,color:C.muted,display:"flex",gap:8,alignItems:"center"}}>
                            <span>{(r.size/1024).toFixed(1)} KB</span>
                            {r.driveLink&&<a href={r.driveLink} target="_blank" rel="noreferrer" style={{color:C.accent,fontWeight:600}}>☁️ View in Drive →</a>}
                          </div>
                        </div>
                        <a href={r.url} download={r.name} style={{textDecoration:"none"}}>
                          <Btn size="sm" variant="success">⬇ Save</Btn>
                        </a>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </>
          )}

          {/* Decrypt from Drive — shown on decrypt tab */}
          {tab==="decrypt"&&(
            <DriveDecryptPanel
              accessToken={token} password={password}
              onConnect={connectDrive} isConnecting={connecting}
              onSignOut={signOut} addLog={addLog}
            />
          )}
        </div>

        {/* RIGHT */}
        <div style={{display:"flex",flexDirection:"column",gap:18}}>

          {/* Stats */}
          <Card>
            <Sec>Session Stats</Sec>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              {[
                {label:"Encrypted",value:stats.enc,color:"#1a7fd4",bg:"#e0f2fe"},
                {label:"Decrypted",value:stats.dec,color:C.green,bg:C.greenSoft},
                {label:"MB Done",value:stats.mb,color:C.amber,bg:C.amberSoft},
                {label:"Files",value:files.length,color:C.sub,bg:C.bg},
              ].map((s,i)=>(
                <div key={i} style={{background:s.bg,borderRadius:10,padding:"12px 14px",border:`1.5px solid ${s.color}20`}}>
                  <div style={{fontSize:22,fontWeight:800,color:s.color,fontFamily:"'DM Mono',monospace"}}>{s.value}</div>
                  <div style={{fontSize:10,color:C.muted,marginTop:2,fontWeight:600,letterSpacing:.5}}>{s.label.toUpperCase()}</div>
                </div>
              ))}
            </div>
          </Card>

          {/* Drive Upload Panel - only on encrypt tab */}
          {tab==="encrypt"&&(
            <DriveUploadPanel
              results={results} accessToken={token}
              onConnect={connectDrive} onUploadAll={uploadAll}
              uploadStatuses={upStats} uploadProgresses={upPcts}
              isConnecting={connecting} onSignOut={signOut}
            />
          )}

          {/* Log */}
          <LogPanel log={log}/>

          {/* How it works */}
          <Card>
            <Sec>How It Works</Sec>
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              {[
                {icon:"🔑",t:"Generate Key",d:"Click Generate → .jazkey file auto-downloads. Keep it safe!"},
                {icon:"🔒",t:"Encrypt & Upload",d:"Drop files → Encrypt → Upload to Drive. All in one flow."},
                {icon:"☁️",t:"Access Anywhere",d:"Switch to Decrypt tab → Connect Drive → Browse your .jaz files"},
                {icon:"📂",t:"Load Key & Decrypt",d:"Load your .jazkey → Click Decrypt → File downloads automatically!"},
              ].map((c,i)=>(
                <div key={i} style={{display:"flex",gap:10,alignItems:"flex-start"}}>
                  <span style={{fontSize:18,flexShrink:0}}>{c.icon}</span>
                  <div>
                    <div style={{fontSize:12,fontWeight:700}}>{c.t}</div>
                    <div style={{fontSize:11,color:C.muted,marginTop:2,lineHeight:1.5}}>{c.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
