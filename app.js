"use strict";
const views=[...document.querySelectorAll("[data-view]")], nav=[...document.querySelectorAll("[data-route]")];
const container=document.getElementById("quiz-container");
let page=1,answers=Array(questions.length).fill(null);
const escapeHtml=(str)=>String(str).replace(/[&<>"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]));
function route(){
 let id=location.hash.slice(1)||"start";const anchor=id; if(id==="projekt")id="start";if(id==="podcast")id="wiedza";if(!views.some(el=>el.id===id))id="start";
 views.forEach(el=>el.hidden=el.id!==id);
 nav.forEach(el=>{if(el.dataset.route===anchor)el.setAttribute("aria-current","page");else el.removeAttribute("aria-current");});
 document.title=(id==="start"?"Motywowanie bez wypalenia":({quiz:"Quiz stylu zarządzania",wiedza:"Wiedza i podcast",menedzer:"Checklista menedżera",wsparcie:"Potrzebujesz wsparcia?"}[id]+" | Motywowanie bez wypalenia"));
 if(anchor==="projekt"||anchor==="podcast")document.getElementById(anchor).scrollIntoView();else window.scrollTo(0,0);
}
function focusScreen(){const h=container.querySelector("h2");h?.setAttribute("tabindex","-1");h?.focus({preventScroll:true});if(window.innerWidth<=800)container.scrollIntoView({block:"start",behavior:"instant"});}
function renderQuiz(focus=false){
 if(page<=questions.length){  const i=page-1, q=questions[i],completed=answers.filter(Boolean).length;
  container.innerHTML='<div class="quiz-meta"><span>Pytanie '+page+' z '+questions.length+'</span><span>'+Math.round(completed/questions.length*100)+'% ukończono</span></div><div class="progress-track" role="progressbar" aria-label="Postęp" aria-valuemin="0" aria-valuemax="'+questions.length+'" aria-valuenow="'+completed+'"><span class="progress-fill" style="width:'+completed/questions.length*100+'%"></span></div><h2 class="question-title" id="question-title">'+escapeHtml(q.q)+'</h2><fieldset class="choices" aria-labelledby="question-title">'+q.a.map((a,index)=>'<label class="choice"><input type="radio" name="answer" value="'+a[0]+'" '+(answers[i]===a[0]?'checked':'')+'><span>'+escapeHtml(a[1])+'</span></label>').join('')+'</fieldset><div class="quiz-controls"><button class="button secondary" type="button" data-action="back" '+(page===1?'disabled':'')+'>Wstecz</button><button class="button primary" type="button" data-action="next" '+(answers[i]?'':'disabled')+'>'+ (page===questions.length?'Poznaj wynik':'Dalej')+'</button></div>';
 }else{
  const {scores,sorted,winners,percent}=scoreQuiz(answers);
  container.innerHTML='<div class="result"><p class="eyebrow">Twój profil menedżerski</p><h2 class="result-name">'+(winners.length===1?escapeHtml(profiles[winners[0]].name):"Profil mieszany")+'</h2>'+
  (winners.length===1?'<p class="result-motto">„'+escapeHtml(profiles[winners[0]].motto)+'”</p><p>'+escapeHtml(profiles[winners[0]].description)+'</p>':'<p>Równie często wybierasz odpowiedzi z następujących profili – '+escapeHtml(winners.map(k=>profiles[k].name).join(", "))+'. Żaden z tych stylów nie uzyskał jednoznacznej przewagi nad pozostałymi.</p>')+
  '<div class="score-list"><p class="eyebrow">Udział wybranych odpowiedzi</p>'+sorted.map(k=>'<div class="score-row"><div class="score-label"><span>'+escapeHtml(profiles[k].name)+'</span><strong>'+scores[k]+'/16</strong></div><div class="score-bar" role="img" aria-label="'+escapeHtml(profiles[k].name)+': '+percent(k)+'%"><span style="background:'+profiles[k].color+';width:'+scores[k]/questions.length*100+'%"></span></div></div>').join("")+
  '</div>'+winners.map(k=>'<section class="result-profile">'+(winners.length>1?'<h3>'+escapeHtml(profiles[k].name)+'</h3><p>'+escapeHtml(profiles[k].description)+'</p>':"")+'<p><strong>Na co uważać?</strong><br>'+escapeHtml(profiles[k].risk)+'</p><p><strong>Wskazówka rozwojowa</strong><br>'+escapeHtml(profiles[k].tip)+'</p></section>').join("")+
  '<p class="small-print">Udziały procentowe odnoszą się do 16 odpowiedzi. Nie oznaczają poziomu kompetencji ani ryzyka wypalenia.</p><div class="actions"><a class="button primary" href="#menedzer">Checklista menedżera</a><button type="button" class="button secondary" data-action="reset">Rozwiąż ponownie</button></div><p class="result-resource-links"><a href="#wiedza">Zobacz badania i podcast</a><a href="#wsparcie">Przejdź do karty wsparcia pracownika</a></p></div>';
 }
 document.querySelector('#quiz .page-intro').hidden=page>questions.length;if(focus){focusScreen();window.scrollTo(0,0)}
}
container.addEventListener("change",e=>{
 if(e.target.matches('input[name="answer"]')&&page>=1&&page<=questions.length){
  answers[page-1]=e.target.value;
  container.querySelector('[data-action="next"]').disabled=false;
  const completed=answers.filter(Boolean).length;
  container.querySelector(".quiz-meta span:last-child").textContent=Math.round(completed/questions.length*100)+"% ukończono";
  const progress=container.querySelector(".progress-track");progress.setAttribute("aria-valuenow",completed);progress.firstElementChild.style.width=completed/questions.length*100+"%";
 }
});
container.addEventListener("click",e=>{
 const button=e.target.closest("button[data-action]");if(!button)return;
 const action=button.dataset.action;
 if(action==="start")page=1;
 else if(action==="back")page=Math.max(1,page-1);
 else if(action==="next"&&answers[page-1])page++;
 else if(action==="reset"){page=1;answers.fill(null);}
 else return;
 renderQuiz(true);
});
const checklist=document.getElementById("checklist");
checklistQuestions.forEach((q,i)=>{
 const label=document.createElement("label");label.className="check-item";
 const input=document.createElement("input");input.type="checkbox";input.id="check-"+i;
 const span=document.createElement("span");span.textContent=q;label.append(input,span);checklist.append(label);
});
document.getElementById("reset-checklist").addEventListener("click",()=>checklist.querySelectorAll("input").forEach(el=>el.checked=false));
const bibliography=document.getElementById("bibliography-list");
references.forEach(([description,url,label,alternative,alternativeLabel])=>{
 const item=document.createElement("li");
 item.append(document.createTextNode(description+" "));
 const link=document.createElement("a");link.href=url;link.target="_blank";link.rel="noopener noreferrer";link.textContent=label;item.append(link);
 if(alternative){item.append(document.createTextNode(" · "));const p=document.createElement("a");p.href=alternative;p.target="_blank";p.rel="noopener noreferrer";p.textContent=alternativeLabel;item.append(p);}
 bibliography.append(item);
});
document.querySelector(".skip-link").addEventListener("click",e=>{e.preventDefault();const main=document.getElementById("main");main.focus({preventScroll:true});main.scrollIntoView({block:"start",behavior:"instant"});});
renderQuiz();window.addEventListener("hashchange",route);route();
