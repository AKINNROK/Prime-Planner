// ===== ล็อกการหมุน (v15.2.0) — ค่าเริ่มต้น: ล็อก (สองนิ้ว = ซูม/เลื่อนอย่างเดียว) · ปลดล็อกแล้วบิดเกิน ~15° จึงเริ่มหมุน =====
const INKROT_K="sw-ink-rot";
ink.rotOn=(()=>{ try{ return localStorage.getItem(INKROT_K)==="1"; }catch(e){ return false; } })();
function inkRotLockPaint(){ const b=el("ink-rotlock"); if(!b)return; b.textContent=ink.rotOn?"↻ หมุนได้":"🔒 ล็อกหมุน"; b.classList.toggle("on",!ink.rotOn); b.setAttribute("aria-pressed",String(!ink.rotOn)); b.title=ink.rotOn?"สองนิ้วหมุนหน้าได้ — แตะเพื่อล็อก (ซูม/เลื่อนอย่างเดียว)":"ล็อกการหมุนอยู่ — สองนิ้วซูม/เลื่อนอย่างเดียว · แตะเพื่อให้หมุนได้"; }
(function(){ const b=el("ink-rotlock"); if(!b)return; b.addEventListener("click",e=>{ e.preventDefault(); e.stopPropagation(); ink.rotOn=!ink.rotOn; try{ localStorage.setItem(INKROT_K,ink.rotOn?"1":"0"); }catch(er){} inkRotLockPaint();
  inkStatus(ink.rotOn?"ปลดล็อกการหมุน — บิดสองนิ้วเพื่อหมุน":"ล็อกการหมุนแล้ว — สองนิ้วซูม/เลื่อนอย่างเดียว"+(ink.rot?" · แตะ ⟲ ด้านล่างเพื่อตั้งตรง":""),"ok"); }); inkRotLockPaint(); })();
{ const _t=inkToolbar; inkToolbar=function(){ const r=_t.apply(this,arguments); try{ inkRotLockPaint(); }catch(e){} return r; }; }
