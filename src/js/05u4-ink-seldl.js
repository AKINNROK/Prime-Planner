// ===== แถบของที่เลือก: ⬇ ดาวน์โหลดภาพ (v15.3.0) =====
// เลือกรูปอย่างเดียว → ได้ไฟล์รูปต้นฉบับ (ความละเอียดเดิม) · เลือกลายเส้น/ข้อความ/ปนกัน → ได้ภาพ PNG เฉพาะส่วนที่เลือก (คมชัด ×2)
// iPad/มือถือ: เปิดหน้าแชร์ → “บันทึกรูปภาพ” ลงแอปรูปภาพได้ · คอม: ดาวน์โหลดเป็นไฟล์
(function(){ const bar=el("ink-selbar"); if(!bar)return;
 const b=document.createElement("button"); b.type="button"; b.className="ink-t"; b.id="ink-seldl"; b.hidden=true; b.title="ดาวน์โหลดภาพที่เลือก"; b.textContent="⬇ ดาวน์โหลดภาพ";
 const del=el("ink-seldel"); if(del&&del.parentNode===bar)bar.insertBefore(b,del); else bar.appendChild(b);
 b.addEventListener("click",e=>{ e.preventDefault(); e.stopPropagation(); inkSelDownload(); }); })();
{ const _t=inkToolbar; inkToolbar=function(){ const r=_t.apply(this,arguments); try{ const b=el("ink-seldl"); if(b){ b.hidden=!ink.sel; const S=ink.sel?[...ink.sel.idx].map(i=>inkPage().strokes[i]).filter(Boolean):[]; b.textContent=S.length&&S.every(s=>s.t==="i")?(S.length>1?"⬇ ดาวน์โหลดรูป ("+S.length+")":"⬇ ดาวน์โหลดรูป"):"⬇ ดาวน์โหลดเป็นภาพ"; } }catch(e){} return r; }; }
const inkDlName=ext=>{ const t=((el("ink-title")&&el("ink-title").value)||(ink.note&&ink.note.title)||"prime-planner").replace(/[\\/:*?"<>|]+/g," ").trim().slice(0,50)||"prime-planner", d=new Date(), p=n=>String(n).padStart(2,"0"); return t+"-"+d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+"-"+p(d.getHours())+p(d.getMinutes())+p(d.getSeconds())+"."+ext; };
async function inkDlBlobs(items){ // items: [{blob,name}]
 const files=items.map(x=>new File([x.blob],x.name,{type:x.blob.type}));
 const touch=matchMedia("(pointer:coarse)").matches;
 try{ if(touch&&navigator.canShare&&navigator.canShare({files})){ await navigator.share({files}); return "share"; } }catch(e){ if(e&&e.name==="AbortError")return "cancel"; }
 for(const x of items){ const u=URL.createObjectURL(x.blob), a=document.createElement("a"); a.href=u; a.download=x.name; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(u); a.remove(); },4000); await new Promise(r=>setTimeout(r,250)); }
 return "dl"; }
async function inkSelDownload(){ if(!ink.sel||!ink.note)return; const pg=inkPage(), S=[...ink.sel.idx].sort((a,b)=>a-b).map(i=>pg.strokes[i]).filter(Boolean); if(!S.length)return;
 inkStatus("กำลังเตรียมภาพ…","busy");
 try{ let items=[];
  if(S.every(s=>s.t==="i")){ // รูปต้นฉบับ
   for(const s of S){ const r=INK_IMGS.get(s.id); if(r&&r.p)await r.p; if(!r||!r.src)continue; const blob=await (await fetch(r.src)).blob(); const ext=/png/.test(blob.type)?"png":/webp/.test(blob.type)?"webp":"jpg"; items.push({blob,name:inkDlName(ext).replace(/\.(\w+)$/,(items.length?"-"+(items.length+1):"")+".$1")}); } }
  if(!items.length){ // เรนเดอร์ส่วนที่เลือก
   for(const s of S)if(s.t==="i"){ const r=INK_IMGS.get(s.id); if(r&&r.p)await r.p; }
   const bb=inkBBox(pg.strokes,ink.sel.idx); if(!bb){ inkStatus("ไม่มีอะไรให้ดาวน์โหลด","bad"); return; }
   const pad=16, w=bb[2]-bb[0]+pad*2, h=bb[3]-bb[1]+pad*2; let k=2; const MAX=4096; if(Math.max(w,h)*k>MAX)k=MAX/Math.max(w,h);
   const c=document.createElement("canvas"); c.width=Math.max(1,Math.round(w*k)); c.height=Math.max(1,Math.round(h*k)); const x=c.getContext("2d");
   x.fillStyle=(inkLive().paper)||"#ffffff"; x.fillRect(0,0,c.width,c.height);
   S.forEach(s=>{ try{ inkStroke(x,s,k,-bb[0]+pad,-bb[1]+pad); }catch(er){ console.error(er); } });
   const blob=await new Promise(r=>c.toBlob(r,"image/png")); if(!blob)throw new Error("สร้างภาพไม่สำเร็จ"); items=[{blob,name:inkDlName("png")}]; }
  if(!items.length){ inkStatus("ไม่พบไฟล์รูป","bad"); return; }
  const how=await inkDlBlobs(items); inkStatus(how==="share"?"เลือก “บันทึกรูปภาพ” เพื่อเก็บลงแอปรูปภาพ":how==="cancel"?"ยกเลิกแล้ว":"ดาวน์โหลดแล้ว "+items.length+" ไฟล์","ok"); }
 catch(e){ console.error(e); inkStatus("ดาวน์โหลดไม่สำเร็จ","bad"); } }
