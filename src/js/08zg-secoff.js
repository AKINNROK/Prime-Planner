// ===== v15.5.0: ปิดระบบเลขาผู้บริหารใน Prime Planner (ย้ายไป Executive Planner) =====
// ซ่อนเมนู/หน้า/การเตือน/ตัวเลือกที่เกี่ยวกับนัดผู้บริหาร · ข้อมูลเดิม (kind "sec", meta/secex, meta/secpin) ไม่ลบ — Executive Planner ใช้ต่อได้
if(SEC_OFF){
 if(view==="sec")view="cal";
 { const _r=render; render=function(){ if(view==="sec"){ view="cal"; try{ renderNav(); }catch(e){} } return _r.apply(this,arguments); }; }
 { const _c=rmCard; rmCard=function(){ const h=_c.apply(this,arguments); try{ const d=document.createElement("div"); d.innerHTML=h;
   ["rm-ap","rm-lead","rm-title"].forEach(id=>{ const x=d.querySelector("#"+id); const row=x&&x.closest(".rm-f"); if(row){ let n=row.nextElementSibling; while(n&&n.classList.contains("hint")){ const nx=n.nextElementSibling; n.remove(); n=nx; } row.remove(); } });
   const h2=d.querySelector("h2"); if(h2)h2.innerHTML="เตือนกรอก KPI"; return d.innerHTML; }catch(e){ return h; } }; }
 { const _s=setRemind; setRemind=function(){ const h=_s.apply(this,arguments); try{ const d=document.createElement("div"); d.innerHTML=h; const x=d.querySelector("#icsx-sec"); const l=x&&x.closest("label"); if(l)l.remove(); return d.innerHTML; }catch(e){ return h; } }; }
}
