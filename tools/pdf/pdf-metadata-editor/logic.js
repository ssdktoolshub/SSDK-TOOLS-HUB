// SSDK Tool Logic - PDF Metadata Editor
export function validate(inputs) {
  if (!inputs.pdfFiles || inputs.pdfFiles.length === 0) {
    throw new Error("Please upload a PDF file to edit its metadata.");
  }
  return true;
}

export async function execute(inputs) {
  const fileData = inputs.pdfFiles[0];
  
  if (typeof window !== 'undefined' && window.PDFLib) {
    try {
      const { PDFDocument } = window.PDFLib;
      const pdfDoc = await PDFDocument.load(fileData.arrayBuffer);
      
      // Apply new metadata if provided
      if (inputs.title) pdfDoc.setTitle(inputs.title);
      if (inputs.author) pdfDoc.setAuthor(inputs.author);
      if (inputs.subject) pdfDoc.setSubject(inputs.subject);
      if (inputs.keywords) {
        const keywordArr = inputs.keywords.split(',').map(k => k.trim()).filter(k => k);
        if (keywordArr.length) pdfDoc.setKeywords(keywordArr);
      }
      if (inputs.producer) pdfDoc.setProducer(inputs.producer);
      if (inputs.creator) pdfDoc.setCreator(inputs.creator);
      
      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      
      const statsHtml = `
        <div style="background:rgba(255,255,255,0.05); padding:16px; border-radius:12px; border: 1px solid var(--color-border); margin-bottom: 24px; text-align: left;">
          <h4 style="margin-top: 0; color: var(--color-primary);">Metadata Updated Successfully</h4>
          <ul style="color: var(--color-muted); line-height: 1.8; margin-bottom: 0;">
            <li><strong>Title:</strong> ${inputs.title || '<em>Unchanged</em>'}</li>
            <li><strong>Author:</strong> ${inputs.author || '<em>Unchanged</em>'}</li>
            <li><strong>Subject:</strong> ${inputs.subject || '<em>Unchanged</em>'}</li>
            <li><strong>Keywords:</strong> ${inputs.keywords || '<em>Unchanged</em>'}</li>
          </ul>
        </div>
      `;
      
      return {
        outputBlob: blob,
        filename: fileData.file.name.replace(/\.[^/.]+$/, "") + '-meta.pdf',
        htmlPreview: statsHtml
      };
      
    } catch (err) {
      throw new Error("Error editing PDF metadata: " + err.message);
    }
  } else {
    throw new Error("PDF processing library is not loaded.");
  }
}
