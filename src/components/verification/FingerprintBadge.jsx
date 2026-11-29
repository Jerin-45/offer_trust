import React, { useState } from 'react';
import { Fingerprint, Copy, Check } from 'lucide-react';

export function FingerprintBadge({ hash, size: _size = 'md' }) {
  const [copied, setCopied] = useState(false);

  const displayHash = hash || 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';
  const shortHash = `${displayHash.slice(0, 10)}...${displayHash.slice(-8)}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(displayHash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="inline-flex items-center gap-2 bg-white/[0.06] border border-white/15 hover:border-[#CCFF00]/40 rounded-full px-3 py-1 font-mono text-xs text-white backdrop-blur-md shadow-xs transition-colors">
      <Fingerprint className="w-3.5 h-3.5 text-[#CCFF00] flex-shrink-0" />
      <span className="font-semibold text-white tracking-wide" title={displayHash}>
        {shortHash}
      </span>
      <button
        onClick={handleCopy}
        className="p-1 hover:bg-[#CCFF00]/15 rounded-full text-slate-400 hover:text-[#CCFF00] transition-colors ml-0.5"
        title="Copy full SHA-256 fingerprint"
      >
        {copied ? <Check className="w-3 h-3 text-[#CCFF00]" /> : <Copy className="w-3 h-3" />}
      </button>
    </div>
  );
}
