import React from 'react';
import { 
  Download, 
  X, 
  CheckCircle2, 
  Smartphone, 
  Laptop, 
  Zap, 
  WifiOff, 
  Layers,
  Sparkles,
  Share
} from 'lucide-react';
import { Language, translations } from '../utils/i18n';

interface PWAInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInstall: () => void;
  isInstalled: boolean;
  hasDeferredPrompt: boolean;
  language: Language;
}

export const PWAInstallModal: React.FC<PWAInstallModalProps> = ({
  isOpen,
  onClose,
  onInstall,
  isInstalled,
  hasDeferredPrompt,
  language
}) => {
  if (!isOpen) return null;

  const t = translations[language];
  const isAr = language === 'ar';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl relative text-slate-100"
        dir={isAr ? 'rtl' : 'ltr'}
      >
        {/* Header decoration */}
        <div className="bg-gradient-to-r from-indigo-900/60 via-violet-900/60 to-purple-900/60 p-6 pb-5 border-b border-slate-800 relative">
          <button
            onClick={onClose}
            className="absolute top-4 end-4 p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 rounded-lg transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 shrink-0 border border-indigo-400/30">
              <Zap className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-white tracking-tight">
                  {t.pwaInstallModalTitle}
                </h3>
              </div>
              <p className="text-xs text-indigo-200/80 mt-0.5">
                {isInstalled ? t.appInstalledBadge : t.geminiModelBadge}
              </p>
            </div>
          </div>
        </div>

        {/* Content body */}
        <div className="p-6 space-y-4">
          {isInstalled ? (
            <div className="bg-emerald-950/40 border border-emerald-800/60 rounded-xl p-4 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-emerald-200">{t.appInstalledBadge}</p>
                <p className="text-xs text-emerald-300/80 mt-1">{t.pwaInstalledMsg}</p>
              </div>
            </div>
          ) : (
            <>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {t.pwaInstallModalSubtitle}
              </p>

              {/* Key Features list */}
              <div className="space-y-2.5 bg-slate-800/50 rounded-xl p-3.5 border border-slate-700/50">
                <div className="flex items-center gap-2.5 text-xs text-slate-200">
                  <WifiOff className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span>{t.pwaFeatureOffline}</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-200">
                  <Layers className="w-4 h-4 text-violet-400 shrink-0" />
                  <span>{t.pwaFeatureDistractionFree}</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-200">
                  <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{t.pwaFeatureFast}</span>
                </div>
              </div>

              {/* Instructions if no direct prompt */}
              {!hasDeferredPrompt && (
                <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-3.5 space-y-2 text-xs text-slate-300">
                  <div className="font-semibold text-slate-200 flex items-center gap-1.5">
                    <Smartphone className="w-3.5 h-3.5 text-indigo-400" />
                    <span>{isAr ? 'طرق التثبيت السريع:' : 'Quick Installation Guide:'}</span>
                  </div>
                  <ul className="list-disc list-inside space-y-1.5 text-slate-400 text-[11px] leading-normal">
                    <li>
                      <strong className="text-slate-300">Chrome / Edge / Desktop:</strong>{' '}
                      {isAr ? 'انقر على أيقونة التثبيت ⊕ في شريط العنوان أعلى المتصفح.' : 'Click the ⊕ install icon in your browser address bar.'}
                    </li>
                    <li>
                      <strong className="text-slate-300">iOS Safari:</strong>{' '}
                      {isAr ? 'اضغط على زر المشاركة ثم "إضافة إلى الشاشة الرئيسية".' : 'Tap the Share icon, then select "Add to Home Screen".'}
                    </li>
                    <li>
                      <strong className="text-slate-300">Android Chrome:</strong>{' '}
                      {isAr ? 'اضغط على القائمة ⋮ ثم "تثبيت التطبيق".' : 'Tap menu ⋮, then select "Install App".'}
                    </li>
                  </ul>
                </div>
              )}
            </>
          )}

          {/* Action buttons */}
          <div className="pt-3 flex items-center justify-end gap-2.5 border-t border-slate-800">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
            >
              {t.pwaBtnClose}
            </button>

            {!isInstalled && hasDeferredPrompt && (
              <button
                onClick={onInstall}
                className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2 rounded-xl shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{t.pwaBtnInstall}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
