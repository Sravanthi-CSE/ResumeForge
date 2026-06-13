import { jsPDF } from "jspdf";

export async function exportPdf(element: HTMLElement, filename: string) {
  // Clone the element so we can measure + capture it outside the scroll container
  const clone = element.cloneNode(true) as HTMLElement;
  clone.style.position = "fixed";
  clone.style.top = "0";
  clone.style.left = "0";
  clone.style.zIndex = "-9999";
  clone.style.width = element.offsetWidth + "px";
  clone.style.transform = "none";
  clone.style.maxWidth = "none";
  clone.style.maxHeight = "none";
  clone.style.overflow = "visible";
  document.body.appendChild(clone);

  // Small delay to let browser lay out the clone
  await new Promise(r => setTimeout(r, 100));

  const { default: html2canvas } = await import("html2canvas");

  const canvas = await html2canvas(clone, {
    scale: 2,
    useCORS: true,
    allowTaint: true,
    backgroundColor: "#ffffff",
    logging: false,
    width: clone.offsetWidth,
    height: clone.scrollHeight,
  });

  // Remove clone
  document.body.removeChild(clone);

  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const imgWidth = pageWidth;
  const imgHeight = (canvas.height * pageWidth) / canvas.width;

  let heightLeft = imgHeight;
  let position = 0;

  pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
  heightLeft -= pageHeight;

  while (heightLeft > 0) {
    position = position - pageHeight;
    pdf.addPage();
    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;
  }

  pdf.save(`${filename || "resume"}.pdf`);
}
