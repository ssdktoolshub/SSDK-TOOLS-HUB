// SSDK Tool Logic - Word Counter
export function validate(inputs) {
  if (!inputs.toolInput || inputs.toolInput.trim() === "") {
    throw new Error("Please enter some text to analyze.");
  }
  return true;
}

export async function execute(inputs) {
  const text = inputs.toolInput;
  
  const charCount = text.length;
  const charNoSpaces = text.replace(/\\s/g, '').length;
  const wordCount = text.trim() === '' ? 0 : text.trim().split(/\\s+/).length;
  const sentenceCount = text.split(/[.!?]+/).filter(Boolean).length;
  const paragraphCount = text.split(/\\n+/).filter(Boolean).length;
  const readingTime = Math.ceil(wordCount / 200); // approx 200 words per min
  
  const outputText = `Characters: ${charCount}
Characters (no spaces): ${charNoSpaces}
Words: ${wordCount}
Sentences: ${sentenceCount}
Paragraphs: ${paragraphCount}
Reading Time: ~${readingTime} minute(s)`;
  
  const statsHtml = `
    <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:12px; margin-bottom:12px;">
      <div style="flex:1; background:rgba(255,255,255,0.05); padding:16px; border-radius:12px; text-align:center; border: 1px solid var(--color-border);">
        <div style="font-size:var(--font-size-small); color:var(--color-muted);">Words</div>
        <div style="font-size:1.5rem; font-weight:bold; color:var(--color-primary);">${wordCount}</div>
      </div>
      <div style="flex:1; background:rgba(255,255,255,0.05); padding:16px; border-radius:12px; text-align:center; border: 1px solid var(--color-border);">
        <div style="font-size:var(--font-size-small); color:var(--color-muted);">Characters</div>
        <div style="font-size:1.5rem; font-weight:bold; color:var(--color-success);">${charCount}</div>
      </div>
      <div style="flex:1; background:rgba(255,255,255,0.05); padding:16px; border-radius:12px; text-align:center; border: 1px solid var(--color-border);">
        <div style="font-size:var(--font-size-small); color:var(--color-muted);">Paragraphs</div>
        <div style="font-size:1.5rem; font-weight:bold; color:var(--color-info);">${paragraphCount}</div>
      </div>
    </div>
  `;
  
  return {
    toolOutput: outputText,
    htmlPreview: statsHtml
  };
}