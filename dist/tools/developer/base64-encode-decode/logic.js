// SSDK Tool Logic - Base64 Encode/Decode
export function validate(inputs) {
  if (!inputs.toolInput || inputs.toolInput.trim() === "") {
    throw new Error("Please enter some text to process.");
  }
  return true;
}

export async function execute(inputs) {
  const rawText = inputs.toolInput;
  const mode = inputs.mode || "Encode to Base64";
  
  try {
    let result = "";
    if (mode === "Encode to Base64") {
      // Support for Unicode encoding
      const utf8Bytes = new TextEncoder().encode(rawText);
      const binString = String.fromCodePoint(...utf8Bytes);
      result = btoa(binString);
    } else {
      // Decode with Unicode support
      const binString = atob(rawText.trim());
      const bytes = Uint8Array.from(binString, (m) => m.codePointAt(0));
      result = new TextDecoder().decode(bytes);
    }
    
    return {
      toolOutput: result
    };
  } catch (err) {
    throw new Error("Processing failed: " + err.message + " (If decoding, ensure the input is valid Base64)");
  }
}
