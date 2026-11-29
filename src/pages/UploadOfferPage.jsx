import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useDatabase } from '../context/DatabaseContext';
import { useNotification } from '../context/NotificationContext';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { generateFileFingerprint, generateTextFingerprint } from '../services/hashingService';
import { extractTextFromDocument, parseOfferText } from '../services/ocrService';
import { analyzeOfferLetterSafe } from '../services/aiVerificationService';
import { rateLimiter } from '../architecture/rateLimiter';
import { validateFileUpload } from '../architecture/sanitizer';
import { PRESET_SAMPLE_OFFERS } from '../data/presetSampleOffers';
import {
  UploadCloud,
  FileText,
  ShieldCheck,
  AlertTriangle,
  Fingerprint,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Info,
  Lock,
  Loader2,
  Trash2,
  RefreshCw,
  FileCheck,
  Search,
  Building2,
  Cpu
} from 'lucide-react';

const VERIFICATION_STAGES = [
  { id: 1, key: 'uploaded', label: '1. Document Uploaded', desc: 'Bytes ingested & validated' },
  { id: 2, key: 'processing', label: '2. Document Processing', desc: 'SHA-256 fingerprint generated' },
  { id: 3, key: 'analysis', label: '3. Information Analysis', desc: 'OCR entity & text extraction' },
  { id: 4, key: 'verification', label: '4. Company Verification', desc: 'MCA CIN & DNS domain check' },
  { id: 5, key: 'result', label: '5. Verification Result', desc: 'Confidence score calculated' }
];

export function UploadOfferPage() {
  const { currentUser } = useAuth();
  const { companies, offers, blacklist, addOffer } = useDatabase();
  const { addToast } = useNotification();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [rawTextOverride, setRawTextOverride] = useState('');
  const [consentShared, setConsentShared] = useState(true);

  // Verification Processing States
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0); // 0 to 4
  const [progressState, setProgressState] = useState({
    stage: 'idle',
    progress: 0,
    message: ''
  });

  // Check if a preset was requested via query param
  useEffect(() => {
    const presetId = searchParams.get('preset');
    if (presetId) {
      const preset = PRESET_SAMPLE_OFFERS.find(p => p.id === presetId);
      if (preset) {
        loadPresetOffer(preset);
      }
    }
  }, [searchParams]);

  const loadPresetOffer = (preset) => {
    setSelectedFile({
      name: preset.fileName,
      size: 412000,
      type: 'application/pdf',
      presetData: preset
    });
    setRawTextOverride(preset.sampleContent);
    addToast(`Loaded sample template: "${preset.name}"`, 'info');
  };

  const validateFileLocally = (file) => {
    const MAX_SIZE_MB = 10;
    const allowedExtensions = ['.pdf', '.png', '.jpg', '.jpeg', '.txt'];
    const fileName = file.name.toLowerCase();
    const hasValidExt = allowedExtensions.some(ext => fileName.endsWith(ext));

    if (!hasValidExt) {
      addToast('Please upload a valid offer letter format: PDF, JPG, PNG, or TXT.', 'warning');
      return false;
    }

    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      addToast(`File exceeds the ${MAX_SIZE_MB}MB size limit. Please upload a smaller file.`, 'error');
      return false;
    }

    return true;
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (validateFileLocally(file)) {
        setSelectedFile(file);
        setRawTextOverride('');
        addToast(`Selected "${file.name}" (${Math.round(file.size / 1024)} KB)`, 'success');
      }
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file) {
      if (validateFileLocally(file)) {
        setSelectedFile(file);
        setRawTextOverride('');
        addToast(`Uploaded "${file.name}" via drag-and-drop`, 'success');
      }
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setRawTextOverride('');
    addToast('File removed. You can now select or drop another document.', 'info');
  };

  const handleStartVerification = async () => {
    if (!selectedFile && !rawTextOverride) {
      addToast('Please choose an offer letter file or select an evaluation preset.', 'warning');
      return;
    }

    // Rate Limiting Check
    const rateCheck = rateLimiter.checkLimit('upload', currentUser?.id);
    if (!rateCheck.allowed) {
      addToast(rateCheck.error, 'error', 6000);
      return;
    }

    // Security File Validation
    if (selectedFile && !selectedFile.presetData) {
      const fileValid = validateFileUpload(selectedFile);
      if (!fileValid.valid) {
        addToast(fileValid.error, 'error');
        return;
      }
    }

    try {
      setIsProcessing(true);

      // Step 1: Document Uploaded
      setCurrentStepIndex(0);
      setProgressState({ stage: 'uploaded', progress: 20, message: 'Step 1/5: Document uploaded & format verified...' });
      await new Promise(r => setTimeout(r, 450));

      // Step 2: Document Processing & Hashing
      setCurrentStepIndex(1);
      setProgressState({ stage: 'processing', progress: 40, message: 'Step 2/5: Calculating SHA-256 cryptographic fingerprint...' });
      await new Promise(r => setTimeout(r, 550));

      let fingerprint = '';
      if (selectedFile?.presetData) {
        fingerprint = selectedFile.presetData.expectedHash;
      } else if (rawTextOverride) {
        fingerprint = await generateTextFingerprint(rawTextOverride);
      } else if (selectedFile) {
        fingerprint = await generateFileFingerprint(selectedFile);
      }

      // Step 3: Information Analysis & OCR Extraction
      setCurrentStepIndex(2);
      setProgressState({ stage: 'analysis', progress: 65, message: 'Step 3/5: Extracting text, salary & entity attributes via OCR...' });
      await new Promise(r => setTimeout(r, 650));

      let extractedText = rawTextOverride;
      if (!extractedText && selectedFile) {
        extractedText = await extractTextFromDocument(selectedFile);
      }

      const parsedAttributes = parseOfferText(extractedText);

      // Step 4: Company Verification & Anti-Fraud Cross-Validation
      setCurrentStepIndex(3);
      setProgressState({ stage: 'verification', progress: 85, message: 'Step 4/5: Cross-verifying MCA CIN, official DNS records & blacklist...' });
      await new Promise(r => setTimeout(r, 700));

      const evaluation = analyzeOfferLetterSafe(
        extractedText,
        fingerprint,
        offers,
        companies,
        blacklist
      );

      // Step 5: Final Result Generation
      setCurrentStepIndex(4);
      setProgressState({ stage: 'result', progress: 100, message: 'Step 5/5: Verification finalized! Calibrating confidence score...' });
      await new Promise(r => setTimeout(r, 400));

      const offerRecord = {
        offerId: parsedAttributes.offerId || `OT-${Math.floor(100000 + Math.random() * 900000)}`,
        candidateName: parsedAttributes.candidateName || currentUser?.name || 'Verified Candidate',
        candidateEmail: currentUser?.email || 'candidate@demo.com',
        companyName: parsedAttributes.companyName || 'Corporate Entity',
        jobTitle: parsedAttributes.jobTitle || 'Technology Professional',
        salary: parsedAttributes.salary || '₹ 28,00,000 LPA',
        joiningDate: parsedAttributes.joiningDate || new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
        documentName: selectedFile?.name || 'offer_document.pdf',
        documentFingerprint: fingerprint,
        status: evaluation.status,
        confidenceScore: evaluation.confidenceScore,
        verificationSummary: evaluation.summary,
        riskIndicators: evaluation.riskIndicators,
        consentShared: consentShared,
        signatoryName: parsedAttributes.signatoryName || 'Talent Acquisition Team',
        officialEmail: parsedAttributes.officialEmail || `hr@${(parsedAttributes.companyName || 'company').toLowerCase().replace(/[^a-z0-9]/g, '')}.com`
      };

      const savedOffer = addOffer(offerRecord, currentUser);
      setIsProcessing(false);

      addToast(`Offer verified: ${savedOffer.status} (${savedOffer.confidenceScore}% Confidence)`, 'success');
      navigate(`/verify-offer?id=${savedOffer.id}`);

    } catch (err) {
      console.error('Verification error:', err);
      addToast('Something went wrong during verification. Please try again with a valid document.', 'error');
      setIsProcessing(false);
    }
  };

  return (
    <DashboardLayout
      title="Upload & Verify Offer Letter"
      subtitle="AI-driven OCR extraction, SHA-256 tamper-evident fingerprinting, and MCA corporate cross-validation."
    >
      <div className="max-w-4xl mx-auto space-y-8 font-sans">
        {/* Fast Evaluation Presets Card */}
        <div className="bg-[#14171E] text-white rounded-3xl p-6 shadow-glass border border-white/10 backdrop-blur-xl relative overflow-hidden">
          <div className="flex items-center gap-2 text-[#CCFF00] mb-1 font-bold">
            <Sparkles className="w-4 h-4 text-[#CCFF00] animate-spin-slow" />
            <h3 className="text-xs uppercase tracking-wider">Fast Evaluation Presets</h3>
          </div>
          <p className="text-xs text-slate-400 max-w-xl mb-4 leading-relaxed">
            Click any scenario below to automatically load a sample offer letter and test real-time verification:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {PRESET_SAMPLE_OFFERS.map(preset => (
              <button
                key={preset.id}
                type="button"
                onClick={() => loadPresetOffer(preset)}
                className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CCFF00] ${
                  selectedFile?.name === preset.fileName
                    ? 'bg-[#CCFF00]/15 border-[#CCFF00] ring-1 ring-[#CCFF00] shadow-[0_0_12px_rgba(204,255,0,0.25)]'
                    : 'bg-white/[0.04] border-white/10 hover:bg-white/[0.08]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                    preset.badgeColor === 'success'
                      ? 'bg-[#CCFF00]/15 text-[#CCFF00] border-[#CCFF00]/30 shadow-[0_0_8px_rgba(204,255,0,0.2)]'
                      : (preset.badgeColor === 'danger'
                        ? 'bg-[#FF3B30]/15 text-[#FF453A] border-[#FF3B30]/30'
                        : 'bg-[#FF9500]/15 text-[#FFAA33] border-[#FF9500]/30')
                  }`}>
                    {preset.badge}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-white line-clamp-1">{preset.name}</h4>
                <p className="text-[11px] text-slate-400 mt-0.5 truncate">{preset.companyName}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Main Upload Box */}
        <div className="glass-card p-6 sm:p-8 space-y-6 rounded-3xl border border-white/10 text-white">
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-3xl p-8 sm:p-12 text-center transition-all ${
              isDragging
                ? 'border-[#CCFF00] bg-[#CCFF00]/10 scale-[1.01] shadow-[0_0_30px_rgba(204,255,0,0.25)]'
                : selectedFile
                ? 'border-[#CCFF00] bg-[#CCFF00]/5 shadow-[0_0_20px_rgba(204,255,0,0.1)]'
                : 'border-white/15 hover:border-[#CCFF00]/60 bg-[#0A0B0E]/80'
            }`}
          >
            <input
              type="file"
              id="offerFileInput"
              accept=".pdf,.png,.jpg,.jpeg,.txt"
              onChange={handleFileChange}
              className="hidden"
            />

            {selectedFile ? (
              <div className="space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-[#CCFF00]/15 border border-[#CCFF00]/30 flex items-center justify-center text-[#CCFF00] mx-auto shadow-[0_0_15px_rgba(204,255,0,0.25)] animate-float">
                  <FileText className="w-8 h-8 stroke-[2.2]" />
                </div>
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#CCFF00]/15 text-[#CCFF00] border border-[#CCFF00]/30 rounded-full text-[11px] font-bold mb-2">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Document Ready For Analysis
                  </div>
                  <h4 className="text-lg font-bold text-white break-all max-w-lg mx-auto">{selectedFile.name}</h4>
                  <p className="text-xs text-slate-400 mt-1">
                    {selectedFile.size ? `${(selectedFile.size / 1024).toFixed(1)} KB` : 'Sample document loaded'} • Accepted file type ({selectedFile.type || 'PDF/Scan'})
                  </p>
                </div>

                {/* File Action Controls: Replace or Remove */}
                <div className="flex items-center justify-center gap-3 pt-2">
                  <label
                    htmlFor="offerFileInput"
                    className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white border border-white/15 rounded-full text-xs font-bold cursor-pointer transition-colors focus-visible:ring-2 focus-visible:ring-[#CCFF00]"
                  >
                    Choose Different File
                  </label>
                  <button
                    type="button"
                    onClick={handleRemoveFile}
                    className="flex items-center gap-1.5 px-4 py-2 text-[#FF453A] hover:bg-[#FF3B30]/15 border border-[#FF3B30]/25 rounded-full text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove File</span>
                  </button>
                </div>
              </div>
            ) : (
              <label htmlFor="offerFileInput" className="cursor-pointer block space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-[#CCFF00]/15 border border-[#CCFF00]/30 flex items-center justify-center text-[#CCFF00] mx-auto shadow-[0_0_15px_rgba(204,255,0,0.2)]">
                  <UploadCloud className="w-8 h-8 stroke-[2.2]" />
                </div>
                <div className="space-y-1">
                  <p className="text-base sm:text-lg font-bold text-white">
                    {isDragging ? 'Release to drop your offer letter file' : 'Click to browse or drag & drop recruitment offer'}
                  </p>
                  <p className="text-xs text-slate-400">
                    Accepts official <span className="text-white font-semibold">PDF, JPG, PNG, or TXT</span> documents (Maximum size: 10 MB)
                  </p>
                </div>
                <div>
                  <span className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#CCFF00] hover:bg-[#D4FF00] text-[#0A0B0E] rounded-full text-xs font-black shadow-[0_0_20px_rgba(204,255,0,0.35)] transition-all hover:scale-105 active:scale-95 cursor-pointer">
                    Browse Files on Device
                  </span>
                </div>
              </label>
            )}
          </div>

          {/* Raw Text Preview Accordion / Override */}
          {rawTextOverride && (
            <div className="bg-[#14171E] border border-white/10 rounded-2xl p-4 backdrop-blur-md">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                Document Content Preview (OCR Input Source)
              </span>
              <pre className="font-mono text-xs text-slate-200 bg-[#0A0B0E] p-3.5 rounded-xl border border-white/10 max-h-40 overflow-y-auto whitespace-pre-wrap leading-relaxed">
                {rawTextOverride}
              </pre>
            </div>
          )}

          {/* Consent Checkbox */}
          <div className="bg-[#CCFF00]/10 border border-[#CCFF00]/25 rounded-2xl p-4.5 space-y-2 backdrop-blur-md">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={consentShared}
                onChange={(e) => setConsentShared(e.target.checked)}
                className="mt-1 w-4 h-4 rounded text-[#CCFF00] focus:ring-[#CCFF00] border-white/20 accent-[#CCFF00] cursor-pointer"
              />
              <div>
                <span className="text-xs font-bold text-[#CCFF00]">
                  Enable Consent-Based Compensation Sharing
                </span>
                <p className="text-[11px] text-slate-300 leading-relaxed mt-0.5">
                  Allows verified HR recruiters to query your confirmed CTC for lateral hiring. You retain full control and may revoke this permission anytime from your privacy console.
                </p>
              </div>
            </label>
          </div>

          {/* 5-Step Processing Timeline */}
          {isProcessing && (
            <div
              aria-live="polite"
              className="bg-[#14171E] text-white rounded-3xl p-6 space-y-5 shadow-glass border border-white/10 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Loader2 className="w-5 h-5 text-[#CCFF00] animate-spin" />
                  <span className="text-sm font-bold text-white">{progressState.message}</span>
                </div>
                <span className="text-xs font-mono font-bold text-[#CCFF00]">{progressState.progress}%</span>
              </div>

              {/* Progress Bar */}
              <div className="h-2.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#CCFF00] via-[#D4FF00] to-[#84CC16] transition-all duration-300 rounded-full shadow-[0_0_12px_#CCFF00]"
                  style={{ width: `${progressState.progress}%` }}
                ></div>
              </div>

              {/* 5-Stage Stepper */}
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 pt-2">
                {VERIFICATION_STAGES.map((stg, i) => {
                  const isDone = i < currentStepIndex;
                  const isCurrent = i === currentStepIndex;

                  return (
                    <div
                      key={stg.id}
                      className={`p-3 rounded-2xl border text-center transition-all ${
                        isCurrent
                          ? 'bg-[#CCFF00]/15 border-[#CCFF00] text-white shadow-[0_0_12px_rgba(204,255,0,0.2)]'
                          : isDone
                          ? 'bg-white/[0.06] border-[#CCFF00]/40 text-slate-300'
                          : 'bg-white/[0.02] border-white/10 text-slate-500'
                      }`}
                    >
                      <div className="flex items-center justify-center mb-1">
                        {isDone ? (
                          <CheckCircle2 className="w-4 h-4 text-[#CCFF00]" />
                        ) : isCurrent ? (
                          <Loader2 className="w-4 h-4 text-[#CCFF00] animate-spin" />
                        ) : (
                          <span className="w-4 h-4 rounded-full border border-slate-600 text-[10px] flex items-center justify-center text-slate-500 font-mono">
                            {stg.id}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] font-bold line-clamp-1">{stg.label}</p>
                      <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">{stg.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Verification CTA Buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={isProcessing || (!selectedFile && !rawTextOverride)}
              onClick={handleStartVerification}
              className="inline-flex items-center gap-2 px-7 py-3 bg-[#CCFF00] hover:bg-[#D4FF00] disabled:opacity-50 text-[#0A0B0E] rounded-full text-xs font-black shadow-[0_0_25px_rgba(204,255,0,0.35)] transition-all hover:scale-105 active:scale-95 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#CCFF00]"
            >
              <ShieldCheck className="w-4 h-4 stroke-[2.5]" />
              <span>{isProcessing ? 'Verifying Offer...' : 'Analyze & Verify Offer'}</span>
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
