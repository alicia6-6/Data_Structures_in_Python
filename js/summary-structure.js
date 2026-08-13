(() => {
  const main = document.querySelector("main");
  if (!main) return;

  // Goodrich 및 Lee·Hubbard 교재의 공통 학습 흐름에 맞춘 장 순서.
  const chapterOrder = [
    "python", "complexity", "dp", "linear", "stack", "hash", "tree",
    "sort", "patterns", "advanced", "graph", "deep-dive", "implementations",
    "strategy"
  ];
  const sourceSection = [...main.querySelectorAll(".summary-section")]
    .find((section) => section.querySelector(".section-kicker")?.textContent.trim() === "SOURCES");
  chapterOrder.forEach((id) => {
    const section = document.getElementById(id);
    if (section) main.append(section);
  });

  // 그림은 별도 부록에 몰지 않고 대응하는 교재 장에 배치한다.
  const visualOne = document.getElementById("visual-code");
  const visualTwo = document.getElementById("more-visuals");
  const visualCards = [...document.querySelectorAll(".visual-code-card")];
  const destinations = ["dp", "graph", "linear", "stack", "tree", "sort"];
  visualCards.forEach((card, index) => {
    const destination = document.getElementById(destinations[index]);
    if (destination) {
      const label = document.createElement("h3");
      label.className = "visual-chapter-title";
      label.textContent = "그림과 코드로 이해하기";
      destination.append(label, card);
    }
  });
  visualOne?.remove();
  visualTwo?.remove();
  if (sourceSection) main.append(sourceSection);

  // 목차 역시 실제 장 순서를 따른다.
  const toc = document.querySelector(".summary-toc");
  const tocLabels = {
    python: "1 Python", complexity: "2 복잡도", dp: "3 재귀·DP",
    linear: "4 배열·리스트", stack: "5 스택·큐", hash: "6 맵·해시",
    tree: "7 트리·힙", sort: "8 정렬·탐색", patterns: "9 문제 패턴",
    advanced: "10 고급 구조", graph: "11 그래프", "deep-dive": "선택 기준",
    implementations: "구현 모음", strategy: "코테 전략"
  };
  const chapterNumbers = {
    python: "01", complexity: "02", dp: "03", linear: "04", stack: "05",
    hash: "06", tree: "07", sort: "08", patterns: "09", advanced: "10",
    graph: "11", "deep-dive": "12", implementations: "13", strategy: "14"
  };
  chapterOrder.forEach((id) => {
    const kicker = document.querySelector(`#${id} .section-kicker`);
    if (!kicker) return;
    const label = kicker.textContent.split("·").pop().trim();
    kicker.textContent = `${chapterNumbers[id]} · ${label}`;
  });
  if (toc) {
    toc.innerHTML = "";
    chapterOrder.forEach((id) => {
      if (!document.getElementById(id)) return;
      const link = document.createElement("a");
      link.href = `#${id}`;
      link.textContent = tocLabels[id];
      toc.append(link);
    });
  }

  // 초보자가 막히기 쉬운 용어의 첫 등장에 나무위키식 번호 각주를 단다.
  const glossary = [
    ["객체", "데이터와 그 데이터를 다루는 기능을 하나로 묶은 단위. Python에서는 숫자, 문자열, 리스트, 함수도 모두 객체입니다."],
    ["가변 객체", "생성한 뒤 내부 값을 바꿀 수 있는 객체입니다. list, dict, set이 대표적입니다."],
    ["불변 객체", "생성한 뒤 값을 바꿀 수 없는 객체입니다. int, str, tuple이 대표적이며 해시 키로 사용하기 좋습니다."],
    ["얕은 복사", "바깥 컨테이너만 새로 만들고 그 안의 중첩 객체는 원본과 함께 참조하는 복사입니다."],
    ["상각", "가끔 발생하는 비싼 연산의 비용을 여러 번의 연산 전체에 나누어 평균 비용을 분석하는 방법입니다."],
    ["Big-O", "입력 크기가 커질 때 실행 시간이나 메모리 사용량이 증가하는 정도를 나타내는 상한 표기입니다."],
    ["호출 스택", "실행 중인 함수의 지역 변수와 돌아갈 위치를 프레임 단위로 쌓아 두는 메모리 영역입니다."],
    ["스택 프레임", "함수 한 번의 호출에 필요한 매개변수, 지역 변수, 복귀 위치를 담는 기록입니다."],
    ["기저 조건", "재귀 호출을 멈추고 값을 바로 반환하는 조건입니다. 없거나 잘못되면 재귀가 끝나지 않습니다."],
    ["동적 배열", "필요할 때 더 큰 연속 메모리 공간을 만들고 기존 원소를 옮겨 크기를 늘리는 배열입니다. Python list가 이에 해당합니다."],
    ["ADT", "Abstract Data Type의 약자. 내부 구현보다 제공해야 할 연산과 동작 규칙을 정의한 추상 자료형입니다."],
    ["LIFO", "Last In, First Out. 마지막에 들어온 데이터가 가장 먼저 나가는 스택의 처리 방식입니다."],
    ["FIFO", "First In, First Out. 가장 먼저 들어온 데이터가 가장 먼저 나가는 큐의 처리 방식입니다."],
    ["해시", "키를 일정한 정수값으로 바꿔 저장 위치를 빠르게 찾는 방식입니다."],
    ["해시 충돌", "서로 다른 키가 같은 저장 위치로 계산되는 상황입니다. 체이닝이나 개방 주소법으로 해결합니다."],
    ["적재율", "해시 테이블의 전체 칸 중 실제 데이터가 차지한 비율입니다. 너무 높으면 충돌이 많아집니다."],
    ["완전 이진 트리", "마지막 레벨을 제외한 모든 레벨이 차 있고, 마지막 레벨은 왼쪽부터 채워진 이진 트리입니다."],
    ["힙", "최솟값이나 최댓값을 빠르게 꺼내도록 부모와 자식의 우선순위 규칙을 유지하는 완전 이진 트리입니다."],
    ["안정 정렬", "정렬 기준값이 같은 원소들의 기존 상대 순서를 유지하는 정렬입니다."],
    ["분할 정복", "문제를 작은 같은 형태의 문제로 나누어 해결한 뒤 결과를 합치는 설계 방법입니다."],
    ["단조성", "입력이 한 방향으로 변할 때 결과도 한 방향으로만 변하는 성질입니다. 이진 탐색의 중요한 조건입니다."],
    ["메모이제이션", "한 번 계산한 함수 결과를 저장해 같은 입력의 중복 계산을 피하는 하향식 DP 기법입니다."],
    ["타뷸레이션", "작은 상태부터 표를 채워 최종 답에 도달하는 상향식 DP 기법입니다."],
    ["그리디", "매 순간 가장 좋아 보이는 선택을 하며, 그 선택이 전체 최적해를 보장함을 증명해야 하는 알고리즘 방식입니다."],
    ["백트래킹", "가능한 선택을 탐색하다 조건을 위반하면 이전 상태로 돌아가 다른 선택을 시도하는 방법입니다."],
    ["가지치기", "현재 상태에서 정답이 나올 수 없다고 판단되면 그 아래 탐색을 생략하는 최적화입니다."],
    ["인접 리스트", "각 정점마다 직접 연결된 이웃만 목록으로 저장하는 그래프 표현입니다. 간선이 적은 그래프에 효율적입니다."],
    ["완화", "더 짧은 경로를 발견했을 때 기존 거리값을 갱신하는 최단 경로 알고리즘의 핵심 연산입니다."],
    ["DAG", "Directed Acyclic Graph의 약자. 방향은 있지만 방향 사이클은 없는 그래프입니다."],
    ["Union-Find", "원소들이 같은 집합에 속하는지 찾고 서로 다른 두 집합을 합치는 자료구조입니다."],
    ["희소 그래프", "가능한 최대 간선 수에 비해 실제 간선 수가 매우 적은 그래프입니다."],
    ["불변식", "알고리즘 반복 과정의 시작과 끝에서 계속 참이어야 하는 조건입니다. 정확성 증명에 사용합니다."]
  ];

  const notes = [];
  const used = new Set();
  const excluded = "pre, code, script, style, nav, h1, h2, h3, h4, .section-kicker, .footnotes, .fnref";
  const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  for (const node of textNodes) {
    if (!node.parentElement || node.parentElement.closest(excluded)) continue;
    for (const [term, definition] of glossary) {
      if (used.has(term)) continue;
      const index = node.nodeValue.indexOf(term);
      if (index < 0) continue;
      const number = notes.length + 1;
      const before = document.createTextNode(node.nodeValue.slice(0, index));
      const word = document.createTextNode(term);
      const sup = document.createElement("sup");
      const link = document.createElement("a");
      link.href = `#fn-${number}`;
      link.id = `fnref-${number}`;
      link.className = "fnref";
      link.textContent = `[${number}]`;
      link.dataset.note = definition;
      link.setAttribute("aria-label", `${term} 용어 설명`);
      sup.append(link);
      const after = document.createTextNode(node.nodeValue.slice(index + term.length));
      node.replaceWith(before, word, sup, after);
      notes.push({ number, term, definition });
      used.add(term);
      break;
    }
  }

  if (notes.length) {
    const section = document.createElement("section");
    section.className = "summary-section footnotes";
    section.id = "glossary-notes";
    section.innerHTML = `<div class="section-kicker">FOOTNOTES</div><h2>용어 각주</h2><p class="lead">본문의 번호를 누르거나 마우스를 올리면 이 설명을 바로 확인할 수 있습니다.</p><ol>${notes.map(({number, term, definition}) => `<li id="fn-${number}"><b>${term}</b> — ${definition} <a class="fnback" href="#fnref-${number}" aria-label="본문으로 돌아가기">↩</a></li>`).join("")}</ol>`;
    main.append(section);
  }

  const popover = document.createElement("div");
  popover.className = "footnote-popover";
  popover.setAttribute("role", "tooltip");
  document.body.append(popover);
  let active = null;
  const close = () => { popover.classList.remove("is-open"); active = null; };
  const open = (link) => {
    active = link;
    popover.textContent = link.dataset.note;
    popover.classList.add("is-open");
    const rect = link.getBoundingClientRect();
    const box = popover.getBoundingClientRect();
    const left = Math.max(12, Math.min(rect.left - box.width / 2, innerWidth - box.width - 12));
    const below = rect.bottom + 10;
    popover.style.left = `${left}px`;
    popover.style.top = `${below + box.height < innerHeight ? below : rect.top - box.height - 10}px`;
  };
  document.querySelectorAll(".fnref").forEach((link) => {
    link.addEventListener("mouseenter", () => open(link));
    link.addEventListener("mouseleave", close);
    link.addEventListener("focus", () => open(link));
    link.addEventListener("blur", close);
    link.addEventListener("click", (event) => {
      if (matchMedia("(hover: none)").matches) {
        event.preventDefault();
        active === link ? close() : open(link);
      }
    });
  });
  addEventListener("scroll", close, { passive: true });
  addEventListener("resize", close);
})();
