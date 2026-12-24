(() => {
"use strict";
const $=id=>document.getElementById(id);
const state={clubs:[],rows:[],squads:[],records:[],season:"S1405",club:null,formation:null,slots:[],lineup:[],pickClub:null,used:new Set(),matches:[],revealed:0,table:[]};
const formations={"4-3-3":["GK","DF","DF","DF","DF","MF","MF","MF","FW","FW","FW"],"4-4-2":["GK","DF","DF","DF","DF","MF","MF","MF","MF","FW","FW"],"3-5-2":["GK","DF","DF","DF","MF","MF","MF","MF","MF","FW","FW"],"4-2-3-1":["GK","DF","DF","DF","DF","MF","MF","MF","MF","MF","FW"]};
const fa=n=>String(n).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pos=p=>({GK:"دروازه‌بان",DF:"مدافع",MF:"هافبک",FW:"مهاجم"}[p]||"نامشخص");
const rand=a=>a[Math.floor(Math.random()*a.length)];
const club=id=>state.clubs.find(c=>c.club_id===id);
const squadFor=id=>state.squads.find(s=>s.club_id===id);
const ratingInfo=p=>{
 const prior=state.records.filter(r=>r.season_id==="S1404"&&r.player_id===p.player_id);
 if(!prior.length)return {value:56,status:"provisional_no_previous_stats"};
 const apps=prior.reduce((n,r)=>n+(Number(r.appearances)||0),0);
 const starts=prior.reduce((n,r)=>n+(Number(r.starts)||0),0);
 const mins=prior.reduce((n,r)=>n+(Number(r.minutes)||0),0);
 const goals=prior.reduce((n,r)=>n+(Number(r.goals)||0),0);
 const assists=prior.reduce((n,r)=>n+(Number(r.assists)||0),0);
 if(!mins)return {value:56,status:"provisional_no_minutes"};
 const role=p.position_group||prior[0].primary_position||"MF";
 const base=52+Math.min(12,mins/1800*12)+Math.min(4,apps?starts/apps*4:0);
 const contribution=role==="FW"?(goals+assists)*90/mins*5.5:role==="MF"?(goals+assists)*90/mins*4:role==="DF"?(goals+assists)*90/mins*2:0;
 return {value:Math.round(Math.max(50,Math.min(82,base+Math.min(10,contribution)))),status:"estimated_from_S1404"};
};
const score=p=>ratingInfo(p).value;
const show=id=>document.querySelectorAll(".screen").forEach(x=>x.hidden=x.id!==id);
async function get(path){const r=await fetch("./"+path,{cache:"no-store"});if(!r.ok)throw Error(path+" دریافت نشد");return r.json();}
async function init(){
 try{
 $("status").textContent="در حال بارگذاری داده‌ها…";
 const [clubs,rows,squads,records]=await Promise.all([get("data/clubs.json"),get("data/club_seasons.json"),get("data/season_squads_S1405.json"),get("data/player_season_records.json")]);
 state.clubs=clubs;state.records=records;state.rows=rows.filter(x=>x.season_id==="S1405"&&x.participation_status==="confirmed");
 const allowed=new Set(state.rows.map(x=>x.club_id));
 state.squads=squads.filter(s=>allowed.has(s.club_id)&&s.players&&s.players.length);
 const options=state.squads.map(s=>({id:s.club_id,name:club(s.club_id)?.name_fa||s.club_name_fa})).sort((a,b)=>a.name.localeCompare(b.name,"fa"));
 $("club").innerHTML='<option value="">انتخاب باشگاه…</option>'+options.map(x=>'<option value="'+esc(x.id)+'">'+esc(x.name)+'</option>').join("");
 $("status").textContent=fa(state.squads.length)+" باشگاه آماده";
 show("setup");
 }catch(e){$("error-message").textContent=e.message;show("error-screen");}
}
function start(){
 state.club=club($("club").value);if(!state.club)return;
 state.formation=rand(Object.keys(formations));state.slots=formations[state.formation].map((p,i)=>({id:i,pos:p}));
 state.lineup=[];state.used=new Set();state.revealed=0;
 $("formation").textContent=state.formation.replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]);
 $("myclub").textContent=state.club.name_fa;
 nextPick();
}
function nextPick(){
 if(state.lineup.length===11){prepareLeague();return;}
 const candidates=state.squads.filter(s=>s.players.some(p=>!state.used.has(p.player_id)&&(p.position_group===state.slots[state.lineup.length].pos||!p.position_group)));
 if(!candidates.length){$("pick-title").textContent="برای این پست بازیکن دیگری در داده‌های فعلی پیدا نشد.";return;}
 state.pickClub=rand(candidates);
 const s=state.pickClub,need=state.slots[state.lineup.length].pos;
 $("pick-title").textContent="قرعه این نوبت: "+(club(s.club_id)?.name_fa||s.club_name_fa);
 $("pick-sub").textContent="یک "+pos(need)+" انتخاب کن · انتخاب "+fa(state.lineup.length+1)+" از ۱۱";
 const players=s.players.filter(p=>(p.position_group===need||!p.position_group)&&!state.used.has(p.player_id));
 $("players").innerHTML=players.map(p=>'<button class="player" data-id="'+esc(p.player_id)+'"><b>'+esc(p.name_fa)+'</b><small>'+(p.position_group?pos(p.position_group):'پست ثبت نشده · جایگاه بازی: '+pos(need))+' · '+(ratingInfo(p).status==="estimated_from_S1404"?"ریتینگ آزمایشی "+fa(ratingInfo(p).value):"داده ناکافی · امتیاز خنثی "+fa(ratingInfo(p).value))+'</small></button>').join("");
 $("progress").textContent=fa(state.lineup.length)+" / ۱۱";
 $("picked").innerHTML=state.lineup.map((x,i)=>'<span>'+fa(i+1)+'. '+esc(x.player.name_fa)+' <small>('+esc(x.clubName)+')</small></span>').join("");
 show("draft");
}
function choose(id){
 const p=state.pickClub.players.find(x=>x.player_id===id);if(!p||state.used.has(id))return;
 state.used.add(id);state.lineup.push({player:p,slotPos:state.slots[state.lineup.length].pos,clubName:club(state.pickClub.club_id)?.name_fa||state.pickClub.club_name_fa,clubId:state.pickClub.club_id});
 nextPick();
}
function teamStrength(lineup){
 const groups={GK:[],DF:[],MF:[],FW:[]};lineup.forEach(x=>groups[x.slotPos||x.player.position_group]?.push(score(x.player)));
 const avg=k=>groups[k].length?groups[k].reduce((a,b)=>a+b,0)/groups[k].length:35;
 const g=avg("GK"),d=avg("DF"),m=avg("MF"),f=avg("FW");
 return {attack:f*.55+m*.45,defense:d*.65+g*.35,overall:g*.15+d*.3+m*.25+f*.3};
}
function autoLineup(s){
 const used=new Set(),out=[];
 for(const p of formations[rand(Object.keys(formations))]){
  const choices=s.players.filter(x=>(x.position_group===p||!x.position_group)&&!used.has(x.player_id)).sort((a,b)=>score(b)-score(a));
  if(!choices.length)continue;
  const x=choices[0];used.add(x.player_id);out.push({player:x,slotPos:p});
 }
 return out;
}
function goals(att,def){
 const lambda=Math.max(.15,Math.min(3.2,1.25+(att.attack-def.defense)*.045));
 let g=0,limit=Math.exp(-lambda),prod=1;do{g++;prod*=Math.random();}while(prod>limit&&g<7);return Math.max(0,g-1);
}
function makeLeague(){
 const user={id:"USER",name:"ترکیب تو",lineup:state.lineup,strength:teamStrength(state.lineup)};
 const rivals=state.squads.filter(s=>s.club_id!==state.club.club_id).map(s=>({id:s.club_id,name:club(s.club_id)?.name_fa||s.club_name_fa,lineup:autoLineup(s)})).filter(t=>t.lineup.length>=1).slice(0,17);
 const teams=[user,...rivals];teams.forEach(t=>{t.strength=teamStrength(t.lineup);t.p=0;t.w=0;t.d=0;t.l=0;t.gf=0;t.ga=0;});
 const rounds=[];for(let r=0;r<teams.length-1;r++){const games=[];for(let i=0;i<teams.length/2;i++)games.push([teams[i],teams[teams.length-1-i]]);rounds.push(games);teams.splice(1,0,teams.pop());}
 const all=[];for(let leg=0;leg<2;leg++)for(let r=0;r<rounds.length;r++)for(let [a,b] of rounds[r]){if(leg)b=[b,a][0];const home=leg?b:a,away=leg?a:b;const hg=goals(home.strength,away.strength),ag=goals(away.strength,home.strength);home.gf+=hg;home.ga+=ag;away.gf+=ag;away.ga+=hg;if(hg>ag){home.w++;home.p+=3;away.l++;}else if(hg<ag){away.w++;away.p+=3;home.l++;}else{home.d++;away.d++;home.p++;away.p++;}all.push({home:home.name,away:away.name,hg,ag,user:home.id==="USER"||away.id==="USER",round:all.length+1});}
 const table=teams.concat(user).filter((t,i,a)=>a.findIndex(x=>x.id===t.id)===i).sort((a,b)=>b.p-a.p||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf);
 return {all,table,user};
}
function prepareLeague(){
 const result=makeLeague();state.matches=result.all.filter(m=>m.user);state.table=result.table;state.revealed=0;
 $("strength").textContent="قدرت ترکیب: "+fa(Math.round(result.user.strength.overall))+" از ۱۰۰ (تخمینی)";
 $("league-note").textContent="فصل شبیه‌سازی‌شده · ۱۸ تیم · ۳۴ مسابقه برای هر تیم";
 $("match").textContent="فصل آماده است. نتایج مسابقاتت را یکی‌یکی ببین.";
 $("next-match").textContent="نمایش مسابقه اول";show("league");
 renderTable(false);
}
function renderTable(final){
 $("table-wrap").hidden=!final;
 const rows=state.table.map((t,i)=>'<tr class="'+(t.id==="USER"?'you':'')+'"><td>'+fa(i+1)+'</td><td>'+esc(t.name)+'</td><td>'+fa(t.p)+'</td><td>'+fa(t.w)+'</td><td>'+fa(t.d)+'</td><td>'+fa(t.l)+'</td><td>'+fa(t.gf-t.ga)+'</td></tr>').join("");
 $("table-body").innerHTML=rows;$("rank").textContent=final?"رتبه نهایی تو: "+fa(state.table.findIndex(t=>t.id==="USER")+1)+" از "+fa(state.table.length):"جدول موقت";
}
function finishSeason(){
 renderTable(true);
 $("rank").textContent="رتبه نهایی تو: "+fa(state.table.findIndex(t=>t.id==="USER")+1)+" از "+fa(state.table.length);
 $("next-match").hidden=true;
 $("skip-season").hidden=true;
}
function reveal(){
 if(state.revealed>=state.matches.length)return;
 const m=state.matches[state.revealed++];
 $("match").textContent=m.home+"  "+fa(m.hg)+" - "+fa(m.ag)+"  "+m.away;
 $("match-count").textContent=fa(state.revealed)+" از "+fa(state.matches.length)+" مسابقه";
 if(state.revealed===state.matches.length){$("next-match").textContent="مشاهده نتیجه نهایی";$("skip-season").hidden=true;}
 else $("next-match").textContent="مسابقه بعدی";
}
function skipSeason(){
 if(!state.matches.length)return;
 state.revealed=state.matches.length;
 const last=state.matches[state.matches.length-1];
 $("match").textContent="تمام مسابقات فصل شبیه‌سازی شدند.";
 $("match-count").textContent=fa(state.revealed)+" از "+fa(state.matches.length)+" مسابقه";
 finishSeason();
}
$("start").addEventListener("click",start);
$("players").addEventListener("click",e=>{const b=e.target.closest("[data-id]");if(b)choose(b.dataset.id);});
$("next-match").addEventListener("click",()=>{if(state.revealed>=state.matches.length)finishSeason();else reveal();});
$("skip-season").addEventListener("click",skipSeason);
$("again").addEventListener("click",()=>show("setup"));
$("retry").addEventListener("click",init);
init();
})();