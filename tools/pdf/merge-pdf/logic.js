// SSDK Tool Logic - Merge PDF
export function validate(inputs) {
  if (!inputs.pdfFiles || inputs.pdfFiles.length < 2) {
    throw new Error("Please upload at least two PDF files to merge.");
  }
  return true;
}

export async function execute(inputs) {
  const pdfFiles = inputs.pdfFiles;
  
  if (typeof window !== 'undefined' && window.PDFLib) {
    try {
      const { PDFDocument } = window.PDFLib;
      const mergedPdf = await PDFDocument.create();
      
      let totalOriginalSize = 0;
      let totalOriginalPages = 0;
      
      for (const item of pdfFiles) {
        totalOriginalSize += item.file.size;
        
        // Load the PDF to be merged
        const pdfDoc = await PDFDocument.load(item.arrayBuffer);
        const pageCount = pdfDoc.getPageCount();
        totalOriginalPages += pageCount;
        
        // Copy all pages
        const copiedPages = await mergedPdf.copyPages(pdfDoc, pdfDoc.getPageIndices());
        copiedPages.forEach((page) => mergedPdf.addPage(page));
      }
      
      // Serialize the merged PDF
      const pdfBytes = await mergedPdf.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      
      const origSizeKb = (totalOriginalSize / 1024).toFixed(1);
      const newSizeKb = (blob.size / 1024).toFixed(1);
      
      const statsHtml = `
        <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:12px; margin-bottom:12px;">
          <div style="flex:1; background:rgba(255,255,255,0.05); padding:16px; border-radius:12px; text-align:center; border: 1px solid var(--color-border);">
            <div style="font-size:var(--font-size-small); color:var(--color-muted);">Files Merged</div>
            <div style="font-size:1.5rem; font-weight:bold; color:var(--color-primary);">${pdfFiles.length}</div>
          </div>
          <div style="flex:1; background:rgba(255,255,255,0.05); padding:16px; border-radius:12px; text-align:center; border: 1px solid var(--color-border);">
            <div style="font-size:var(--font-size-small); color:var(--color-muted);">Total Pages</div>
            <div style="font-size:1.5rem; font-weight:bold; color:var(--color-success);">${totalOriginalPages}</div>
          </div>
        </div>
      `;
      
      return {
        outputBlob: blob,
        filename: 'merged-document.pdf',
        htmlPreview: statsHtml
      };
      
    } catch (err) {
      throw new Error("Error merging PDFs: " + err.message);
    }
  } else {
    throw new Error("PDF processing library is not loaded.");
  }
}