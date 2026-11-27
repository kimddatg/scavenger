const departments = [
  ["01","조직·운영","지부 책임자, 관리자, 회계 담당"],
  ["02","유통·거래","밀수업, 브로커, 운반책"],
  ["03","전투·현장","격투장 운영, 투사, 경호원"],
  ["04","연구·실험","약물 제조, 연구원, 실험 담당"],
  ["05","정보·공작","정보상, 감시 담당, 위장 업체 직원"],
  ["06","특수·인력","해결사, 청부업자, 회수 담당"],
  ["07","유흥·향락","카지노 운영, 프라이빗 클럽 오너, VIP 라운지 운영"]
];
const people = [
  {color:"빨강",participant:"이무미니",sin:"지배",role:"전투·현장",code:"미정",quote:"",detail:"세부 캐릭터 프로필은 참여자 확정 자료 등록 후 추가됩니다."},
  {color:"주황",participant:"수야",sin:"나태",role:"정보·공작",code:"벨페고르",quote:"세상이 멸망하든, 구원 받든. 내게 무슨 상관이지. 나는 내가 당장 내일 죽는데도 감흥이 없어.",detail:"정보·공작 담당."},
  {color:"노랑",participant:"MOOO_NI",sin:"중독",role:"연구·실험",code:"미정",quote:"나를 끊는 것보다 네가 망가지는 게 더 빠를 걸",detail:"연구·실험 담당."},
  {color:"초록",participant:"도블리",sin:"교만",role:"유통·거래",code:"루시퍼",quote:"협박은 상대가 두려워할 만한 걸 가지고 하는 거야. 다시 해 봐.",detail:"유통·거래 담당."},
  {color:"파랑",participant:"김땃쥐",sin:"분노",role:"특수·인력",code:"사탄",quote:"널 빼앗은 세상따위 내 손으로 없에겠다 결심한 그 밤, 내 분노는 퍼렇게 멍이 들었다.",detail:"해결사·청부업자·회수 담당. 조직의 곤란한 일을 처리하는 현장 실무 포지션."},
  {color:"남색",participant:"비칠",sin:"탐욕",role:"조직·운영",code:"마몬",quote:"",detail:"조직·운영 담당."},
  {color:"보라",participant:"혀니",sin:"색욕",role:"유흥·향락",code:"데우스",quote:"나한테 사랑을 바라느니 악마한테 구원을 빌어. 아니면 내 밑에서 빌어보든가. 내가 네 신이 될지 모르잖아?",detail:"유흥·향락 담당. 회의록에서 보스로 표기."}
];
const floors = [
  ["3F","VIP룸","VIP를 위한 최상층 전용 라운지 공간.","assets/vip_room.jpg"],
  ["2F","경매장","사람과 물건이 거래되는 프라이빗 경매장. 프랑스 고급 살롱풍의 홀 중앙에는 대형 유리 전시관과 경매 무대가 자리한다.","assets/auction.jpg"],
  ["1F","클럽","붉은 조명과 대형 링 샹들리에, DJ 부스와 바를 갖춘 지상층 클럽.","assets/club.jpg"],
  ["B1","직원 사무실","책상과 업무용 모니터, 서류 보관장, 휴게 공간과 유리 회의실을 갖춘 실제 사무실 형태의 공간.","assets/office.jpg"],
  ["B2","해킹 및 작전회의실","대형 모니터 월과 해킹 워크스테이션, 서버 랙, 작전 회의 테이블이 마련된 정보·작전 통제실.","assets/operations.jpg"],
  ["B3","고문실","납치·감금과 심문, 폭력이 이루어지는 폐쇄적인 지하 공간.","assets/detention.jpg"],
  ["B4","무기고","각종 무기와 장비를 보관하고 점검하는 지하 무기 보관실.","assets/armory.jpg"]
];
const $ = (s,root=document)=>root.querySelector(s);
const $$ = (s,root=document)=>[...root.querySelectorAll(s)];

function scrollToSection(id){
  const target=document.getElementById(id);
  if(!target)return;
  target.scrollIntoView({behavior:"smooth",block:"start"});
}
$$("[data-target]").forEach(el=>el.addEventListener("click",e=>{
  e.preventDefault();
  scrollToSection(el.dataset.target);
}));
const sectionIds=["page-worldview","page-scavenger","page-departments","page-personnel","page-hideout"];
const sectionObserver=new IntersectionObserver(entries=>{
  const visible=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
  if(!visible)return;
  const id=visible.target.id;
  $$(".nav-item").forEach(btn=>btn.classList.toggle("active",btn.dataset.target===id));
  $("#crumb").textContent=id.replace("page-","").toUpperCase();
},{rootMargin:"-18% 0px -62% 0px",threshold:[0,.15,.35,.6]});
sectionIds.forEach(id=>{const section=document.getElementById(id);if(section)sectionObserver.observe(section);});

$("#departmentGrid").innerHTML=departments.map(([no,name,desc])=>`
  <article class="department-card" data-no="${no}">
    <div class="dept-no">DIVISION / ${no}</div><h3>${name}</h3><p>${desc}</p>
  </article>`).join("");

function personCard(p,i){
  return `<button class="person-card ${i===4?"selected":""}" data-person="${i}" aria-label="${p.participant} 인물 카드 확대 보기">
    <div class="silhouette"><span class="rim"></span></div>
    <div class="person-meta"><span class="number">${String(i+1).padStart(2,"0")} / ${p.color}</span><h3>${p.code==="미정"?"UNKNOWN":p.code.toUpperCase()}</h3><p>${p.role}</p></div>
  </button>`;
}
$("#personnelGrid").innerHTML=people.map(personCard).join("");
const modal=$("#personnelModal");
function renderPerson(i){
  const p=people[i];
  $$(".person-card").forEach((c,n)=>c.classList.toggle("selected",n===i));
  $("#personnelDetail").innerHTML=`
    <div><div class="eyebrow red">PERSONNEL FILE // ${String(i+1).padStart(2,"0")}</div>
      <div class="detail-title" id="modalCode">${p.code==="미정"?"UNKNOWN":p.code.toUpperCase()}</div>
      <div class="detail-field"><b>참여자</b><span>${p.participant}</span></div>
      <div class="detail-field"><b>컬러</b><span>${p.color}</span></div>
      <div class="detail-field"><b>담당</b><span>${p.role}</span></div>
    </div>
    <div><div class="eyebrow">PROFILE / DATA</div><p class="detail-copy">${p.detail}</p>
      ${p.quote?`<p class="detail-copy quote">“${p.quote}”</p>`:""}
      <div class="detail-field"><b>코드네임</b><span>${p.code}</span></div>
    </div>
    <div><div class="sin-label">SIN / 죄악</div><div class="sin-value">${p.sin}</div><p class="detail-placeholder">세부 외형 및 프로필 이미지는 추후 등록 예정.</p></div>`;
}
function openPerson(i){
  renderPerson(i);
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
  document.body.classList.add("modal-open");
}
function closePerson(){
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden","true");
  document.body.classList.remove("modal-open");
}
$$(".person-card").forEach(c=>c.addEventListener("click",()=>openPerson(Number(c.dataset.person))));
$$("[data-close-modal]").forEach(el=>el.addEventListener("click",closePerson));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closePerson();});
$("#floorList").innerHTML=floors.map(([code,name,desc,image])=>`
  <button class="floor-row" type="button" data-floor="${code}">
    <div class="floor-code">${code}</div><div><h3>${name}</h3><p>${desc}</p></div>
  </button>`).join("");
const floorModal=$("#floorModal");
function openFloor(code){
  const f=floors.find(x=>x[0]===code); if(!f)return;
  $("#floorModalCode").textContent=`HIDEOUT / FLOOR ${f[0]}`;
  $("#floorModalTitle").textContent=f[1];
  $("#floorModalDesc").textContent=f[2];
  $("#floorModalImage").style.backgroundImage=`url("${f[3]}")`;
  floorModal.classList.add("open");
  floorModal.setAttribute("aria-hidden","false");
  document.body.classList.add("floor-modal-open");
}
function closeFloor(){
  floorModal.classList.remove("open");
  floorModal.setAttribute("aria-hidden","true");
  document.body.classList.remove("floor-modal-open");
}
$$("[data-floor]").forEach(el=>el.addEventListener("click",()=>openFloor(el.dataset.floor)));
$$("[data-close-floor]").forEach(el=>el.addEventListener("click",closeFloor));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeFloor();closePerson();}});

const boot=$("#bootScreen"), shell=$("#siteShell");
let bootProgress=0, bootTimer=null;
const bootSteps=[
  ["bootCheck1",18],["bootCheck2",42],["bootCheck3",68],["bootCheck4",92]
];
function animateBoot(){
  const fill=$("#progressFill"), percent=$("#progressPercent");
  bootTimer=window.setInterval(()=>{
    bootProgress=Math.min(100,bootProgress+1+Math.random()*3.2);
    fill.style.width=bootProgress+"%";
    percent.textContent=Math.floor(bootProgress)+"%";
    bootSteps.forEach(([id,at])=>{
      if(bootProgress>=at){const el=$("#"+id);el.classList.add("done");el.textContent=el.textContent.replace("[ WAIT ]","[ OK ]");}
    });
    if(bootProgress>=100){
      window.clearInterval(bootTimer);
      boot.classList.add("ready");
      $("#progressPercent").textContent="100%";
    }
  },55);
}
function enter(){
  if(bootProgress<100)return;
  boot.classList.add("hidden");shell.classList.add("ready");
}
$("#bootEnter").addEventListener("click",enter);
animateBoot();
