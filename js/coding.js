const CODING_URL = "data/coding-problems.json";
const solvedKey = "pystruct_coding_solved_v1";
let problems = [], current = null, filter = "all";
const listEl = document.getElementById("codingList");
const detailEl = document.getElementById("codingDetail");
const solved = new Set(JSON.parse(localStorage.getItem(solvedKey) || "[]"));

const esc = (v) => { const d=document.createElement("div"); d.textContent=String(v??""); return d.innerHTML; };
async function init(){
  const res=await fetch(CODING_URL,{cache:"no-store"}); problems=await res.json();
  document.getElementById("codingCount").textContent=problems.length;
  document.querySelectorAll("#codingFilters button").forEach(b=>b.onclick=()=>{filter=b.dataset.filter;document.querySelectorAll("#codingFilters button").forEach(x=>x.classList.toggle("active",x===b));renderList();});
  renderList(); select(problems[0].id);
}
function renderList(){const items=problems.filter(p=>filter==="all"||p.level===filter);listEl.innerHTML=items.map(p=>`<button class="coding-list-item ${current?.id===p.id?"active":""}" data-id="${p.id}"><span><i class="level ${p.level}">${p.level}</i>${solved.has(p.id)?"✓ 완료":""}</span><b>${esc(p.title)}</b><small>${esc(p.category)} · ${esc(p.complexity)}</small></button>`).join("");listEl.querySelectorAll("button").forEach(b=>b.onclick=()=>select(b.dataset.id));}
function select(id){current=problems.find(p=>p.id===id);if(!current)return;renderList();const p=current;detailEl.innerHTML=`<div class="q-meta"><span class="pill">${esc(p.level)}</span><span class="pill">${esc(p.category)}</span></div><h2>${esc(p.title)}</h2><p class="coding-desc">${esc(p.description)}</p><h3>입력</h3><p>${esc(p.input)}</p><h3>출력</h3><p>${esc(p.output)}</p><h3>제한</h3><ul class="key-list">${p.constraints.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><div class="example-grid"><div><b>예제 입력</b><pre>${esc(p.sampleInput)}</pre></div><div><b>예제 출력</b><pre>${esc(p.sampleOutput)}</pre></div></div><details class="solution-step"><summary>1단계 힌트 보기</summary><p>${esc(p.hint)}</p></details><details class="solution-step"><summary>2단계 풀이 전략 보기</summary><p>${esc(p.approach)}</p><div class="complexity-line"><b>복잡도</b> ${esc(p.complexity)}</div></details><details class="solution-step"><summary>3단계 Python 정답 코드 보기</summary><pre class="solution-code"><code>${esc(p.solution)}</code></pre></details><button class="btn solved-btn ${solved.has(p.id)?"done":""}" id="solvedBtn">${solved.has(p.id)?"✓ 해결 완료":"해결 완료로 표시"}</button>`;document.getElementById("solvedBtn").onclick=()=>{solved.has(p.id)?solved.delete(p.id):solved.add(p.id);localStorage.setItem(solvedKey,JSON.stringify([...solved]));select(p.id);};window.scrollTo({top:0,behavior:"smooth"});}
init().catch(()=>detailEl.innerHTML='<div class="empty-state"><p>문제를 불러오지 못했습니다.</p></div>');
