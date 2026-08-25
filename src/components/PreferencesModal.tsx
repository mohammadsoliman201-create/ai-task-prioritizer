import React, { useState } from 'react';
import { X, Sliders, Check, Clock, Zap, Coffee, Target, Download, Smartphone } from 'lucide-react';
import { UserPreferences } from '../types';
import { Language, translations } from '../utils/i18n';

interface PreferencesModalProps {
  isOpen: boolean;
  onClose: () => void;
  preferences: UserPreferences;
  onSavePreferences: (prefs: UserPreferences) => void;
  language: Language;
  onOpenInstall?: () => void;
  isInstalled?: boolean;
}

export const PreferencesModal: React.FC<PreferencesModalProps> = ({
  isOpen,
  onClose,
  preferences,
  onSavePreferences,
  language,
  onOpenInstall,
  isInstalled = false
}) => {
  const t = translations[language];
  const [formData, setFormData] = useState<UserPreferences>({ ...preferences });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSavePreferences(formData);
    onClose();
  };

  const getPeakTimeName = (time: string) => {
    switch (time) {
      case 'morning': return t.morningLabel;
      case 'midday': return t.middayLabel;
      case 'afternoon': return t.afternoonLabel;
      case 'evening': return t.eveningLabel;
      default: return time;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl my-8">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-950 border border-indigo-800/60 rounded-xl text-indigo-400">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white tracking-tight">{t.preferencesModalTitle}</h3>
              <p className="text-xs text-slate-400">{t.preferencesModalSubtitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs sm:text-sm">
          {/* Work Hours */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">{t.workDayStart}</label>
              <input
                type="time"
                value={formData.workStartHour}
                onChange={e => setFormData({ ...formData, workStartHour: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">{t.workDayEnd}</label>
              <input
                type="time"
                value={formData.workEndHour}
                onChange={e => setFormData({ ...formData, workEndHour: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Peak Energy Window */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              {t.peakEnergyWindowLabel}
            </label>
            <p className="text-[11px] text-slate-400 mb-2">
              {t.peakEnergyWindowDesc}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(['morning', 'midday', 'afternoon', 'evening'] as const).map(time => (
                <button
                  key={time}
                  type="button"
                  onClick={() => setFormData({ ...formData, peakEnergyTime: time })}
                  className={`py-2 px-2 rounded-xl text-xs font-medium border cursor-pointer transition-colors ${
                    formData.peakEnergyTime === time
                      ? 'bg-indigo-600 text-white font-bold border-indigo-500 shadow-sm'
                      : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {getPeakTimeName(time)}
                </button>
              ))}
            </div>
          </div>

          {/* Lunch / Recovery */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">{t.lunchStartLabel}</label>
              <input
                type="time"
                value={formData.lunchStartHour}
                onChange={e => setFormData({ ...formData, lunchStartHour: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">{t.lunchDurationLabel}</label>
              <input
                type="number"
                min={15}
                max={120}
                value={formData.lunchDurationMinutes}
                onChange={e => setFormData({ ...formData, lunchDurationMinutes: Number(e.target.value) })}
                className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Focus Goals */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                {t.dailyFocusTargetLabel}
              </label>
              <input
                type="number"
                min={1}
                max={10}
                step={0.5}
                value={formData.dailyFocusGoalHours}
                onChange={e => setFormData({ ...formData, dailyFocusGoalHours: Number(e.target.value) })}
                className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                {t.pomodoroDurationLabel}
              </label>
              <input
                type="number"
                min={15}
                max={90}
                value={formData.pomodoroWorkMinutes}
                onChange={e => setFormData({ ...formData, pomodoroWorkMinutes: Number(e.target.value) })}
                className="w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Progressive Web App (PWA) Offline & Install Section */}
          <div className="bg-slate-800/60 border border-slate-700/70 rounded-xl p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0">
                <Smartphone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-200">
                  {t.pwaInstallModalTitle}
                </p>
                <p className="text-[11px] text-slate-400">
                  {isInstalled ? t.pwaInstalledMsg : t.pwaFeatureOffline}
                </p>
              </div>
            </div>

            {onOpenInstall && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenInstall();
                }}
                className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border transition-colors cursor-pointer shrink-0 ${
                  isInstalled
                    ? 'bg-emerald-950/60 text-emerald-300 border-emerald-700/60'
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white border-transparent shadow-sm'
                }`}
              >
                <Download className="w-3.5 h-3.5" />
                <span>{isInstalled ? t.appInstalledBadge : t.btnInstallApp}</span>
              </button>
            )}
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-slate-400 hover:text-slate-200 font-medium cursor-pointer"
            >
              {t.btnCancel}
            </button>
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-5 py-2.5 rounded-xl shadow-md transition-colors cursor-pointer"
            >
              {t.savePreferencesBtn}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
