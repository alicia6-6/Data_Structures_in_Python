(() => {
  const keywords = new Set([
    "and", "as", "assert", "async", "await", "break", "class", "continue",
    "def", "del", "elif", "else", "except", "False", "finally", "for",
    "from", "global", "if", "import", "in", "is", "lambda", "None",
    "nonlocal", "not", "or", "pass", "raise", "return", "True", "try",
    "while", "with", "yield"
  ]);
  const builtins = new Set([
    "abs", "all", "any", "bool", "dict", "enumerate", "float", "input",
    "int", "len", "list", "map", "max", "min", "print", "range", "reversed",
    "set", "sorted", "str", "sum", "tuple", "zip"
  ]);
  const tokenPattern = /(#.*$)|((?:[rubfRUBF]{0,2})(?:'''[\s\S]*?'''|"""[\s\S]*?"""|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"))|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_]\w*)\b/g;

  function highlight(line, target) {
    let cursor = 0;
    for (const match of line.matchAll(tokenPattern)) {
      target.append(document.createTextNode(line.slice(cursor, match.index)));
      const value = match[0];
      const span = document.createElement("span");
      if (match[1]) span.className = "tok-comment";
      else if (match[2]) span.className = "tok-string";
      else if (match[3]) span.className = "tok-number";
      else if (keywords.has(value)) span.className = "tok-keyword";
      else if (builtins.has(value)) span.className = "tok-builtin";
      else span.className = "tok-name";
      span.textContent = value;
      target.append(span);
      cursor = match.index + value.length;
    }
    target.append(document.createTextNode(line.slice(cursor)));
  }

  document.querySelectorAll(".summary-section pre.q-image-text > code").forEach((code) => {
    const source = code.textContent.replace(/^\n|\n$/g, "");
    code.textContent = "";
    source.split("\n").forEach((line, index) => {
      const row = document.createElement("span");
      row.className = "code-line";
      row.dataset.line = String(index + 1);
      highlight(line, row);
      code.append(row);
    });
    code.parentElement.classList.add("vscode-block");
    code.parentElement.setAttribute("aria-label", "Python 코드 예제");
  });
})();
