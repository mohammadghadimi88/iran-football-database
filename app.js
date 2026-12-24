(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const screens = ["loading-screen","error-screen","setup-screen","draw-screen","draft-screen","complete-screen"];
  const state = { clubs: [], seasons: [], seasonRows: [], squads: new Map(), userClub: null, draw: null, lineup: [], slotIndex: 0, targetSlotId: null, filter: "required" };
  const slotPlan = [
    {id:"GK1",pos:"GK",label:"دروازه‌بان",row:"gk"},
    ...[1,2,3,4].map(n=>({id:"DF"+n,pos:"DF",label:"مدافع",row:"def"})),
    ...[1,2,3].map(n=>({id:"MF"+n,pos:"MF",label:"هافبک",row:"mid"})),
    ...[1,2,3].map(n=>({id:"FW"+n,pos:"FW",label:"مهاجم",row:"fwd"}))
  ];
  const faDigits = n => String(n).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]);
  const show = id => screens.forEach(s => $(s).classList.toggle("hidden",s!==id));
  const getClub = id => state.clubs.find(c=>c.club_id===id);
  const seasonLabel = id => { const r=state.seasons.find(x=>x.season_id===id); return r ? (r.season_fa || id) : id; };
  const posName = p => ({GK:"دروازه‌بان",DF:"مدافع",MF:"هافبک",FW:"مهاجم"}[p] || "نامشخص");
  const initials = name => (name||"؟").trim().split(/\s+/).slice(0,2).map(x=>x[0]).join("");
  const escapeHtml = s => String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  async function getJson(path) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch("./"+path,{cache:"no-store",signal:controller.signal});
      if(!response.ok) throw new Error("فایل "+path+" دریافت نشد ("+response.status+")");
      return await response.json();
    } catch (err) {
      if (err.name === "AbortError") throw new Error("بارگذاری فایل "+path+" بیش از ۱۵ ثانیه طول کشید. اتصال را بررسی و دوباره تلاش کن.");
      throw err;
    } finally {
      clearTimeout(timer);
    }
  }
  async function loadData() {
    show("loading-screen");
    try {
      const [clubs,seasons,seasonRows] = await Promise.all([getJson("data/clubs.json"),getJson("data/seasons.json"),getJson("data/club_seasons.json")]);
      state.clubs=clubs; state.seasons=seasons; state.seasonRows=seasonRows.filter(r=>r.participation_status==="confirmed" && r.season_id);
      state.squads.clear();
      const failedFiles=[];
      let completed=0;
      const progress=$("loading-progress");
      const queue=[...state.seasonRows];
      const worker=async()=>{
        while(queue.length){
          const row=queue.shift();
          const key=row.season_id+"-"+row.club_id;
          try{
            const squad=await getJson("data/club_squads/"+key+".json");
            if(Array.isArray(squad.players) && squad.players.length) state.squads.set(key,squad);
            else failedFiles.push(key+" (فهرست خالی)");
          }catch(err){
            failedFiles.push(key);
          }finally{
            completed++;
            if(progress) progress.textContent="بارگذاری فهرست‌ها: "+faDigits(completed)+" از "+faDigits(state.seasonRows.length)+" · آماده: "+faDigits(state.squads.size);
          }
        }
      };
      await Promise.all(Array.from({length:Math.min(4,queue.length)},worker));
      const playable = state.seasonRows.filter(r=>state.squads.has(r.season_id+"-"+r.club_id));
      if(playable.length<2) throw new Error("فهرست بازیکنان بارگذاری نشد. لطفاً اتصال را بررسی و دوباره تلاش کن. فایل‌های ناموفق: "+failedFiles.join("، "));
      state.seasonRows=playable;
      populateClubSelect();
      const availableSeasons=[...new Set(playable.map(r=>r.season_id))];
      $("season-availability").textContent="در حال حاضر "+faDigits(availableSeasons.length)+" فصل و "+faDigits(playable.length)+" باشگاه قابل بازی است. با اضافه‌شدن داده‌ها، فصل‌های بیشتری فعال می‌شوند.";
      $("data-status").textContent=faDigits(playable.length)+" باشگاه · "+faDigits(availableSeasons.length)+" فصل آماده";
      if(progress) progress.textContent="آماده شد؛ بازی را شروع کن.";
      show("setup-screen");
    } catch(err) {
      $("error-message").textContent=err.message || "خطا در دریافت داده‌ها.";
      show("error-screen");
    }
  }
  function populateClubSelect() {
    const ids=[...new Set(state.seasonRows.map(r=>r.club_id))];
    const select=$("club-select");
    select.innerHTML='<option value="">انتخاب باشگاه…</option>';
    ids.map(id=>getClub(id)).filter(Boolean).sort((a,b)=>a.name_fa.localeCompare(b.name_fa,"fa")).forEach(club=>{
      const option=document.createElement("option"); option.value=club.club_id; option.textContent=club.name_fa; select.appendChild(option);
    });
    select.addEventListener("change",()=>{$("start-button").disabled=!select.value;},{once:false});
  }
  function startDraw() {
    const chosen=$("club-select").value;
    if(!chosen) return;
    state.userClub=getClub(chosen);
    const pool=state.seasonRows.filter(r=>r.club_id!==chosen && state.squads.has(r.season_id+"-"+r.club_id));
    if(!pool.length) return;
    state.draw=pool[Math.floor(Math.random()*pool.length)];
    const squad=state.squads.get(state.draw.season_id+"-"+state.draw.club_id);
    state.lineup=[];state.slotIndex=0;state.targetSlotId=null;state.filter="required";
    $("my-team-name").textContent=state.userClub.name_fa;
    $("my-crest").textContent=initials(state.userClub.name_fa);
    const opponent=getClub(state.draw.club_id);
    $("draw-team-name").textContent=opponent?.name_fa || squad.club_name_fa;
    $("draw-crest").textContent=initials(opponent?.name_fa || squad.club_name_fa);
    $("draw-season").textContent="فصل "+seasonLabel(state.draw.season_id);
    $("draw-summary-text").textContent="از میان "+faDigits(squad.players.length)+" بازیکن ثبت‌شده در "+(opponent?.name_fa||squad.club_name_fa)+"، ترکیب ۴–۳–۳ خودت را انتخاب کن.";
    show("draw-screen");
  }
  function startDraft() {
    const squad=state.squads.get(state.draw.season_id+"-"+state.draw.club_id);
    $("roster-title").textContent=squad.club_name_fa;
    $("player-count").textContent=faDigits(squad.players.length)+" بازیکن";
    $("draft-subtitle").textContent="تیم قرعه: "+squad.club_name_fa+" · فصل "+seasonLabel(state.draw.season_id)+" | ۱۱ بازیکن بدون تکرار؛ فقط پست‌های ثبت‌شده مجازند.";
    renderDraft();show("draft-screen");
  }
  function currentSlot(){const target=state.targetSlotId&&slotPlan.find(s=>s.id===state.targetSlotId);return target||slotPlan.find(s=>!state.lineup.some(x=>x.slot.id===s.id))||null;}
  function isEligible(player,slot){const positions=[player.position_group,...(player.secondary_positions||[])].filter(Boolean);return positions.includes(slot.pos);}
  function selectedIds(){return new Set(state.lineup.map(x=>x.player.player_id));}
  function renderPitch(){
    const layer=$("slots-layer");
    const rows=[{key:"fwd",slots:slotPlan.filter(s=>s.row==="fwd")},{key:"mid",slots:slotPlan.filter(s=>s.row==="mid")},{key:"def",slots:slotPlan.filter(s=>s.row==="def")},{key:"gk",slots:slotPlan.filter(s=>s.row==="gk")}];
    layer.innerHTML=rows.map(row=>'<div class="slot-row">'+row.slots.map(slot=>{
      const chosen=state.lineup.find(x=>x.slot.id===slot.id);
      const active=currentSlot()?.id===slot.id;
      return '<button class="slot '+(chosen?'filled ':'')+(active?'active':'')+'" data-slot="'+slot.id+'"><span class="slot-number">'+(chosen?escapeHtml(initials(chosen.player.name_fa)):active?'●':"＋")+'</span><span class="slot-name">'+(chosen?escapeHtml(chosen.player.name_fa):"خالی")+'</span><span class="slot-pos">'+posName(slot.pos)+'</span></button>';
    }).join("")+'</div>').join("");
    const count=state.lineup.length;$("progress-label").textContent=faDigits(count)+" از ۱۱ بازیکن";
    $("progress-bar").style.width=(count/11*100)+"%";
    const slot=currentSlot();
    $("current-pick").innerHTML=slot?'<span class="pick-pulse"></span><span>پست موردنیاز: <b>'+posName(slot.pos)+'</b></span>':'<span>ترکیب تکمیل شد</span>';
  }
  function renderRoster(){
    const squad=state.squads.get(state.draw.season_id+"-"+state.draw.club_id),slot=currentSlot(),used=selectedIds();
    const occupying=state.lineup.find(x=>slot&&x.slot.id===slot.id);
    const available=squad.players.filter(p=>!used.has(p.player_id)||p.player_id===occupying?.player.player_id);
    const list=state.filter==="all"?available:available.filter(p=>slot&&isEligible(p,slot));
    $("roster-list").innerHTML=list.length?list.map(p=>{
      const apps=p.league_appearances;
      const stats=apps===null||apps===undefined?"آمار حضور ثبت نشده":faDigits(apps)+" بازی";
      const goalText=p.goals===null||p.goals===undefined?"": " · "+faDigits(p.goals)+" گل";
      const eligible=slot&&isEligible(p,slot);
      return '<button class="player-card" data-player="'+escapeHtml(p.player_id)+'" '+(eligible?'':'disabled title="این بازیکن برای پست فعلی مناسب نیست"')+'><span class="player-avatar">'+escapeHtml(initials(p.name_fa))+'</span><span class="player-info"><strong>'+escapeHtml(p.name_fa)+'</strong><small>'+posName(p.position_group)+' · '+stats+goalText+'</small></span><span class="player-stat">انتخاب <b>＋</b></span></button>';
    }).join(""):'<div class="empty-roster">'+(state.filter==="required"?"بازیکن واجد شرایط دیگری برای این پست در فهرست موجود نیست.":"بازیکن انتخاب‌نشده‌ای باقی نمانده است.")+'</div>';
    $("position-filters").querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter===state.filter));
  }
  function renderDraft(){renderPitch();renderRoster();}
  function choosePlayer(id){
    const squad=state.squads.get(state.draw.season_id+"-"+state.draw.club_id),player=squad.players.find(p=>p.player_id===id),slot=currentSlot();
    if(!player||!slot)return;
    if(!isEligible(player,slot))return;
    const existing=state.lineup.findIndex(x=>x.slot.id===slot.id);
    if(existing>=0){
      if(state.lineup[existing].player.player_id===id)return;
      if(state.lineup.some((x,i)=>i!==existing&&x.player.player_id===id))return;
      state.lineup.splice(existing,1);
    }else if(selectedIds().has(id))return;
    state.lineup.push({slot,player});
    state.targetSlotId=null;
    state.slotIndex=slotPlan.findIndex(s=>!state.lineup.some(x=>x.slot.id===s.id));
    if(state.lineup.length===11){renderPitch();finishGame();return;}
    renderDraft();
  }
  function undoPick(){
    if(!state.lineup.length)return;
    const last=state.lineup.pop();
    state.targetSlotId=last.slot.id;
    state.filter="required";
    renderDraft();
  }
  function finishGame(){
    const squad=state.squads.get(state.draw.season_id+"-"+state.draw.club_id);
    $("complete-description").textContent="تو از فهرست "+squad.club_name_fa+" در فصل "+seasonLabel(state.draw.season_id)+" یک ترکیب کامل ساختی.";
    $("final-team-name").textContent=squad.club_name_fa+" · "+seasonLabel(state.draw.season_id);
    const ordered=slotPlan.map(slot=>state.lineup.find(x=>x.slot.id===slot.id)).filter(Boolean);
    $("final-lineup").innerHTML=ordered.map((x,i)=>'<div class="final-player"><span>'+faDigits(i+1)+'</span><div><strong>'+escapeHtml(x.player.name_fa)+'</strong><small>'+posName(x.slot.pos)+(x.player.league_appearances!=null?" · "+faDigits(x.player.league_appearances)+" بازی":"")+'</small></div></div>').join("");
    $("final-meta").textContent="باشگاه انتخابی: "+(state.userClub?.name_fa||"—")+" · قرعه: "+(squad.club_name_fa||"—")+" · فصل "+seasonLabel(state.draw.season_id);
    $("final-date").textContent=new Intl.DateTimeFormat("fa-IR",{dateStyle:"medium",timeStyle:"short"}).format(new Date());
    saveHistory();show("complete-screen");
  }
  function safePosition(pos){return posName(pos);}
  function shareLineup(){
    const squad=state.squads.get(state.draw.season_id+"-"+state.draw.club_id);
    const lines=slotPlan.map(s=>{const x=state.lineup.find(y=>y.slot.id===s.id);return x?posName(s.pos)+": "+x.player.name_fa:null;}).filter(Boolean);
    const text="ترکیب من در بازی یازده ⚽\n"+(state.userClub?.name_fa||"")+" مقابل "+(squad?.club_name_fa||"")+" · فصل "+seasonLabel(state.draw.season_id)+"\nآرایش ۴–۳–۳\n"+lines.join("\n")+"\n\nبازی یازده: "+location.href;
    if(navigator.share){navigator.share({title:"ترکیب من در یازده",text}).catch(()=>{});return;}
    if(navigator.clipboard?.writeText){navigator.clipboard.writeText(text).then(()=>{$("share-status").textContent="متن ترکیب کپی شد؛ می‌توانی آن را ارسال کنی.";}).catch(()=>{$("share-status").textContent="اشتراک‌گذاری در این مرورگر پشتیبانی نمی‌شود.";});return;}
    $("share-status").textContent="اشتراک‌گذاری در این مرورگر پشتیبانی نمی‌شود.";
  }
  function saveHistory(){
    try{
      const history=JSON.parse(localStorage.getItem("yazdah-history")||"[]");
      history.unshift({date:new Date().toISOString(),userClub:state.userClub?.club_id,drawClub:state.draw.club_id,season:state.draw.season_id,players:slotPlan.map(s=>state.lineup.find(x=>x.slot.id===s.id)).filter(Boolean).map(x=>({player_id:x.player.player_id,name_fa:x.player.name_fa,position:safePosition(x.slot.pos)}))});
      localStorage.setItem("yazdah-history",JSON.stringify(history.slice(0,20)));
    }catch(_){}
  }
  function resetToSetup(){state.draw=null;state.lineup=[];state.slotIndex=0;show("setup-screen");}
  $("start-button").addEventListener("click",startDraw);
  $("retry-button").addEventListener("click",loadData);
  $("go-draft").addEventListener("click",startDraft);
  $("back-to-setup").addEventListener("click",resetToSetup);
  $("quit-draft").addEventListener("click",()=>show("draw-screen"));
  $("undo-pick").addEventListener("click",undoPick);
  $("new-game").addEventListener("click",startDraw);
  $("share-lineup").addEventListener("click",shareLineup);
  $("change-club").addEventListener("click",resetToSetup);
  $("position-filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;state.filter=b.dataset.filter;renderRoster();});
  $("roster-list").addEventListener("click",e=>{const b=e.target.closest("[data-player]");if(b)choosePlayer(b.dataset.player);});
  $("slots-layer").addEventListener("click",e=>{const b=e.target.closest("[data-slot]");if(!b)return;const slot=slotPlan.find(s=>s.id===b.dataset.slot);if(slot){state.targetSlotId=slot.id;state.filter="required";renderDraft();}});
  loadData();
})();