const convertMarkdown = () => {
  const input = document.getElementById("markdown-input").value;
  const output = document.getElementById("html-output");
  const preview = document.getElementById("preview");
  
  let outputText = input;

  outputText = outputText.replace(/^###\s+(.+)$/gm, `<h3>$1</h3>`); 
  outputText = outputText.replace(/^##\s+(.+)$/gm, `<h2>$1</h2>`); 
  outputText = outputText.replace(/^#\s+(.+)$/gm, `<h1>$1</h1>`); 
  outputText = outputText.replace(/^>\s*(.+)$/gm,`<blockquote>$1</blockquote>`)
  outputText = outputText.replace(/\*\*(.+?)\*\*/gm, `<strong>$1</strong>`); 
  outputText = outputText.replace(/__(.+?)__/gm, `<strong>$1</strong>`); 
  outputText = outputText.replace(/\*(.*?)\*/gm,`<em>$1</em>`)
  outputText = outputText.replace(/(\*|_)(.*?)\1/gm,`<em>$2</em>`)
  outputText = outputText.replace(/!\[(.+?)\]\((.+?)\)/g, '<img alt="$1" src="$2">');
  outputText = outputText.replace(/\[(.+?)\]\((.+?)\)/gm,`<a href="$2">$1</a>`) 

  output.innerText = outputText; 
  preview.innerHTML = outputText;

  return outputText;
}

document.getElementById("markdown-input").addEventListener("input", convertMarkdown);