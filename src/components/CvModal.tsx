import { useEffect, useState } from 'react';
import { Check, Download, Printer, X } from 'lucide-react';
import { CV_DATA } from '../data/portfolioData';
import { buildCvPlainText } from '../utils/portfolio';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  const [downloadedFormat, setDownloadedFormat] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const plainText = buildCvPlainText(CV_DATA);

  const handleDownloadTxt = () => {
    const blob = new Blob([plainText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Nishan-Shrestha-CV.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setDownloadedFormat('TXT saved');
    window.setTimeout(() => setDownloadedFormat(null), 2400);
  };

  const handlePrint = () => {
    onClose();
    window.setTimeout(() => window.print(), 120);
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#F7F6F2] text-[#111110]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
    >
      <div className="max-w-[780px] mx-auto px-5 sm:px-10 py-10 sm:py-14">
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#DCDAD2]">
          <div>
            <h3 id="cv-modal-title" className="font-display font-bold text-2xl sm:text-3xl text-[#111110]">
              Download Curriculum Vitae
            </h3>
            <p className="text-xs font-mono text-[#66645E] mt-1.5">
              {CV_DATA.honorific} {CV_DATA.fullName} · NEC Reg. No. {CV_DATA.certification.registrationNo}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close download CV dialog"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#111110] hover:text-[#1E5AA8] transition-colors cursor-pointer shrink-0"
          >
            <span>Close</span>
            <X className="w-4 h-4" />
          </button>
        </div>

        <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#2C2B27] py-8 border-b border-[#DCDAD2]">
          {plainText}
        </pre>

        <div className="pt-6 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs text-[#66645E]">
            {downloadedFormat ? (
              <span className="inline-flex items-center gap-1.5 text-[#1E5AA8] font-medium">
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                {downloadedFormat}
              </span>
            ) : (
              'Download the original Europass PDF or a clean plain-text copy.'
            )}
          </span>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 pb-0.5 border-b border-[#DCDAD2] hover:border-[#111110] text-[#111110] transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadTxt}
              className="inline-flex items-center gap-1.5 pb-0.5 border-b border-[#DCDAD2] hover:border-[#111110] text-[#111110] transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>.TXT</span>
            </button>

            <a
              href={CV_DATA.originalPdfUrl}
              download="Nishan_Shrestha_CV.pdf"
              className="inline-flex items-center gap-1.5 pb-0.5 border-b border-[#111110] hover:border-[#1E5AA8] hover:text-[#1E5AA8] font-medium text-[#111110] transition-colors"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Original PDF</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
