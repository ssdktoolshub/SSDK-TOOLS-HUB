// SSDK Tool Logic - Split PDF
export function validate(inputs) {
  if (!inputs.pdfFiles || inputs.pdfFiles.length === 0) {
    throw new Error("Please upload a PDF file to split.");
  }
  if (!inputs.pageRange || inputs.pageRange.trim() === "") {
    throw new Error("Please enter a page range to extract (e.g., 1-5).");
  }
  return true;
}

function parsePageRange(rangeStr, maxPages) {
  const pages = new Set();
  const parts = rangeStr.split(',');
  
  for (const part of parts) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    
    if (trimmed.includes('-')) {
      const [startStr, endStr] = trimmed.split('-');
      const start = parseInt(startStr);
      const end = parseInt(endStr);
      
      if (!isNaN(start) && !isNaN(end)) {
        const min = Math.max(1, Math.min(start, end));
        const max = Math.min(maxPages, Math.max(start, end));
        for (let i = min; i <= max; i++) {
          pages.add(i - 1); // zero-indexed for pdf-lib
        }
      }
    } else {
      const pageNum = parseInt(trimmed);
      if (!isNaN(pageNum) && pageNum >= 1 && pageNum <= maxPages) {
        pages.add(pageNum - 1);
      }
    }
  }
  
  return Array.from(pages).sort((a, b) => a - b);
}

export async function execute(inputs) {
  const fileData = inputs.pdfFiles[0]; // We only take the first file for splitting
  const pageRangeStr = inputs.pageRange;
  
  if (typeof window !== 'undefined' && window.PDFLib) {
    try {
      const { PDFDocument } = window.PDFLib;
      
      // Load the original PDF
      const pdfDoc = await PDFDocument.load(fileData.arrayBuffer);
      const totalPages = pdfDoc.getPageCount();
      
      const pagesToExtract = parsePageRange(pageRangeStr, totalPages);
      
      if (pagesToExtract.length === 0) {
        throw new Error("No valid pages found in range. The document has " + totalPages + " pages.");
      }
      
      const newPdf = await PDFDocument.create();
      const copiedPages = await newPdf.copyPages(pdfDoc, pagesToExtract);
      copiedPages.forEach((page) => newPdf.addPage(page));
      
      const pdfBytes = await newPdf.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      
      const statsHtml = `
        <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:12px; margin-bottom:12px;">
          <div style="flex:1; background:rgba(255,255,255,0.05); padding:16px; border-radius:12px; text-align:center; border: 1px solid var(--color-border);">
            <div style="font-size:var(--font-size-small); color:var(--color-muted);">Original Pages</div>
            <div style="font-size:1.5rem; font-weight:bold; color:var(--color-danger);">${totalPages}</div>
          </div>
          <div style="flex:1; background:rgba(255,255,255,0.05); padding:16px; border-radius:12px; text-align:center; border: 1px solid var(--color-border);">
            <div style="font-size:var(--font-size-small); color:var(--color-muted);">Extracted Pages</div>
            <div style="font-size:1.5rem; font-weight:bold; color:var(--color-success);">${pagesToExtract.length}</div>
          </div>
        </div>
      `;
      
      return {
        outputBlob: blob,
        filename: fileData.file.name.replace(/\.[^/.]+$/, "") + '-split.pdf',
        htmlPreview: statsHtml
      };
      
    } catch (err) {
      throw new Error("Error splitting PDF: " + err.message);
    }
  } else {
    throw new Error("PDF processing library is not loaded.");
  }
}
