// SSDK Tool Logic - JSON Formatter
export function validate(inputs) {
  if (!inputs.toolInput || inputs.toolInput.trim() === "") {
    throw new Error("Please enter some JSON to format.");
  }
  return true;
}

export async function execute(inputs) {
  const rawJson = inputs.toolInput.trim();
  const indentOption = inputs.indent || "2 Spaces";
  
  let space = 2;
  if (indentOption === "4 Spaces") space = 4;
  else if (indentOption === "Tab") space = '\t';
  else if (indentOption === "Minify") space = 0;
  
  try {
    const parsed = JSON.parse(rawJson);
    const formatted = JSON.stringify(parsed, null, space);
    
    const statsHtml = `
      <div style="background:rgba(16, 185, 129, 0.1); padding:12px; border-radius:8px; border: 1px solid rgba(16, 185, 129, 0.3); margin-bottom: 16px; display: flex; align-items: center; gap: 8px;">
        <span style="font-size: 1.5rem;">✅</span> 
        <span style="color: var(--color-success); font-weight: 500;">Valid JSON. Formatted successfully!</span>
      </div>
    `;
    
    return {
      toolOutput: formatted,
      htmlPreview: statsHtml
    };
  } catch (err) {
    throw new Error("Invalid JSON: " + err.message);
  }
}
