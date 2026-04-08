import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'

/**
 * Captures the A4 preview DOM element and exports it as a high-quality PDF.
 * Handles multi-page resumes by slicing the canvas based on A4 proportions.
 */
export async function exportToPdf(element: HTMLElement, fileName: string = 'resume.pdf'): Promise<void> {
  const A4_WIDTH_MM = 210
  const A4_HEIGHT_MM = 297
  const SCALE = 2 // Higher = better quality

  // Capture the element at 2x scale for crisp text
  const canvas = await html2canvas(element, {
    scale: SCALE,
    useCORS: true,
    allowTaint: true,
    backgroundColor: '#ffffff',
    logging: false
  })

  const imgWidth = A4_WIDTH_MM
  const imgHeight = (canvas.height * A4_WIDTH_MM) / canvas.width

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  })

  // If the content fits on one page
  if (imgHeight <= A4_HEIGHT_MM) {
    pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, imgWidth, imgHeight, undefined, 'FAST')
  } else {
    // Multi-page: slice the canvas
    let remainingHeight = canvas.height
    let position = 0
    const pageCanvasHeight = (canvas.width * A4_HEIGHT_MM) / A4_WIDTH_MM

    let pageIndex = 0
    while (remainingHeight > 0) {
      const pageCanvas = document.createElement('canvas')
      pageCanvas.width = canvas.width
      pageCanvas.height = Math.min(pageCanvasHeight, remainingHeight)

      const ctx = pageCanvas.getContext('2d')
      if (!ctx) break

      ctx.drawImage(canvas, 0, position, canvas.width, pageCanvas.height, 0, 0, canvas.width, pageCanvas.height)

      const pageImgHeight = (pageCanvas.height * A4_WIDTH_MM) / pageCanvas.width

      if (pageIndex > 0) {
        pdf.addPage()
      }

      pdf.addImage(pageCanvas.toDataURL('image/png'), 'PNG', 0, 0, imgWidth, pageImgHeight, undefined, 'FAST')

      remainingHeight -= pageCanvasHeight
      position += pageCanvasHeight
      pageIndex++
    }
  }

  pdf.save(fileName)
}
