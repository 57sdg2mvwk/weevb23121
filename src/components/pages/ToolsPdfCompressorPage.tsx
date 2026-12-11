import { DragEvent, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Download,
  FileCheck2,
  FileText,
  FolderLock,
  Layers,
  Loader2,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { type RouteId } from '../../data/assets';
import {
  compressPdfFile,
  formatBytes,
  generateSamplePedimentoPdf,
  type CompressionPresetId,
  type CompressionResult,
} from '../../utils/pdfCompressor';
import { BigMarqueeBanner, Cta2Banner, PageBanner } from './SharedPageSections';

interface ToolsPdfCompressorPageProps {
  onNavigate: (route: RouteId, hash?: string) => void;
  onOpenBooking: (topic?: string) => void;
}

interface PresetConfig {
  id: CompressionPresetId;
  label: string;
  dpi: 300 | 200 | 150;
  grayscale: boolean;
  quality: number;
  maxTargetBytes?: number;
  limitLabel: string;
  colorLabel: string;
  summary: string;
}

type JobStatus = 'processing' | 'done' | 'error';

interface PdfJobItem {
  id: string;
  file: File;
  status: JobStatus;
  stage: string;
  currentPage: number;
  totalPages: number;
  percent: number;
  result?: CompressionResult;
  errorMsg?: string;
}

export function ToolsPdfCompressorPage({ onNavigate, onOpenBooking }: ToolsPdfCompressorPageProps) {
  const { lang, tr } = useLanguage();
  const [activePreset, setActivePreset] = useState<CompressionPresetId>('vucem300');
  const [dpiOverride, setDpiOverride] = useState<300 | 200 | 150>(300);
  const [grayscaleOverride, setGrayscaleOverride] = useState<boolean>(true);
  const [jobs, setJobs] = useState<PdfJobItem[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [generatingSample, setGeneratingSample] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const urlsToRevokeRef = useRef<Set<string>>(new Set());

  const presets: Record<CompressionPresetId, PresetConfig> = {
    vucem300: {
      id: 'vucem300',
      label: tr('VUCEM 300 DPI (≤ 3 MB)', 'VUCEM 300 DPI (≤ 3 MB)'),
      dpi: 300,
      grayscale: true,
      quality: 0.66,
      maxTargetBytes: 3 * 1024 * 1024,
      limitLabel: tr('Máx. 3.0 MB por archivo', 'Max 3.0 MB per file'),
      colorLabel: tr('Escala de Grises · QR y Sellos', 'Grayscale · QR & Stamps'),
      summary: tr(
        'Calibrado a 300 DPI en escala de grises con realce de contraste para cumplir estrictamente los requisitos de VUCEM y COVE.',
        'Tuned to 300 DPI grayscale with crisp contrast boost to meet strict VUCEM and COVE customs portal limits.'
      ),
    },
    bl300: {
      id: 'bl300',
      label: tr('BL y Carta Porte (300 DPI)', 'BL & Carta Porte (300 DPI)'),
      dpi: 300,
      grayscale: false,
      quality: 0.72,
      maxTargetBytes: 5 * 1024 * 1024,
      limitLabel: tr('Máx. 5.0 MB por expediente', 'Max 5.0 MB per dossier'),
      colorLabel: tr('Color 300 DPI · Logos Nítidos', '300 DPI Color · Crisp Logos'),
      summary: tr(
        'Mantiene logos a color y códigos en 300 DPI reduciendo el peso para compartir Master BL, Carta Porte y CFDIs por enlace.',
        'Preserves full-color carrier logos and barcodes at 300 DPI while shrinking weight for Master BLs, Carta Porte, and CFDI sharing.'
      ),
    },
    inspection200: {
      id: 'inspection200',
      label: tr('Actas Inspección (200 DPI)', 'Inspection Reports (200 DPI)'),
      dpi: 200,
      grayscale: false,
      quality: 0.64,
      limitLabel: tr('Optimización Fotográfica', 'Photo Compression'),
      colorLabel: tr('Color Evidencia · Sellos y Carga', 'Color Evidence · Seals & Cargo'),
      summary: tr(
        'Reduce reportes fotográficos pesados de previos e inspecciones en puerto sin perder legibilidad en series y candados.',
        'Shrinks heavy warehouse/port inspection photo logs while keeping container seals and serial tags razor legible.'
      ),
    },
  };

  const preset = presets[activePreset];

  useEffect(() => {
    const urls = urlsToRevokeRef.current;
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
      urls.clear();
    };
  }, []);

  const handleSelectPreset = (id: CompressionPresetId) => {
    const cfg = presets[id];
    setActivePreset(id);
    setDpiOverride(cfg.dpi);
    setGrayscaleOverride(cfg.grayscale);
  };

  const runJob = async (jobId: string, file: File) => {
    const cfg = presets[activePreset];
    try {
      const result = await compressPdfFile(
        file,
        {
          dpi: dpiOverride,
          grayscale: grayscaleOverride,
          quality: cfg.quality,
          maxTargetBytes: cfg.maxTargetBytes,
          lang,
        },
        (prog) => {
          setJobs((prev) =>
            prev.map((j) =>
              j.id === jobId
                ? {
                    ...j,
                    status: 'processing',
                    stage: prog.stage,
                    currentPage: prog.currentPage,
                    totalPages: prog.totalPages,
                    percent: prog.percent,
                  }
                : j
            )
          );
        }
      );

      urlsToRevokeRef.current.add(result.url);

      setJobs((prev) =>
        prev.map((j) =>
          j.id === jobId
            ? {
                ...j,
                status: 'done',
                stage: tr('Completado y listo para descargar', 'Completed and ready to download'),
                percent: 100,
                result,
              }
            : j
        )
      );
    } catch (err) {
      setJobs((prev) =>
        prev.map((j) =>
          j.id === jobId
            ? {
                ...j,
                status: 'error',
                stage: tr('No se pudo procesar el archivo', 'Failed to process PDF'),
                percent: 0,
                errorMsg:
                  err instanceof Error
                    ? err.message
                    : tr(
                        'Verifica que el PDF no esté cifrado con contraseña.',
                        'Verify that the PDF file is not password-protected.'
                      ),
              }
            : j
        )
      );
    }
  };

  const enqueueFiles = (fileList: FileList | File[]) => {
    const pdfs = Array.from(fileList).filter(
      (f) => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf')
    );
    if (pdfs.length === 0) return;

    const newJobs: PdfJobItem[] = pdfs.map((file, idx) => ({
      id: `job-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      file,
      status: 'processing',
      stage: tr('Iniciando motor PDF 300 DPI…', 'Starting 300 DPI PDF engine…'),
      currentPage: 0,
      totalPages: 0,
      percent: 4,
    }));

    setJobs((prev) => [...newJobs, ...prev]);

    newJobs.forEach((job) => {
      void runJob(job.id, job.file);
    });
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.length) {
      enqueueFiles(e.dataTransfer.files);
    }
  };

  const handleTestSample = async () => {
    setGeneratingSample(true);
    try {
      const sampleFile = await generateSamplePedimentoPdf();
      enqueueFiles([sampleFile]);
    } finally {
      setGeneratingSample(false);
    }
  };

  const handleRecompressAll = () => {
    jobs.forEach((job) => {
      if (job.result?.url) {
        URL.revokeObjectURL(job.result.url);
        urlsToRevokeRef.current.delete(job.result.url);
      }
      setJobs((prev) =>
        prev.map((j) =>
          j.id === job.id
            ? {
                ...j,
                status: 'processing',
                stage: tr(`Re-procesando a ${dpiOverride} DPI…`, `Re-processing at ${dpiOverride} DPI…`),
                percent: 5,
                result: undefined,
                errorMsg: undefined,
              }
            : j
        )
      );
      void runJob(job.id, job.file);
    });
  };

  const removeJob = (jobId: string) => {
    setJobs((prev) => {
      const found = prev.find((j) => j.id === jobId);
      if (found?.result?.url) {
        URL.revokeObjectURL(found.result.url);
        urlsToRevokeRef.current.delete(found.result.url);
      }
      return prev.filter((j) => j.id !== jobId);
    });
  };

  const downloadResult = (res: CompressionResult) => {
    const a = document.createElement('a');
    a.href = res.url;
    a.download = res.outputFilename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const completedJobs = jobs.filter((j) => j.status === 'done' && j.result);
  const processingCount = jobs.filter((j) => j.status === 'processing').length;

  return (
    <>
      <PageBanner
        word="PDF 300"
        crumbs={[
          { label: tr('Inicio', 'Home'), route: 'home-1' },
          { label: 'Tools', route: 'tools' },
          { label: tr('Compresor PDF 300 DPI', '300 DPI PDF Compressor') },
        ]}
        titleLead={tr('Compresor PDF', 'PDF Compressor')}
        titleScribble="VUCEM 300 DPI"
        lead={tr(
          'Comprime pedimentos, Master BL, Carta Porte y actas fotográficas directamente en tu navegador a 300 DPI reales — sin subir documentos confidenciales a servidores externos.',
          'Compress pedimentos, Master BLs, Carta Porte, and port inspection dossiers directly inside your browser at true 300 DPI—without uploading confidential files to third-party servers.'
        )}
        primaryButton={{
          label: tr('Comprimir PDF Ahora', 'Compress PDF Now'),
          anchorId: 'pdf-compressor-workspace',
        }}
        secondaryButton={{
          label: tr('Activar Bóveda S3', 'Activate S3 Vault'),
          route: 'signup',
        }}
        onNavigate={onNavigate}
        visual={
          <div className="pbv pbv--doc reveal d-2 rounded-3xl border border-[#E5E5E0] bg-white p-6 shadow-[0_24px_60px_-28px_rgba(17,17,17,0.2)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ECECE7] pb-3 mb-4">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#111111]">
                <FileText size={15} aria-hidden="true" />
                WISESHIPS · TOOLS / PDF 300 DPI
              </span>
              <span className="rounded-full bg-[#D4FF3F] px-2.5 py-0.5 text-[11px] font-extrabold text-[#111111]">
                {tr('100% En Vivo', '100% Client-Side')}
              </span>
            </div>
            <div className="rounded-2xl bg-[#111111] text-white p-4 mb-3">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-white/75">{tr('Procesamiento Local Seguro', 'Private Local Processing')}</span>
                <span className="font-extrabold text-[#D4FF3F]">300 DPI · VUCEM</span>
              </div>
              <p className="m-0 text-xs leading-relaxed text-white/80">
                {tr(
                  `Renderiza cada página a ${dpiOverride} DPI${grayscaleOverride ? ' en escala de grises' : ''}, optimiza peso y descarga tu archivo al instante.`,
                  `Renders every page at ${dpiOverride} DPI${grayscaleOverride ? ' grayscale' : ''}, trims file size, and outputs your clean PDF immediately.`
                )}
              </p>
            </div>
            <p className="m-0 text-xs text-[#5C5C56]">
              {tr(
                'Cero transferencia externa: tus pedimentos y RFCs permanecen privados en tu dispositivo.',
                'Zero external file upload: your customs entries and corporate tax IDs never leave your device.'
              )}
            </p>
          </div>
        }
      />

      <section className="sec sec--surface" id="pdf-compressor-workspace">
        <div className="wrap">
          <div className="sec-head">
            <div className="reveal">
              <span className="eyebrow">{tr('Herramienta Real · Procesamiento en Vivo', 'Real Tool · In-Browser Engine')}</span>
              <h2>
                {tr('Compresor PDF a', '300 DPI PDF Compressor for')}{' '}
                <span className="serif grad-text">{tr('300 DPI para VUCEM', 'VUCEM & Customs')}</span>
              </h2>
            </div>
            <p className="reveal d-1">
              {tr(
                'Sube tus PDFs de aduana, BLs o inspecciones, elige resolución de hasta 300 DPI y descarga tu archivo listo para ventanilla electrónica.',
                'Drop your customs entries, BLs, or inspection photo packets, choose up to 300 DPI clarity, and download VUCEM-compliant PDFs.'
              )}
            </p>
          </div>

          <div className="rounded-[28px] border border-[#E5E5E0] bg-white p-5 md:p-8 shadow-[0_24px_60px_-30px_rgba(17,17,17,0.18)]">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-[#ECECE7]">
              <div className="flex flex-wrap gap-2" role="tablist" aria-label={tr('Perfiles de compresión PDF', 'PDF compression presets')}>
                {(Object.keys(presets) as CompressionPresetId[]).map((id) => {
                  const active = activePreset === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleSelectPreset(id)}
                      className={`rounded-full px-4 py-2 text-xs font-extrabold transition cursor-pointer border ${
                        active
                          ? 'border-[#111111] bg-[#111111] text-[#D4FF3F]'
                          : 'border-[#E2E2DC] bg-[#FAF9F6] text-[#464642] hover:border-[#111111]'
                      }`}
                    >
                      {presets[id].label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center rounded-full border border-[#E2E2DC] bg-[#FAF9F6] p-1">
                  {([300, 200, 150] as const).map((dpi) => (
                    <button
                      key={dpi}
                      type="button"
                      onClick={() => setDpiOverride(dpi)}
                      className={`rounded-full px-3 py-1 text-[11px] font-extrabold transition cursor-pointer border-0 ${
                        dpiOverride === dpi
                          ? 'bg-[#111111] text-[#D4FF3F]'
                          : 'bg-transparent text-[#5C5C56] hover:text-[#111111]'
                      }`}
                    >
                      {dpi} DPI
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setGrayscaleOverride((v) => !v)}
                  className={`rounded-full border px-3.5 py-1.5 text-[11px] font-extrabold transition cursor-pointer ${
                    grayscaleOverride
                      ? 'border-[#111111] bg-[#D4FF3F] text-[#111111]'
                      : 'border-[#E2E2DC] bg-[#FAF9F6] text-[#464642]'
                  }`}
                >
                  {grayscaleOverride ? tr('Escala de Grises ✓', 'Grayscale ✓') : tr('Color Original', 'Original Color')}
                </button>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF9F6] border border-[#E5E5E0] px-3 py-1.5 text-[11px] font-bold text-[#111111]">
                  <ShieldCheck size={14} className="text-[#12A150] shrink-0" aria-hidden="true" />
                  {tr('100% Privado en Navegador', '100% Browser-Private')}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1.02fr_1.18fr] gap-6 items-stretch">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`min-w-0 flex flex-col justify-between rounded-2xl border-2 border-dashed p-6 transition ${
                  isDragging
                    ? 'border-[#111111] bg-[#D4FF3F]/15'
                    : 'border-[#D2D2CA] bg-[#FAF9F6]'
                }`}
              >
                <div className="text-center py-5">
                  <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#111111] text-[#D4FF3F] shadow-sm">
                    <UploadCloud size={26} aria-hidden="true" />
                  </span>
                  <h3 className="m-0 text-lg font-bold text-[#111111]">
                    {tr('Arrastra tus PDFs aquí o selecciónalos', 'Drag your PDFs here or browse files')}
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#5C5C56]">
                    {preset.summary}
                  </p>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/pdf,.pdf"
                    multiple
                    className="sr-only"
                    onChange={(e) => {
                      if (e.target.files?.length) {
                        enqueueFiles(e.target.files);
                        e.target.value = '';
                      }
                    }}
                  />

                  <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="btn-x btn-x--accent"
                    >
                      {tr('Seleccionar PDFs', 'Select PDF Files')}
                      <span className="btn-x__icon">
                        <UploadCloud size={17} aria-hidden="true" />
                      </span>
                    </button>

                    <button
                      type="button"
                      disabled={generatingSample}
                      onClick={handleTestSample}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#111111]/25 bg-white px-4 py-3 text-xs font-extrabold text-[#111111] hover:border-[#111111] transition cursor-pointer disabled:opacity-50"
                    >
                      {generatingSample ? (
                        <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                      ) : (
                        <Sparkles size={14} aria-hidden="true" />
                      )}
                      {tr('Probar con Pedimento de Ejemplo', 'Test with Sample Customs Entry')}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-5 border-t border-[#E5E5E0]">
                  <div className="rounded-xl bg-white border border-[#ECECE7] p-3">
                    <span className="block text-[10px] font-bold uppercase text-[#6B6B65]">
                      {tr('Resolución Activa', 'Active Output')}
                    </span>
                    <strong className="block text-xs font-extrabold text-[#111111] mt-0.5">
                      {dpiOverride} DPI {grayscaleOverride ? tr('Grises', 'Grayscale') : tr('Color', 'Color')}
                    </strong>
                  </div>
                  <div className="rounded-xl bg-white border border-[#ECECE7] p-3">
                    <span className="block text-[10px] font-bold uppercase text-[#6B6B65]">
                      {tr('Límite Portal', 'Portal Cap')}
                    </span>
                    <strong className="block text-xs font-extrabold text-[#111111] mt-0.5">{preset.limitLabel}</strong>
                  </div>
                  <div className="rounded-xl bg-white border border-[#ECECE7] p-3">
                    <span className="block text-[10px] font-bold uppercase text-[#6B6B65]">
                      {tr('Motor PDF', 'PDF Engine')}
                    </span>
                    <strong className="block text-xs font-extrabold text-[#111111] mt-0.5">
                      {tr('Local · Privacidad Total', 'Local · Zero Upload')}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="min-w-0 rounded-2xl bg-[#111111] text-white p-6 flex flex-col justify-between min-h-[360px]">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-white/10">
                    <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#D4FF3F]">
                      <Layers size={14} aria-hidden="true" />
                      {tr('Procesamiento en Vivo', 'Live Processing Queue')} ({jobs.length}{' '}
                      {jobs.length === 1 ? tr('archivo', 'file') : tr('archivos', 'files')})
                    </span>

                    <div className="flex flex-wrap items-center gap-2">
                      {jobs.length > 0 && processingCount === 0 && (
                        <button
                          type="button"
                          onClick={handleRecompressAll}
                          className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/5 px-2.5 py-1 text-[11px] font-bold text-white hover:border-[#D4FF3F] cursor-pointer"
                        >
                          <RefreshCw size={11} aria-hidden="true" />
                          {tr('Re-aplicar', 'Re-run')} {dpiOverride} DPI
                        </button>
                      )}
                      {completedJobs.length > 1 && (
                        <button
                          type="button"
                          onClick={() => completedJobs.forEach((j) => j.result && downloadResult(j.result))}
                          className="inline-flex items-center gap-1 rounded-full bg-[#D4FF3F] px-3 py-1 text-[11px] font-extrabold text-[#111111] hover:brightness-95 cursor-pointer border-0"
                        >
                          <Download size={11} aria-hidden="true" />
                          {tr('Descargar Todos', 'Download All')} ({completedJobs.length})
                        </button>
                      )}
                    </div>
                  </div>

                  {jobs.length === 0 ? (
                    <div className="rounded-xl border border-white/10 bg-white/5 p-6 text-center my-4">
                      <FileText size={28} className="mx-auto mb-2.5 text-[#D4FF3F]" aria-hidden="true" />
                      <strong className="block text-sm font-bold text-white">
                        {tr('Tu cola de compresión está lista', 'Your compression queue is ready')}
                      </strong>
                      <p className="m-0 mt-1 text-xs text-white/65 max-w-sm mx-auto leading-relaxed">
                        {tr('Arrastra un PDF a la izquierda o haz clic en', 'Drop any PDF on the left or click')}{' '}
                        <strong className="text-white">
                          {tr('“Probar con Pedimento de Ejemplo”', '“Test with Sample Customs Entry”')}
                        </strong>{' '}
                        {tr(`para ver la compresión en vivo a ${dpiOverride} DPI.`, `to preview live ${dpiOverride} DPI compression.`)}
                      </p>
                    </div>
                  ) : (
                    <div className="grid gap-3 max-h-[340px] overflow-y-auto pr-1">
                      {jobs.map((job) => {
                        const res = job.result;
                        const savedPct =
                          res && res.originalBytes > 0
                            ? Math.round(((res.originalBytes - res.compressedBytes) / res.originalBytes) * 100)
                            : 0;

                        return (
                          <div
                            key={job.id}
                            className="rounded-xl border border-white/12 bg-white/5 p-3.5"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2">
                                  {job.status === 'processing' && (
                                    <Loader2 size={15} className="text-[#D4FF3F] animate-spin shrink-0" aria-hidden="true" />
                                  )}
                                  {job.status === 'done' && (
                                    <FileCheck2 size={15} className="text-[#D4FF3F] shrink-0" aria-hidden="true" />
                                  )}
                                  {job.status === 'error' && (
                                    <AlertCircle size={15} className="text-[#FCA5A5] shrink-0" aria-hidden="true" />
                                  )}
                                  <strong className="truncate text-xs font-bold text-white">{job.file.name}</strong>
                                </div>

                                <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-white/70 tabular-nums">
                                  <span>{tr('Original:', 'Original:')} {formatBytes(job.file.size)}</span>
                                  {res && (
                                    <>
                                      <ArrowRight size={11} className="text-[#D4FF3F]" aria-hidden="true" />
                                      <strong className="text-white">{formatBytes(res.compressedBytes)}</strong>
                                      <span className="rounded-full bg-[#D4FF3F] px-2 py-0.5 text-[10px] font-extrabold text-[#111111]">
                                        {savedPct >= 0 ? `-${savedPct}%` : `+${Math.abs(savedPct)}%`}
                                      </span>
                                      <span className="text-white/55">
                                        {res.pageCount} {tr('pág', 'pg')} · {res.dpiUsed} DPI · {(res.durationMs / 1000).toFixed(1)}s
                                      </span>
                                    </>
                                  )}
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => removeJob(job.id)}
                                aria-label={`${tr('Quitar', 'Remove')} ${job.file.name}`}
                                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-0 bg-white/5 text-white/60 hover:bg-white/15 hover:text-white cursor-pointer"
                              >
                                <Trash2 size={13} aria-hidden="true" />
                              </button>
                            </div>

                            {job.status === 'processing' && (
                              <div className="mt-2.5">
                                <div className="flex items-center justify-between text-[10.5px] text-[#D4FF3F] font-semibold mb-1">
                                  <span>{job.stage}</span>
                                  <span className="tabular-nums">{job.percent}%</span>
                                </div>
                                <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                                  <div
                                    className="h-full rounded-full bg-[#D4FF3F] transition-all duration-200"
                                    style={{ width: `${job.percent}%` }}
                                  />
                                </div>
                              </div>
                            )}

                            {job.status === 'error' && (
                              <p className="m-0 mt-2 text-[11px] text-[#FCA5A5]">{job.errorMsg}</p>
                            )}

                            {job.status === 'done' && res && (
                              <div className="mt-2.5 pt-2.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                                <span
                                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10.5px] font-bold ${
                                    res.vucemReady
                                      ? 'border border-[#D4FF3F]/35 bg-[#D4FF3F]/10 text-[#D4FF3F]'
                                      : 'border border-amber-400/35 bg-amber-400/10 text-amber-200'
                                  }`}
                                >
                                  <CheckCircle2 size={11} aria-hidden="true" />
                                  {res.vucemReady
                                    ? tr('Apto VUCEM (≤ 3 MB)', 'VUCEM Ready (≤ 3 MB)')
                                    : tr('Listo (sobre 3 MB — prueba 200 DPI)', 'Done (over 3 MB — try 200 DPI)')}
                                </span>

                                <button
                                  type="button"
                                  onClick={() => downloadResult(res)}
                                  className="inline-flex items-center gap-1.5 rounded-full bg-[#D4FF3F] px-3.5 py-1.5 text-[11px] font-extrabold text-[#111111] hover:brightness-95 transition cursor-pointer border-0"
                                >
                                  <Download size={12} aria-hidden="true" />
                                  {tr('Descargar PDF', 'Download PDF')}
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-white/75">
                    <FolderLock size={15} className="text-[#D4FF3F] shrink-0" aria-hidden="true" />
                    <span>
                      {tr(
                        'Tus pedimentos no salen de tu navegador; guarda historial permanente en WiseShips S3.',
                        'Files stay local in your browser; archive permanent shipment vaults inside WiseShips S3.'
                      )}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking(
                        tr(
                          'Demo de Expediente Aduanal y Bóveda AWS S3 en WiseShips',
                          'Demo: WiseShips Customs Vault & AWS S3 Archive'
                        )
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D4FF3F]/45 bg-[#D4FF3F]/15 px-4 py-2 text-xs font-extrabold text-[#D4FF3F] hover:bg-[#D4FF3F] hover:text-[#111111] transition cursor-pointer"
                  >
                    <Sparkles size={13} aria-hidden="true" />
                    {tr('Automatizar en WiseShips S3', 'Automate in WiseShips S3')}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Cta2Banner
        word="VUCEM"
        kicker={tr(
          'Conecta este compresor 300 DPI directo al expediente de cada embarque',
          'Connect this 300 DPI compressor straight to every shipment dossier'
        )}
        heading={tr(
          'Centraliza pedimentos, BLs, Carta Porte y bóveda AWS S3',
          'Unify pedimentos, BLs, Carta Porte, and your AWS S3 customs vault'
        )}
        description={tr(
          'Dentro de WiseShips CRM cada PDF se optimiza automáticamente al cargarse en el embarque con almacenamiento privado por empresa y acceso para tu cliente.',
          'Inside WiseShips CRM, uploaded PDFs compress automatically per shipment inside a private tenant AWS S3 bucket with role-based access.'
        )}
        primaryLabel={tr('Activar Plataforma Hoy', 'Activate Platform Today')}
        onPrimaryClick={() => onNavigate('signup')}
        secondaryMode="booking"
        secondaryLabel={tr('Agendar Llamada', 'Book a Call')}
        onSecondaryClick={() =>
          onOpenBooking(
            tr(
              'Demo de Expediente Aduanal y Compresor PDF 300 DPI en S3',
              'Demo: Customs Vault & 300 DPI S3 PDF Compression'
            )
          )
        }
        perks={[
          tr('300 DPI VUCEM', '300 DPI VUCEM Ready'),
          tr('Bóveda AWS S3 por empresa', 'Tenant-isolated AWS S3 Vault'),
          tr('Desarrolladores propios', 'In-house engineering team'),
        ]}
        chat={{
          avatar: 'WS',
          name: tr('Equipo WiseShips · Aduanas y S3', 'WiseShips Team · Customs & S3'),
          status: tr('Lun–Vie · 9:00 AM – 3:00 PM CDMX', 'Mon–Fri · 9:00 AM – 3:00 PM CDMX'),
          msg1: tr(
            '¿Cómo comprimen hoy sus pedimentos y anexos cuando exceden el límite de VUCEM?',
            'How does your desk shrink oversized pedimentos and BL packets before VUCEM uploads today?'
          ),
          msgMe: tr(
            'Los subimos a páginas gratuitas y luego perdemos el archivo entre carpetas.',
            'Folks use random free websites and lose track of files across desktop folders.'
          ),
          msg2: tr(
            'Con WiseShips optimizas a 300 DPI en segundos y ligas el PDF directo al embarque en S3.',
            'With WiseShips you optimize to 300 DPI locally and link files directly to the shipment S3 vault.'
          ),
        }}
        badgeText="300 DPI • VUCEM • WISESHIPS • "
      />

      <BigMarqueeBanner
        onClick={() =>
          onOpenBooking(tr('Agendar llamada operativa de 45 minutos', 'Schedule a 45-minute operations call'))
        }
      />
    </>
  );
}
