function convertMarkdown() {
  const markdown = document.getElementById("markdown-input").value;

  const html = markdown
    .replace(/^# (.+)$/gm, "<h1>$1</h1>")
    .replace(/^## (.+)$/gm, "<h2>$1</h2>").replace(/^### (.+)$/gm, "<h3>$1</h3>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/__(.+?)__/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/_(.+?)_/g, "<em>$1</em>").replace(/!\[(.+?)\]\((.+?)\)/g, '<img alt="$1" src="$2">')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>').replace(/^>\s+(.+)$/gm, "<blockquote>$1</blockquote>");


    

  document.getElementById("html-output").textContent = html;
  document.getElementById("preview").innerHTML = html;

  return html;
}

document.getElementById("markdown-input").addEventListener("input", convertMarkdown);