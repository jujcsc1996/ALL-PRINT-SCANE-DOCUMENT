import React, { useMemo, useState } from 'react';
import { Copy, FileText, Plus, Search, Trash2 } from 'lucide-react';
import { UiLanguage, VoterRecord } from '../types/voter';

interface SavedDirectoryViewProps {
  records: VoterRecord[];
  activeRecordId: string;
  lang: UiLanguage;
  onSelectRecord: (record: VoterRecord) => void;
  onDuplicateRecord: (record: VoterRecord) => void;
  onDeleteRecord: (id: string) => void;
  onCreateNew: () => void;
}

export const SavedDirectoryView: React.FC<SavedDirectoryViewProps> = ({
  records,
  activeRecordId,
  lang,
  onSelectRecord,
  onDuplicateRecord,
  onDeleteRecord,
  onCreateNew,
}) => {
  const [query, setQuery] = useState('');
  const t = (pa: string, en: string) => (lang === 'pa' ? pa : en);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return records;
    return records.filter(
      (r) =>
        r.epicNo.toLowerCase().includes(q) ||
        r.nameEn.toLowerCase().includes(q) ||
        r.namePa.toLowerCase().includes(q) ||
        r.addressEn.toLowerCase().includes(q) ||
        r.addressPa.toLowerCase().includes(q)
    );
  }, [records, query]);

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold text-slate-900">
            {t('ਸੇਵ ਕੀਤੇ ਵੋਟਰ ਕਾਰਡ ਰਿਕਾਰਡ', 'Saved Voter Card Directory')}
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {t(
              'ਕਿਸੇ ਵੀ ਵੋਟਰ ਕਾਰਡ ਨੰਬਰ ਜਾਂ ਨਾਮ ਨਾਲ ਲੱਭ ਕੇ ਤੁਰੰਤ ਪਰਿੰਟ ਤਿਆਰ ਕਰੋ।',
              'Search any saved EPIC number or name to open and print immediately.'
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={onCreateNew}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-900 text-white text-xs font-semibold hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          {t('ਨਵਾਂ ਕਾਰਡ ਬਣਾਓ', 'Create New Card')}
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative mb-5">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t(
            'EPIC ਨੰਬਰ, ਨਾਮ ਜਾਂ ਪਤੇ ਨਾਲ ਖੋਜੋ...',
            'Search by EPIC number, name, or address...'
          )}
          className="w-full rounded-lg border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-900/10"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
          <p className="text-sm font-medium text-slate-700">
            {t('ਕੋਈ ਵੋਟਰ ਰਿਕਾਰਡ ਨਹੀਂ ਮਿਲਿਆ।', 'No matching voter records found.')}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {t(
              'ਨਵਾਂ ਕਾਰਡ ਬਣਾਓ ਜਾਂ ਖੋਜ ਸ਼ਬਦ ਬਦਲੋ।',
              'Try another search term or create a new voter card.'
            )}
          </p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4 whitespace-nowrap">{t('EPIC ਨੰ.', 'EPIC No.')}</th>
                  <th className="py-3 px-4">{t('ਨਾਮ', 'Voter Name')}</th>
                  <th className="py-3 px-4">{t('ਹਲਕਾ / ਭਾਗ', 'Constituency & Part')}</th>
                  <th className="py-3 px-4 whitespace-nowrap">{t('ਮਿਤੀ', 'Download Date')}</th>
                  <th className="py-3 px-4 text-right whitespace-nowrap">{t('ਕਾਰਵਾਈ', 'Actions')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filtered.map((item) => {
                  const isActive = item.id === activeRecordId;
                  return (
                    <tr
                      key={item.id}
                      className={`hover:bg-slate-50/80 transition-colors ${
                        isActive ? 'bg-blue-50/40' : ''
                      }`}
                    >
                      <td className="py-3 px-4 font-mono font-semibold text-slate-900 whitespace-nowrap">
                        {item.epicNo || '—'}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-semibold text-slate-900">
                          {item.namePa || item.nameEn || '—'}
                        </div>
                        <div className="text-xs text-slate-500">
                          {item.nameEn} {item.relationNameEn ? `· ${item.relationNameEn}` : ''}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-600">
                        <div>{item.constituencyEn || item.constituencyPa || '—'}</div>
                        <div className="text-slate-400">{item.partEn || item.partPa || ''}</div>
                      </td>
                      <td className="py-3 px-4 text-xs text-slate-600 tabular-nums whitespace-nowrap">
                        {item.downloadDate || '—'}
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onSelectRecord(item)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            {t('ਖੋਲ੍ਹੋ ਤੇ ਪਰਿੰਟ', 'Open & Print')}
                          </button>
                          <button
                            type="button"
                            onClick={() => onDuplicateRecord(item)}
                            title={t('ਕਾਪੀ ਬਣਾਓ', 'Duplicate')}
                            className="p-1.5 rounded-md border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteRecord(item.id)}
                            title={t('ਮਿਟਾਓ', 'Delete')}
                            className="p-1.5 rounded-md border border-slate-200 text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
