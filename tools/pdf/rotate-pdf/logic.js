// SSDK Tool Logic - Rotate PDF
export function validate(inputs) {
  if (!inputs.pdfFiles || inputs.pdfFiles.length === 0) {
    throw new Error("Please upload a PDF file to rotate.");
  }
  return true;
}

export async function execute(inputs) {
  const fileData = inputs.pdfFiles[0];
  const angleStr = inputs.angle || "90 Degrees Clockwise";
  
  if (typeof window !== 'undefined' && window.PDFLib) {
    try {
      const { PDFDocument, degrees } = window.PDFLib;
      
      const pdfDoc = await PDFDocument.load(fileData.arrayBuffer);
      const pages = pdfDoc.getPages();
      
      let rotDegrees = 90;
      if (angleStr === "180 Degrees") rotDegrees = 180;
      else if (angleStr === "90 Degrees Counter-Clockwise") rotDegrees = -90;
      
      pages.forEach(page => {
        const currentRotation = page.getRotation().angle;
        page.setRotation(degrees(currentRotation + rotDegrees));
      });
      
      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      
      const statsHtml = `
        <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:12px; margin-bottom:12px;">
          <div style="flex:1; background:rgba(255,255,255,0.05); padding:16px; border-radius:12px; text-align:center; border: 1px solid var(--color-border);">
            <div style="font-size:var(--font-size-small); color:var(--color-muted);">Pages Rotated</div>
            <div style="font-size:1.5rem; font-weight:bold; color:var(--color-primary);">${pages.length}</div>
          </div>
          <div style="flex:1; background:rgba(255,255,255,0.05); padding:16px; border-radius:12px; text-align:center; border: 1px solid var(--color-border);">
            <div style="font-size:var(--font-size-small); color:var(--color-muted);">Rotation Applied</div>
            <div style="font-size:1.5rem; font-weight:bold; color:var(--color-success);">${angleStr}</div>
          </div>
        </div>
      `;
      
      return {
        outputBlob: blob,
        filename: fileData.file.name.replace(/\.[^/.]+$/, "") + '-rotated.pdf',
        htmlPreview: statsHtml
      };
      
    } catch (err) {
      throw new Error("Error rotating PDF: " + err.message);
    }
  } else {
    throw new Error("PDF processing library is not loaded.");
  }
}