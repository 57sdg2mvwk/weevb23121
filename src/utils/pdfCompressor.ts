import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { PDFDocument } from 'pdf-lib';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerSrc;

export type CompressionPresetId = 'vucem300' | 'bl300' | 'inspection200';

export interface CompressionProgress {
  stage: string;
  currentPage: number;
  totalPages: number;
  percent: number;
}

export interface CompressionResult {
  blob: Blob;
  url: string;
  outputFilename: string;
  originalBytes: number;
  compressedBytes: number;
  pageCount: number;
  dpiUsed: number;
  grayscaleUsed: boolean;
  vucemReady: boolean;
  durationMs: number;
}

export interface CompressionOptions {
  dpi: number;
  grayscale: boolean;
  quality: number;
  maxTargetBytes?: number;
  lang?: 'es' | 'en';
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(0)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function canvasToJpegBytes(canvas: HTMLCanvasElement, quality: number): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      async (blob) => {
        if (!blob) {
          reject(new Error('Could not encode PDF page.'));
          return;
        }
        const buf = await blob.arrayBuffer();
        resolve(new Uint8Array(buf));
      },
      'image/jpeg',
      quality
    );
  });
}

function applyVucemGrayscaleContrast(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imgData.data;

  // Luminance conversion + mild contrast boost so stamps, barcodes, and QR remain razor sharp
  const contrast = 1.15;
  const factor = (259 * (contrast * 40 + 255)) / (255 * (259 - contrast * 40));

  for (let i = 0; i < data.length; i += 4) {
    const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    let adjusted = factor * (lum - 128) + 128;
    // Clamp light paper background close to white for cleaner compression
    if (adjusted > 236) adjusted = 255;
    else if (adjusted < 0) adjusted = 0;
    data[i] = adjusted;
    data[i + 1] = adjusted;
    data[i + 2] = adjusted;
  }

  ctx.putImageData(imgData, 0, 0);
}

async function buildPdfFromCanvases(
  pages: Array<{ canvas: HTMLCanvasElement; widthPt: number; heightPt: number }>,
  quality: number
): Promise<Uint8Array> {
  const outDoc = await PDFDocument.create();
  outDoc.setProducer('WiseShips CRM — VUCEM PDF Compressor');
  outDoc.setCreator('WiseShips Tools');

  for (const p of pages) {
    const jpgBytes = await canvasToJpegBytes(p.canvas, quality);
    const embedded = await outDoc.embedJpg(jpgBytes);
    const page = outDoc.addPage([p.widthPt, p.heightPt]);
    page.drawImage(embedded, {
      x: 0,
      y: 0,
      width: p.widthPt,
      height: p.heightPt,
    });
  }

  return outDoc.save({ useObjectStreams: true });
}

export async function compressPdfFile(
  file: File,
  options: CompressionOptions,
  onProgress: (info: CompressionProgress) => void
): Promise<CompressionResult> {
  const startTime = performance.now();
  const originalBytes = file.size;
  const isEn = options.lang === 'en';

  onProgress({
    stage: isEn ? 'Reading PDF structure…' : 'Leyendo estructura PDF…',
    currentPage: 0,
    totalPages: 0,
    percent: 6,
  });

  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer) });
  const pdfDoc = await loadingTask.promise;
  const totalPages = pdfDoc.numPages;

  const renderedPages: Array<{ canvas: HTMLCanvasElement; widthPt: number; heightPt: number }> = [];
  const baseScale = options.dpi / 72;

  for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
    onProgress({
      stage: isEn
        ? `Processing page ${pageNum} of ${totalPages} at ${options.dpi} DPI${options.grayscale ? ' (Grayscale)' : ''}…`
        : `Procesando página ${pageNum} de ${totalPages} a ${options.dpi} DPI${options.grayscale ? ' (Escala de Grises)' : ''}…`,
      currentPage: pageNum,
      totalPages,
      percent: 10 + Math.round((pageNum / totalPages) * 65),
    });

    const page = await pdfDoc.getPage(pageNum);
    const ptViewport = page.getViewport({ scale: 1 });

    // Protect browser canvas max dimension on oversized engineering/CAD sheets
    const maxDimAtTarget = Math.max(ptViewport.width, ptViewport.height) * baseScale;
    const safeScale = maxDimAtTarget > 4200 ? (4200 / Math.max(ptViewport.width, ptViewport.height)) : baseScale;
    const renderViewport = page.getViewport({ scale: safeScale });

    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.floor(renderViewport.width));
    canvas.height = Math.max(1, Math.floor(renderViewport.height));

    const ctx = canvas.getContext('2d', { willReadFrequently: options.grayscale });
    if (!ctx) {
      throw new Error(
        isEn
          ? 'Could not initialize PDF rendering canvas.'
          : 'No se pudo inicializar el lienzo de renderizado PDF.'
      );
    }

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    await page.render({
      canvasContext: ctx,
      viewport: renderViewport,
      canvas,
    }).promise;

    if (options.grayscale) {
      applyVucemGrayscaleContrast(canvas);
    }

    renderedPages.push({
      canvas,
      widthPt: ptViewport.width,
      heightPt: ptViewport.height,
    });
  }

  onProgress({
    stage: isEn ? `Packing PDF at ${options.dpi} DPI…` : `Empaquetando PDF a ${options.dpi} DPI…`,
    currentPage: totalPages,
    totalPages,
    percent: 82,
  });

  let finalBytes = await buildPdfFromCanvases(renderedPages, options.quality);

  // Adaptive VUCEM target fit if user picked VUCEM <= 3 MB limit and file still exceeds it
  if (options.maxTargetBytes && finalBytes.length > options.maxTargetBytes) {
    const passQualities = [0.46, 0.34, 0.24];
    for (let i = 0; i < passQualities.length; i++) {
      const q = passQualities[i];
      if (q >= options.quality) continue;
      onProgress({
        stage: isEn
          ? `Tuning compression (${Math.round(q * 100)}%) to fit VUCEM ≤ 3 MB limit…`
          : `Ajustando compresión (${Math.round(q * 100)}%) para cumplir límite VUCEM ≤ 3 MB…`,
        currentPage: totalPages,
        totalPages,
        percent: 86 + i * 4,
      });
      finalBytes = await buildPdfFromCanvases(renderedPages, q);
      if (finalBytes.length <= options.maxTargetBytes) break;
    }
  }

  // Release temporary page canvases
  renderedPages.forEach((p) => {
    p.canvas.width = 0;
    p.canvas.height = 0;
  });
  await pdfDoc.cleanup();
  await loadingTask.destroy();

  const blob = new Blob([finalBytes as unknown as BlobPart], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const baseName = file.name.replace(/\.pdf$/i, '');
  const outputFilename = `${baseName}_WiseShips_${options.dpi}dpi.pdf`;

  onProgress({
    stage: isEn ? 'Ready to download!' : '¡Listo para descargar!',
    currentPage: totalPages,
    totalPages,
    percent: 100,
  });

  return {
    blob,
    url,
    outputFilename,
    originalBytes,
    compressedBytes: finalBytes.length,
    pageCount: totalPages,
    dpiUsed: options.dpi,
    grayscaleUsed: options.grayscale,
    vucemReady: finalBytes.length <= 3 * 1024 * 1024,
    durationMs: Math.round(performance.now() - startTime),
  };
}

/** Generates a genuine multi-page heavy sample PDF locally in memory for instant user testing */
export async function generateSamplePedimentoPdf(): Promise<File> {
  const doc = await PDFDocument.create();
  const sampleCanvas = document.createElement('canvas');
  sampleCanvas.width = 1650;
  sampleCanvas.height = 2200;
  const ctx = sampleCanvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#FAF8F2';
    ctx.fillRect(0, 0, sampleCanvas.width, sampleCanvas.height);

    ctx.fillStyle = '#111111';
    ctx.fillRect(90, 90, 1470, 130);
    ctx.fillStyle = '#D4FF3F';
    ctx.font = 'bold 42px sans-serif';
    ctx.fillText('PEDIMENTO DE IMPORTACIÓN · ANEXO 22 (MUESTRA)', 130, 172);

    ctx.strokeStyle = '#333333';
    ctx.lineWidth = 4;
    ctx.strokeRect(90, 260, 1470, 1800);

    ctx.fillStyle = '#222222';
    ctx.font = 'bold 30px monospace';
    const lines = [
      'ADUANA: 160 MANZANILLO, COL.   |   PATENTE: 3942   |   PEDIMENTO: 26 16 3942 6004021',
      'RÉGIMEN: IMD DEFINITIVA       |   CLAVE: A1        |   TC: 17.8520 MXN',
      'IMPORTADOR: NAVIS CARGO LOGISTICS S.A. DE C.V.  |   RFC: NCL1904128A1',
      'CONTENEDOR ISO 6346: MSKU9070323 (40HC)         |   MBL: MAEU94821044',
      'CONSOLIDADO / COVE: COVE268810921               |   FACTURA: INV-88412-CN',
    ];
    lines.forEach((line, idx) => {
      ctx.fillText(line, 130, 350 + idx * 64);
    });

    // Simulate scanned noisy background texture & seal blocks to represent heavy PDF bytes
    for (let y = 720; y < 1960; y += 26) {
      ctx.fillStyle = y % 52 === 0 ? '#EAE7DF' : '#F4F2EB';
      ctx.fillRect(130, y, 1390, 20);
      ctx.fillStyle = '#333333';
      ctx.font = '22px monospace';
      ctx.fillText(
        `FRACCIÓN 8544.42.99  |  BULTOS: 14 PALLETS  |  PESO: 12,480 KG  |  VALOR ADUANA: $48,920 USD`,
        145,
        y + 15
      );
    }
  }

  // Embed high-weight PNG-rasterized image inside PDF across 2 pages so compression drops MB sharply
  const pngBlob = await new Promise<Blob | null>((res) => sampleCanvas.toBlob(res, 'image/png'));
  const pngBytes = pngBlob ? new Uint8Array(await pngBlob.arrayBuffer()) : new Uint8Array();
  const embeddedImg = await doc.embedPng(pngBytes);

  for (let i = 0; i < 2; i++) {
    const p = doc.addPage([612, 792]);
    p.drawImage(embeddedImg, { x: 0, y: 0, width: 612, height: 792 });
  }

  const bytes = await doc.save();
  return new File([bytes as unknown as BlobPart], 'Pedimento_4021_Manzanillo_Original.pdf', {
    type: 'application/pdf',
  });
}
