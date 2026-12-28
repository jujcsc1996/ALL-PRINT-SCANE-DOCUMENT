import React, { useRef, useState } from 'react';
import {
  Camera,
  Check,
  Languages,
  Plus,
  RotateCcw,
  Save,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  GenderType,
  RelationType,
  UiLanguage,
  VoterRecord,
} from '../types/voter';
import { transliterateEnglishToPunjabi } from '../utils/transliterate';

interface VoterFormPanelProps {
  record: VoterRecord;
  lang: UiLanguage;
  onChange: (updated: VoterRecord) => void;
  onLookupEpic: (epicNo: string) => 'loaded' | 'created';
  onSaveRecord: () => void;
  onNewBlank: () => void;
  onLoadSample: () => void;
}

type FormSection = 'personal' | 'address' | 'media';

export const VoterFormPanel: React.FC<VoterFormPanelProps> = ({
  record,
  lang,
  onChange,
  onLookupEpic,
  onSaveRecord,
  onNewBlank,
  onLoadSample,
}) => {
  const [activeSection, setActiveSection] = useState<FormSection>('personal');
  const [epicInput, setEpicInput] = useState(record.epicNo);
  const [lookupFeedback, setLookupFeedback] = useState<string>('');
  const [saveFeedback, setSaveFeedback] = useState(false);

  const photoInputRef = useRef<HTMLInputElement>(null);
  const sigInputRef = useRef<HTMLInputElement>(null);

  const t = (pa: string, en: string) => (lang === 'pa' ? pa : en);

  const updateField = <K extends keyof VoterRecord>(key: K, value: VoterRecord[K]) => {
    onChange({
      ...record,
      [key]: value,
    });
  };

  const handleLookupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = epicInput.trim().toUpperCase();
    if (!cleaned) return;
    const outcome = onLookupEpic(cleaned);
    setEpicInput(cleaned);
    if (outcome === 'loaded') {
      setLookupFeedback(
        t(
          `${cleaned} ਸੇਵ ਕੀਤੇ ਰਿਕਾਰਡ ਵਿੱਚੋਂ ਲੋਡ ਹੋ ਗਿਆ ਹੈ।`,
          `Loaded saved card for ${cleaned}.`
        )
      );
    } else {
      setLookupFeedback(
        t(
          `${cleaned} ਲਈ ਨਵਾਂ ਕਾਰਡ ਤਿਆਰ ਹੈ — ਹੇਠਾਂ ਨਾਮ ਤੇ ਪਤਾ ਭਰੋ।`,
          `New card initialized for ${cleaned} — enter Name & Address below.`
        )
      );
    }
  };

  const handleSaveClick = () => {
    onSaveRecord();
    setSaveFeedback(true);
    window.setTimeout(() => setSaveFeedback(false), 1800);
  };

  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: 'photoDataUrl' | 'signatureDataUrl'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateField(field, reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const inputClass =
    'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-900/10 transition-colors';
  const labelClass = 'block text-xs font-medium text-slate-600 mb-1';

  return (
    <div className="flex flex-col h-full bg-white border-r border-slate-200">
      {/* Top EPIC Lookup Bar */}
      <div className="p-4 border-b border-slate-200 bg-slate-50/70">
        <form onSubmit={handleLookupSubmit} className="space-y-2">
          <label htmlFor="epic-lookup-input" className="block text-xs font-semibold text-slate-700">
            {t('ਵੋਟਰ ਕਾਰਡ ਨੰਬਰ (EPIC No.) ਟਾਇਪ ਕਰੋ', 'Enter Voter Card No. (EPIC No.)')}
          </label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="epic-lookup-input"
                type="text"
                value={epicInput}
                onChange={(e) => {
                  const val = e.target.value.toUpperCase();
                  setEpicInput(val);
                  updateField('epicNo', val);
                  if (lookupFeedback) setLookupFeedback('');
                }}
                placeholder="RWD0001040"
                className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-2 text-sm font-mono font-semibold text-slate-900 uppercase placeholder:text-slate-400 focus:border-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-900/10"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-blue-900 text-white text-xs font-semibold hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t('ਲੱਭੋ / ਲਾਗੂ ਕਰੋ', 'Load / Apply')}
            </button>
          </div>
          {lookupFeedback && (
            <p className="text-xs text-slate-600 leading-snug">{lookupFeedback}</p>
          )}
        </form>
      </div>

      {/* Section Segmented Tabs */}
      <div className="px-4 pt-3 pb-2 border-b border-slate-200 flex items-center gap-1 bg-white">
        <button
          type="button"
          onClick={() => setActiveSection('personal')}
          className={`flex-1 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeSection === 'personal'
              ? 'bg-slate-900 text-white'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          {t('1. ਨਾਮ ਤੇ ਪਛਾਣ', '1. Name & Identity')}
        </button>
        <button
          type="button"
          onClick={() => setActiveSection('address')}
          className={`flex-1 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeSection === 'address'
              ? 'bg-slate-900 text-white'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          {t('2. ਪਤਾ ਤੇ ਬੂਥ', '2. Address & Booth')}
        </button>
        <button
          type="button"
          onClick={() => setActiveSection('media')}
          className={`flex-1 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeSection === 'media'
              ? 'bg-slate-900 text-white'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          {t('3. ਫੋਟੋ ਤੇ ਤਰੀਕ', '3. Photo & Dates')}
        </button>
      </div>

      {/* Form Scrollable Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {activeSection === 'personal' && (
          <>
            {/* EPIC No */}
            <div>
              <label className={labelClass}>{t('ਵੋਟਰ ਕਾਰਡ ਨੰਬਰ / EPIC No.', 'EPIC Number')}</label>
              <input
                type="text"
                value={record.epicNo}
                onChange={(e) => {
                  const val = e.target.value.toUpperCase();
                  setEpicInput(val);
                  updateField('epicNo', val);
                }}
                placeholder="e.g. RWD0001040"
                className={`${inputClass} font-mono font-semibold uppercase`}
              />
            </div>

            {/* Name English + Punjabi */}
            <div className="space-y-2.5 pt-1 border-t border-slate-100">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-800">
                  {t('ਵੋਟਰ ਦਾ ਨਾਮ (Voter Name)', 'Voter Name')}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateField('namePa', transliterateEnglishToPunjabi(record.nameEn))
                  }
                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-900 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Languages className="w-3.5 h-3.5" />
                  {t('ਅੰਗਰੇਜ਼ੀ → ਪੰਜਾਬੀ', 'EN → ਪੰਜਾਬੀ')}
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className={labelClass}>{t('ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ (Name)', 'Name (English)')}</label>
                  <input
                    type="text"
                    value={record.nameEn}
                    onChange={(e) => updateField('nameEn', e.target.value)}
                    placeholder="Mahinder Singh"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>{t('ਪੰਜਾਬੀ ਵਿੱਚ (ਨਾਮ)', 'Name (Punjabi)')}</label>
                  <input
                    type="text"
                    value={record.namePa}
                    onChange={(e) => updateField('namePa', e.target.value)}
                    placeholder="ਮਹਿੰਦਰ ਸਿੰਘ"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Relation Type & Name */}
            <div className="space-y-2.5 pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-800">
                  {t('ਪਿਤਾ / ਪਤੀ / ਮਾਤਾ ਦਾ ਨਾਮ', 'Relation Name')}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateField(
                      'relationNamePa',
                      transliterateEnglishToPunjabi(record.relationNameEn)
                    )
                  }
                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-900 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Languages className="w-3.5 h-3.5" />
                  {t('ਅੰਗਰੇਜ਼ੀ → ਪੰਜਾਬੀ', 'EN → ਪੰਜਾਬੀ')}
                </button>
              </div>

              <div>
                <label className={labelClass}>{t('ਰਿਸ਼ਤਾ ਚੁਣੋ', 'Relation Type')}</label>
                <div className="grid grid-cols-4 gap-1 p-1 bg-slate-100 rounded-lg">
                  {(['father', 'husband', 'mother', 'other'] as RelationType[]).map((rel) => (
                    <button
                      key={rel}
                      type="button"
                      onClick={() => updateField('relationType', rel)}
                      className={`px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        record.relationType === rel
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {rel === 'father' && t('ਪਿਤਾ', 'Father')}
                      {rel === 'husband' && t('ਪਤੀ', 'Husband')}
                      {rel === 'mother' && t('ਮਾਤਾ', 'Mother')}
                      {rel === 'other' && t('ਹੋਰ', 'Other')}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className={labelClass}>{t('ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ', 'Relation (English)')}</label>
                  <input
                    type="text"
                    value={record.relationNameEn}
                    onChange={(e) => updateField('relationNameEn', e.target.value)}
                    placeholder="Teja Singh"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>{t('ਪੰਜਾਬੀ ਵਿੱਚ', 'Relation (Punjabi)')}</label>
                  <input
                    type="text"
                    value={record.relationNamePa}
                    onChange={(e) => updateField('relationNamePa', e.target.value)}
                    placeholder="ਤੇਜਾ ਸਿੰਘ"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Gender & DOB */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
              <div>
                <label className={labelClass}>{t('ਲਿੰਗ / Gender', 'Gender')}</label>
                <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
                  {(['male', 'female', 'other'] as GenderType[]).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => updateField('gender', g)}
                      className={`px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        record.gender === g
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {g === 'male' && t('ਪੁਰਸ਼', 'Male')}
                      {g === 'female' && t('ਇਸਤਰੀ', 'Female')}
                      {g === 'other' && t('ਹੋਰ', 'Other')}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  {t('ਜਨਮ ਮਿਤੀ / ਉਮਰ (DOB / Age)', 'Date of Birth / Age')}
                </label>
                <input
                  type="text"
                  value={record.dobOrAge}
                  onChange={(e) => updateField('dobOrAge', e.target.value)}
                  placeholder="01-01-1953 or 45"
                  className={`${inputClass} tabular-nums`}
                />
              </div>
            </div>
          </>
        )}

        {activeSection === 'address' && (
          <>
            {/* Address */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-800">
                  {t('ਰਿਹਾਇਸ਼ੀ ਪਤਾ (Address)', 'Residential Address')}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateField('addressPa', transliterateEnglishToPunjabi(record.addressEn))
                  }
                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-900 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Languages className="w-3.5 h-3.5" />
                  {t('ਅੰਗਰੇਜ਼ੀ → ਪੰਜਾਬੀ', 'EN → ਪੰਜਾਬੀ')}
                </button>
              </div>
              <div>
                <label className={labelClass}>{t('ਪਤਾ (ਅੰਗਰੇਜ਼ੀ)', 'Address (English)')}</label>
                <textarea
                  rows={2}
                  value={record.addressEn}
                  onChange={(e) => updateField('addressEn', e.target.value)}
                  placeholder="H.No.-15, BODAL, Vill-BODAL, P.O.-KHUNDARH UTARH, Teh-FEROZEPUR, Distt-FEROZEPUR-152023"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{t('ਪਤਾ (ਪੰਜਾਬੀ)', 'Address (Punjabi)')}</label>
                <textarea
                  rows={2}
                  value={record.addressPa}
                  onChange={(e) => updateField('addressPa', e.target.value)}
                  placeholder="ਮ.ਨੰ.-15, ਬੋਦਲ, ਪਿੰਡ-ਬੋਦਲ, ਡਾਕ.-ਖੁੰਦਰ ਉਤਾੜ, ਤਹਿ-ਫਿਰੋਜ਼ਪੁਰ, ਜਿਲ੍ਹਾ-ਫਿਰੋਜ਼ਪੁਰ-152023"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Constituency & ERO */}
            <div className="space-y-2.5 pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-800">
                  {t('ਵਿਧਾਨ ਸਭਾ ਹਲਕਾ ਤੇ ਲੜੀ ਨੰ.', 'Constituency & Serial No.')}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onChange({
                      ...record,
                      constituencyPa: transliterateEnglishToPunjabi(record.constituencyEn),
                      eroPa: transliterateEnglishToPunjabi(record.eroEn),
                    });
                  }}
                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-900 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Languages className="w-3.5 h-3.5" />
                  {t('ਅੰਗਰੇਜ਼ੀ → ਪੰਜਾਬੀ', 'EN → ਪੰਜਾਬੀ')}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div>
                  <label className={labelClass}>{t('ਲੜੀ ਨੰ. / Serial No.', 'Serial No.')}</label>
                  <input
                    type="text"
                    value={record.serialNo}
                    onChange={(e) => updateField('serialNo', e.target.value)}
                    placeholder="62"
                    className={`${inputClass} tabular-nums`}
                  />
                </div>
                <div>
                  <label className={labelClass}>{t('ਹਲਕਾ (ਅੰਗਰੇਜ਼ੀ)', 'AC No. & Name (EN)')}</label>
                  <input
                    type="text"
                    value={record.constituencyEn}
                    onChange={(e) => updateField('constituencyEn', e.target.value)}
                    placeholder="77-Firozpur Rural"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>{t('ਹਲਕਾ (ਪੰਜਾਬੀ)', 'AC No. & Name (PA)')}</label>
                  <input
                    type="text"
                    value={record.constituencyPa}
                    onChange={(e) => updateField('constituencyPa', e.target.value)}
                    placeholder="77-ਫਿਰੋਜ਼ਪੁਰ ਦਿਹਾਤੀ"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className={labelClass}>
                    {t('ERO ਹਲਕਾ (ਅੰਗਰੇਜ਼ੀ)', 'ERO Constituency (EN)')}
                  </label>
                  <input
                    type="text"
                    value={record.eroEn}
                    onChange={(e) => updateField('eroEn', e.target.value)}
                    placeholder="77 - Firozpur Rural (SC)"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    {t('ERO ਹਲਕਾ (ਪੰਜਾਬੀ)', 'ERO Constituency (PA)')}
                  </label>
                  <input
                    type="text"
                    value={record.eroPa}
                    onChange={(e) => updateField('eroPa', e.target.value)}
                    placeholder="77 - ਫਿਰੋਜ਼ਪੁਰ ਦਿਹਾਤੀ (ਅ.ਜ.)"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Part & Polling Station */}
            <div className="space-y-2.5 pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-800">
                  {t('ਭਾਗ ਨੰ. ਤੇ ਪੋਲਿੰਗ ਸਟੇਸ਼ਨ', 'Part & Polling Station')}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onChange({
                      ...record,
                      partPa: transliterateEnglishToPunjabi(record.partEn),
                      pollingStationPa: transliterateEnglishToPunjabi(record.pollingStationEn),
                    });
                  }}
                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-900 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Languages className="w-3.5 h-3.5" />
                  {t('ਅੰਗਰੇਜ਼ੀ → ਪੰਜਾਬੀ', 'EN → ਪੰਜਾਬੀ')}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className={labelClass}>
                    {t('ਭਾਗ ਨੰ. ਅਤੇ ਨਾਮ (ਅੰਗਰੇਜ਼ੀ)', 'Part No. & Name (EN)')}
                  </label>
                  <input
                    type="text"
                    value={record.partEn}
                    onChange={(e) => updateField('partEn', e.target.value)}
                    placeholder="4-BODAL"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    {t('ਭਾਗ ਨੰ. ਅਤੇ ਨਾਮ (ਪੰਜਾਬੀ)', 'Part No. & Name (PA)')}
                  </label>
                  <input
                    type="text"
                    value={record.partPa}
                    onChange={(e) => updateField('partPa', e.target.value)}
                    placeholder="4-ਬੋਦਲ"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className={labelClass}>
                    {t('ਪੋਲਿੰਗ ਸਟੇਸ਼ਨ (ਅੰਗਰੇਜ਼ੀ)', 'Polling Station (EN)')}
                  </label>
                  <input
                    type="text"
                    value={record.pollingStationEn}
                    onChange={(e) => updateField('pollingStationEn', e.target.value)}
                    placeholder="GOVT ELE SCHOOL BODAL"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    {t('ਪੋਲਿੰਗ ਸਟੇਸ਼ਨ (ਪੰਜਾਬੀ)', 'Polling Station (PA)')}
                  </label>
                  <input
                    type="text"
                    value={record.pollingStationPa}
                    onChange={(e) => updateField('pollingStationPa', e.target.value)}
                    placeholder="ਸਰਕਾਰੀ ਐਲੀ ਸਕੂਲ ਬੋਦਲ"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          </>
        )}

        {activeSection === 'media' && (
          <>
            {/* Voter Photo Upload */}
            <div className="space-y-2">
              <span className="block text-xs font-semibold text-slate-800">
                {t('ਵੋਟਰ ਦੀ ਫੋਟੋ (Passport Photo)', 'Voter Photo')}
              </span>
              <div className="flex items-center gap-4 p-3 rounded-lg border border-slate-200 bg-slate-50/70">
                <div className="w-16 h-20 rounded border border-slate-300 bg-white overflow-hidden shrink-0 flex items-center justify-center">
                  {record.photoDataUrl ? (
                    <img
                      src={record.photoDataUrl}
                      alt="Uploaded voter"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <Camera className="w-6 h-6 text-slate-300" />
                  )}
                </div>
                <div className="flex-1 min-w-0 space-y-2">
                  <input
                    ref={photoInputRef}
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, 'photoDataUrl')}
                    className="hidden"
                  />
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => photoInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-slate-300 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      {t('ਫੋਟੋ ਅਪਲੋਡ ਕਰੋ', 'Upload Photo')}
                    </button>
                    {record.photoDataUrl && (
                      <button
                        type="button"
                        onClick={() => updateField('photoDataUrl', '')}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-200 text-xs font-medium text-red-700 hover:bg-red-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        {t('ਹਟਾਓ', 'Remove')}
                      </button>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500">
                    {t(
                      'ਫੋਟੋ ਸਿੱਧੀ ਕਾਰਡ ਤੇ ਛੋਟੇ ਸੁਰੱਖਿਆ ਵਾਟਰਮਾਰਕ ਦੋਵਾਂ ਵਿੱਚ ਲੱਗ ਜਾਵੇਗੀ।',
                      'Automatically placed on both the main portrait and security ghost portrait.'
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* ERO Signature Upload */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <span className="block text-xs font-semibold text-slate-800">
                {t('ਅਧਿਕਾਰੀ ਦੇ ਦਸਤਖਤ (ERO Signature)', 'ERO Signature (Optional)')}
              </span>
              <div className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 bg-slate-50/70">
                <input
                  ref={sigInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, 'signatureDataUrl')}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => sigInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-slate-300 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  {t('ਦਸਤਖਤ ਬਦਲੋ', 'Upload Signature')}
                </button>
                {record.signatureDataUrl ? (
                  <button
                    type="button"
                    onClick={() => updateField('signatureDataUrl', '')}
                    className="text-xs font-medium text-red-700 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t('ਡਿਫਾਲਟ ਵਰਤੋ', 'Use Default')}
                  </button>
                ) : (
                  <span className="text-xs text-slate-500">
                    {t('ਡਿਫਾਲਟ ਦਸਤਖਤ ਚੱਲ ਰਹੇ ਹਨ', 'Using built-in ERO signature')}
                  </span>
                )}
              </div>
            </div>

            {/* Dates & Portal Metadata */}
            <div className="space-y-3 pt-2 border-t border-slate-100">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div>
                  <label className={labelClass}>{t('ਡਾਊਨਲੋਡ ਮਿਤੀ', 'Download Date')}</label>
                  <input
                    type="text"
                    value={record.downloadDate}
                    onChange={(e) => updateField('downloadDate', e.target.value)}
                    placeholder="28-11-2026"
                    className={`${inputClass} tabular-nums`}
                  />
                </div>
                <div>
                  <label className={labelClass}>{t('ਚੋਣ ਮਿਤੀ / Poll Date', 'Poll Date')}</label>
                  <input
                    type="text"
                    value={record.pollDate}
                    onChange={(e) => updateField('pollDate', e.target.value)}
                    placeholder="N.A"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>{t('ਸਮਾਂ / Timings', 'Timings')}</label>
                  <input
                    type="text"
                    value={record.timings}
                    onChange={(e) => updateField('timings', e.target.value)}
                    placeholder="N.A"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div>
                  <label className={labelClass}>{t('ਹੈਲਪਲਾਈਨ', 'Helpline')}</label>
                  <input
                    type="text"
                    value={record.helpline}
                    onChange={(e) => updateField('helpline', e.target.value)}
                    placeholder="1950"
                    className={`${inputClass} tabular-nums`}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>{t('ਪੋਰਟਲ ਵੈਬਸਾਇਟ', 'Portal URL')}</label>
                  <input
                    type="text"
                    value={record.portalUrl}
                    onChange={(e) => updateField('portalUrl', e.target.value)}
                    placeholder="https://www.ceopunjab.gov.in/"
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Bottom Action Footer */}
      <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              onNewBlank();
              setEpicInput('');
              setLookupFeedback('');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            {t('ਨਵਾਂ ਖਾਲੀ ਕਾਰਡ', 'New Blank')}
          </button>
          <button
            type="button"
            onClick={() => {
              onLoadSample();
              setEpicInput('RWD0001040');
              setLookupFeedback('');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {t('ਨਮੂਨਾ ਭਰੋ', 'Load Sample')}
          </button>
        </div>

        <button
          type="button"
          onClick={handleSaveClick}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {saveFeedback ? (
            <>
              <Check className="w-3.5 h-3.5" />
              {t('ਸੇਵ ਹੋ ਗਿਆ', 'Saved')}
            </>
          ) : (
            <>
              <Save className="w-3.5 h-3.5" />
              {t('ਕਾਰਡ ਸੇਵ ਕਰੋ', 'Save Card')}
            </>
          )}
        </button>
      </div>
    </div>
  );
};
