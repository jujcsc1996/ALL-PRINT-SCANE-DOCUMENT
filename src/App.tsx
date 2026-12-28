import React, { useEffect, useState } from 'react';
import { Printer, ZoomIn, ZoomOut } from 'lucide-react';
import { EpicPrintSheet } from './components/EpicPrintSheet';
import { PrintGuideView } from './components/PrintGuideView';
import { SavedDirectoryView } from './components/SavedDirectoryView';
import { VoterFormPanel } from './components/VoterFormPanel';
import {
  createBlankVoterRecord,
  PrintLayoutMode,
  SAMPLE_VOTER_RECORD,
  UiLanguage,
  VoterRecord,
} from './types/voter';
import {
  deleteVoterRecord,
  findRecordByEpic,
  loadSavedRecords,
  upsertVoterRecord,
} from './utils/storage';

type ActiveTab = 'editor' | 'directory' | 'guide';

export default function App() {
  const [savedRecords, setSavedRecords] = useState<VoterRecord[]>(() => loadSavedRecords());
  const [activeRecord, setActiveRecord] = useState<VoterRecord>(() => {
    const initial = loadSavedRecords();
    return initial[0] || SAMPLE_VOTER_RECORD;
  });
  const [activeTab, setActiveTab] = useState<ActiveTab>('editor');
  const [layoutMode, setLayoutMode] = useState<PrintLayoutMode>('full');
  const [lang, setLang] = useState<UiLanguage>('pa');
  const [zoom, setZoom] = useState<number>(0.78);

  useEffect(() => {
    const updateDefaultZoom = () => {
      if (window.innerWidth < 768) {
        setZoom(0.42);
      } else if (window.innerWidth < 1280) {
        setZoom(0.62);
      } else {
        setZoom(0.76);
      }
    };
    updateDefaultZoom();
    window.addEventListener('resize', updateDefaultZoom);
    return () => window.removeEventListener('resize', updateDefaultZoom);
  }, []);

  const t = (pa: string, en: string) => (lang === 'pa' ? pa : en);

  const handleLookupEpic = (epicNo: string): 'loaded' | 'created' => {
    const existing = findRecordByEpic(savedRecords, epicNo);
    if (existing) {
      setActiveRecord(existing);
      return 'loaded';
    }
    const fresh = createBlankVoterRecord(epicNo);
    setActiveRecord(fresh);
    return 'created';
  };

  const handleSaveRecord = () => {
    const next = upsertVoterRecord(savedRecords, activeRecord);
    setSavedRecords(next);
    const saved = findRecordByEpic(next, activeRecord.epicNo) || next[0];
    if (saved) {
      setActiveRecord(saved);
    }
  };

  const handleNewBlank = () => {
    setActiveRecord(createBlankVoterRecord(''));
  };

  const handleLoadSample = () => {
    setActiveRecord({ ...SAMPLE_VOTER_RECORD, id: `sample-${Date.now()}` });
  };

  const handleSelectFromDirectory = (record: VoterRecord) => {
    setActiveRecord(record);
    setActiveTab('editor');
  };

  const handleDuplicateFromDirectory = (record: VoterRecord) => {
    const copy: VoterRecord = {
      ...record,
      id: `voter-${Date.now()}`,
      epicNo: record.epicNo ? `${record.epicNo}-COPY` : '',
      updatedAt: new Date().toISOString(),
    };
    const next = upsertVoterRecord(savedRecords, copy);
    setSavedRecords(next);
    setActiveRecord(copy);
    setActiveTab('editor');
  };

  const handleDeleteFromDirectory = (id: string) => {
    const next = deleteVoterRecord(savedRecords, id);
    setSavedRecords(next);
    if (activeRecord.id === id) {
      setActiveRecord(next[0] || createBlankVoterRecord(''));
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar: strict 3-zone contract */}
      <header className="no-print h-14 px-6 bg-white border-b border-slate-200 flex items-center justify-between gap-8 shrink-0">
        {/* Zone 1: Single-line Brand Title */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setActiveTab('editor');
          }}
          className="text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          e-EPIC Print Studio
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
          <button
            type="button"
            onClick={() => setActiveTab('editor')}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'editor'
                ? 'border-blue-900 text-slate-900 font-semibold'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            {t('ਕਾਰਡ ਐਡੀਟਰ', 'Editor')}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('directory')}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'directory'
                ? 'border-blue-900 text-slate-900 font-semibold'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            {t('ਸੇਵ ਰਿਕਾਰਡ', 'Saved Cards')} ({savedRecords.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('guide')}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'guide'
                ? 'border-blue-900 text-slate-900 font-semibold'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            {t('ਪਰਿੰਟ ਗਾਈਡ', 'Print Guide')}
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-900 text-white text-xs font-semibold hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            {t('ਪਰਿੰਟ / Save PDF', 'Print / Save PDF')}
          </button>
        </div>
      </header>

      {/* Main Content Views */}
      {activeTab === 'editor' && (
        <main className="flex-1 grid grid-cols-1 lg:grid-cols-[440px_1fr] xl:grid-cols-[470px_1fr] min-h-0">
          {/* Left Panel: Editor Form (hidden during print) */}
          <aside className="no-print lg:h-[calc(100vh-3.5rem)] lg:sticky lg:top-0 overflow-hidden">
            <VoterFormPanel
              key={activeRecord.id}
              record={activeRecord}
              lang={lang}
              onChange={setActiveRecord}
              onLookupEpic={handleLookupEpic}
              onSaveRecord={handleSaveRecord}
              onNewBlank={handleNewBlank}
              onLoadSample={handleLoadSample}
            />
          </aside>

          {/* Right Panel: Live A4 Preview Canvas + Workspace Toolbar */}
          <section className="flex flex-col min-w-0 bg-slate-100">
            {/* Workspace Toolbar */}
            <div className="no-print px-5 py-2.5 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              {/* Left: Layout Mode Switch */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setLayoutMode('full')}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      layoutMode === 'full'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t('ਪੂਰਾ A4 ਪੇਜ', 'Full A4 Sheet')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLayoutMode('cards-only')}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      layoutMode === 'cards-only'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t('ਸਿਰਫ਼ ਕਾਰਡ (Front/Back)', 'Cards Only')}
                  </button>
                </div>

                <span className="hidden sm:inline text-xs text-slate-500 whitespace-nowrap">
                  210 × 297 mm · A4
                </span>
              </div>

              {/* Right: Language & Zoom Controls */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setLang('pa')}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      lang === 'pa'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    ਪੰਜਾਬੀ
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      lang === 'en'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    EN
                  </button>
                </div>

                <div className="flex items-center gap-1 border border-slate-200 rounded-lg bg-white px-1.5 py-1">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(0.4, Number((z - 0.1).toFixed(2))))}
                    aria-label="Zoom out"
                    className="p-1 text-slate-600 hover:text-slate-900 rounded cursor-pointer"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs font-mono font-medium text-slate-700 w-11 text-center tabular-nums">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(1.15, Number((z + 0.1).toFixed(2))))}
                    aria-label="Zoom in"
                    className="p-1 text-slate-600 hover:text-slate-900 rounded cursor-pointer"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Live A4 Sheet Preview Viewport */}
            <div className="print-only-container flex-1 overflow-auto p-6 sm:p-8 flex justify-center items-start">
              <div
                className="eepic-sheet-wrapper origin-top shadow-[0_6px_30px_rgba(15,23,42,0.12)] border border-slate-200 bg-white transition-transform duration-150"
                style={{
                  transform: `scale(${zoom})`,
                  marginBottom: `${(zoom - 1) * 297}mm`,
                }}
              >
                <EpicPrintSheet record={activeRecord} layoutMode={layoutMode} />
              </div>
            </div>
          </section>
        </main>
      )}

      {activeTab === 'directory' && (
        <>
          <div className="no-print flex-1">
            <SavedDirectoryView
              records={savedRecords}
              activeRecordId={activeRecord.id}
              lang={lang}
              onSelectRecord={handleSelectFromDirectory}
              onDuplicateRecord={handleDuplicateFromDirectory}
              onDeleteRecord={handleDeleteFromDirectory}
              onCreateNew={() => {
                handleNewBlank();
                setActiveTab('editor');
              }}
            />
          </div>
          {/* Keep print sheet mounted offscreen for direct printing from any tab */}
          <div className="hidden print:block print-only-container">
            <EpicPrintSheet record={activeRecord} layoutMode={layoutMode} />
          </div>
        </>
      )}

      {activeTab === 'guide' && (
        <>
          <div className="no-print flex-1">
            <PrintGuideView
              lang={lang}
              onPrint={handlePrint}
              onBackToEditor={() => setActiveTab('editor')}
            />
          </div>
          <div className="hidden print:block print-only-container">
            <EpicPrintSheet record={activeRecord} layoutMode={layoutMode} />
          </div>
        </>
      )}
    </div>
  );
}
