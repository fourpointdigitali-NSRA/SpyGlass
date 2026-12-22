const navButtons=[...document.querySelectorAll(".nav-item")];
const views=[...document.querySelectorAll(".view")];
const crumb=document.getElementById("crumbCurrent");
function showView(name){
  views.forEach(v=>v.classList.toggle("active",v.id===`view-${name}`));
  navButtons.forEach(b=>b.classList.toggle("active",b.dataset.view===name));
  const active=navButtons.find(b=>b.dataset.view===name);
  crumb.textContent=active?active.textContent.trim():"Overview";
  document.getElementById("sidebar").classList.remove("open");
  window.scrollTo({top:0,behavior:"smooth"});
}
navButtons.forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.go)));
document.getElementById("mobileMenu").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
document.querySelector(".notice-close").addEventListener("click",()=>document.querySelector(".notice").remove());
let toastTimer;
function toast(message){const el=document.getElementById("toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2600)}
document.getElementById("addCompetitor").addEventListener("click",()=>toast("Competitor creation will be enabled when workspace storage is connected."));
document.getElementById("addOpportunity").addEventListener("click",()=>toast("Opportunity creation will be enabled when workspace storage is connected."));
document.getElementById("newReport").addEventListener("click",()=>toast("Report creation is coming after the data layer is connected."));
document.getElementById("createBrief").addEventListener("click",()=>{
 const topic=document.getElementById("researchTopic").value.trim();
 const subject=document.getElementById("researchSubject").value.trim();
 const question=document.getElementById("researchQuestion").value.trim();
 const msg=document.getElementById("briefMessage");
 if(!topic||!question){msg.textContent="Add a research topic and a question to continue.";msg.style.color="#b66e63";return}
 msg.textContent=`Brief details captured locally for “${topic}”${subject?` about ${subject}`:""}. No research was sent or stored.`;
 msg.style.color="#42977e";toast("Research brief details captured in this preview.");
});
document.getElementById("competitorSearch").addEventListener("input",e=>{
 const q=e.target.value.toLowerCase();
 document.querySelectorAll("#competitorRows tr").forEach(row=>row.style.display=row.textContent.toLowerCase().includes(q)?"":"none");
});
