import React from 'react';
import { Printer } from 'lucide-react';
import { UiLanguage } from '../types/voter';

interface PrintGuideViewProps {
  lang: UiLanguage;
  onPrint: () => void;
  onBackToEditor: () => void;
}

export const PrintGuideView: React.FC<PrintGuideViewProps> = ({
  lang,
  onPrint,
  onBackToEditor,
}) => {
  const t = (pa: string, en: string) => (lang === 'pa' ? pa : en);

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          {t('A4 ਪਰਿੰਟ ਅਤੇ PDF ਸੇਵ ਕਰਨ ਦਾ ਤਰੀਕਾ', 'A4 Print & PDF Export Guide')}
        </h1>
        <p className="text-sm text-slate-600 mt-1.5 leading-relaxed max-w-2xl">
          {t(
            'ਅਸਲੀ e-EPIC PDF ਵਰਗਾ ਸਾਫ਼ ਤੇ ਸਹੀ ਸਾਈਜ਼ ਦਾ ਪਰਿੰਟ ਕੱਢਣ ਲਈ ਹੇਠਾਂ ਦਿੱਤੀਆਂ ਸੈਟਿੰਗਾਂ ਵਰਤੋ।',
            'Use these print settings to produce an exact CR80 card size and full A4 document matching the reference e-EPIC PDF.'
          )}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
          <div className="text-xs font-semibold text-slate-400 tabular-nums">01</div>
          <h2 className="text-sm font-bold text-slate-900">
            {t('ਪੇਪਰ ਸਾਈਜ਼: A4 (Portrait)', 'Paper Size: A4 Portrait')}
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            {t(
              'ਪਰਿੰਟ ਡਾਇਲਾਗ ਵਿੱਚ Paper size ਨੂੰ A4 ਚੁਣੋ ਅਤੇ Scale ਨੂੰ Default / 100% ਰੱਖੋ ਤਾਂ ਕਿ ਵੋਟਰ ਕਾਰਡ ਦਾ ਅਸਲੀ 88mm × 55.5mm ਸਾਈਜ਼ ਰਹੇ।',
              'Set Paper Size to A4 and Scale to 100% (Default) so both front and back cards print at true 88mm × 55.5mm dimensions.'
            )}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
          <div className="text-xs font-semibold text-slate-400 tabular-nums">02</div>
          <h2 className="text-sm font-bold text-slate-900">
            {t('Margins: None ਤੇ Background Graphics ਚਾਲੂ', 'Margins: None & Background Graphics')}
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            {t(
              'More settings ਵਿੱਚ Margins ਨੂੰ None ਕਰੋ ਅਤੇ Background graphics ਉੱਤੇ ਟਿੱਕ ਲਗਾਓ ਤਾਂ ਕਿ ਕਾਰਡ ਦਾ ਰੰਗ ਤੇ ਪੈਟਰਨ ਸਾਫ਼ ਆਵੇ।',
              'Open More Settings, set Margins to None, and check Background Graphics so the card security tint and footer bands print cleanly.'
            )}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
          <div className="text-xs font-semibold text-slate-400 tabular-nums">03</div>
          <h2 className="text-sm font-bold text-slate-900">
            {t('PDF ਬਣਾਉਣ ਲਈ Save as PDF ਚੁਣੋ', 'Choose Save as PDF')}
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            {t(
              'ਜੇ ਤੁਸੀਂ ਫਾਈਲ ਸੇਵ ਕਰਨੀ ਚਾਹੁੰਦੇ ਹੋ ਤਾਂ Destination ਵਿੱਚ Save as PDF ਚੁਣੋ। ਤੁਸੀਂ ਸਿਰਫ਼ PVC ਕਾਰਡ ਜਾਂ ਪੂਰਾ A4 ਸਲਿੱਪ ਦੋਵੇਂ ਪਰਿੰਟ ਕਰ ਸਕਦੇ ਹੋ।',
              'Select Save as PDF as the Destination to download a vector-sharp PDF, or switch between Full A4 Sheet and Cards Only before printing.'
            )}
          </p>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900">
            {t('ਹੁਣੇ ਪਰਿੰਟ ਜਾਂ PDF ਤਿਆਰ ਕਰੋ', 'Ready to print or export PDF')}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {t(
              'ਐਡੀਟਰ ਵਿੱਚ ਵਾਪਸ ਜਾਓ ਜਾਂ ਸਿੱਧਾ ਮੌਜੂਦਾ ਕਾਰਡ ਦਾ ਪਰਿੰਟ ਖੋਲ੍ਹੋ।',
              'Return to the card editor or open the browser print dialog directly.'
            )}
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBackToEditor}
            className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t('ਐਡੀਟਰ ਵਿੱਚ ਜਾਓ', 'Back to Editor')}
          </button>
          <button
            type="button"
            onClick={onPrint}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-900 text-white text-xs font-semibold hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            {t('ਪਰਿੰਟ / Save PDF', 'Print / Save PDF')}
          </button>
        </div>
      </div>
    </div>
  );
};
