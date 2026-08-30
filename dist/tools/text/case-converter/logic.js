// SSDK Tool Logic - Case Converter
export function validate(inputs) {
  if (!inputs.toolInput || inputs.toolInput.trim() === "") {
    throw new Error("Please enter some text to convert.");
  }
  return true;
}

export async function execute(inputs) {
  const text = inputs.toolInput;
  const mode = inputs.caseType || "UPPERCASE";
  
  let result = text;
  
  switch(mode) {
    case "UPPERCASE":
      result = text.toUpperCase();
      break;
    case "lowercase":
      result = text.toLowerCase();
      break;
    case "Title Case":
      result = text.toLowerCase().replace(/\\b\\w/g, c => c.toUpperCase());
      break;
    case "Sentence case":
      result = text.toLowerCase().replace(/(^\\s*\\w|[.!?]\\s+\\w)/g, c => c.toUpperCase());
      break;
    case "camelCase":
      result = text.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase());
      break;
    case "snake_case":
      result = text.match(/[A-Z]{2,}(?=[A-Z][a-z]+[0-9]*|\\b)|[A-Z]?[a-z]+[0-9]*|[A-Z]|[0-9]+/g)
               ?.map(x => x.toLowerCase()).join('_') || text;
      break;
    case "kebab-case":
      result = text.match(/[A-Z]{2,}(?=[A-Z][a-z]+[0-9]*|\\b)|[A-Z]?[a-z]+[0-9]*|[A-Z]|[0-9]+/g)
               ?.map(x => x.toLowerCase()).join('-') || text;
      break;
    case "PascalCase":
      result = text.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase())
                   .replace(/^[a-z]/, c => c.toUpperCase());
      break;
  }
  
  return {
    toolOutput: result
  };
}
