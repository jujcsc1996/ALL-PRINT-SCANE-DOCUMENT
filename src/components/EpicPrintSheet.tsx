import React from 'react';
import { Globe, Phone } from 'lucide-react';
import {
  GENDER_LABELS,
  PrintLayoutMode,
  RELATION_LABELS,
  VoterRecord,
} from '../types/voter';
import {
  AshokaEmblemSvg,
  EciTricolorLogoSvg,
  EroSignatureSvg,
  GuillocheBackdropSvg,
  PortraitFallbackSvg,
  ScissorsCutSvg,
  SocialIconsRow,
} from './EciGraphics';
import { QrCodeCanvas } from './QrCodeCanvas';

interface EpicPrintSheetProps {
  record: VoterRecord;
  layoutMode: PrintLayoutMode;
}

export const EpicPrintSheet: React.FC<EpicPrintSheetProps> = ({ record, layoutMode }) => {
  const relationLabel = RELATION_LABELS[record.relationType];
  const genderLabel = GENDER_LABELS[record.gender];

  const qrPayload = [
    `EPIC:${record.epicNo || 'NA'}`,
    `NAME:${record.nameEn || record.namePa || 'NA'}`,
    `REL:${record.relationNameEn || record.relationNamePa || 'NA'}`,
    `AC:${record.constituencyEn || record.constituencyPa || 'NA'}`,
    `PART:${record.partEn || record.partPa || 'NA'}`,
    `SL:${record.serialNo || 'NA'}`,
    `DOB:${record.dobOrAge || 'NA'}`,
  ].join('|');

  const cardsPair = (
    <div className="flex items-start justify-between gap-[8mm] w-full">
      {/* FRONT CARD */}
      <div
        className="relative overflow-hidden rounded-[4px] border border-slate-400/80 bg-white shrink-0"
        style={{ width: '88mm', height: '55.5mm' }}
      >
        <GuillocheBackdropSvg className="absolute inset-0 w-full h-full" />

        {/* Card Top Header */}
        <div className="relative z-10 flex items-center justify-between px-[2.5mm] pt-[1.3mm] pb-[1mm] border-b border-amber-800/20 bg-white/55">
          <AshokaEmblemSvg className="w-[6.8mm] h-[8.8mm] shrink-0" />
          <div className="text-center leading-tight px-1">
            <div className="text-[10px] font-bold text-slate-900 leading-[1.15]">
              ਭਾਰਤ ਚੋਣ ਕਮਿਸ਼ਨ
            </div>
            <div className="text-[8.2px] font-bold text-slate-900 tracking-tight leading-[1.15]">
              ELECTION COMMISSION OF INDIA
            </div>
          </div>
          <EciTricolorLogoSvg className="w-[8.2mm] h-[8.2mm] shrink-0" />
        </div>

        {/* Card Body */}
        <div
          className="relative z-10 flex gap-[2mm] px-[2.6mm] pt-[1.4mm]"
          style={{ height: '38.2mm' }}
        >
          {/* Photo Column */}
          <div className="w-[21.5mm] shrink-0 flex flex-col">
            <div className="text-[9px] font-bold text-slate-900 tracking-wide leading-none mb-[0.9mm] font-mono">
              {record.epicNo || 'EPIC NO.'}
            </div>
            <div className="w-[21mm] h-[27mm] border border-slate-400/80 bg-slate-100 overflow-hidden">
              {record.photoDataUrl ? (
                <img
                  src={record.photoDataUrl}
                  alt={record.nameEn || 'Voter Photo'}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <PortraitFallbackSvg className="w-full h-full" />
              )}
            </div>
            <div className="text-[4.6px] text-center text-slate-700 leading-none mt-[0.6mm] truncate">
              ਮੁੱਖ ਚੋਣ ਅਫ਼ਸਰ ਪੰਜਾਬ
            </div>
          </div>

          {/* Voter Info Column */}
          <div className="flex-1 min-w-0 pt-[3.2mm] text-[7.6px] leading-[1.28] text-slate-950 space-y-[0.55mm]">
            <div className="font-semibold truncate">
              <span>ਨਾਮ: </span>
              <span>{record.namePa || '—'}</span>
            </div>
            <div className="font-semibold truncate">
              <span>Name: </span>
              <span>{record.nameEn || '—'}</span>
            </div>
            <div className="font-medium truncate">
              <span>{relationLabel.pa}: </span>
              <span>{record.relationNamePa || '—'}</span>
            </div>
            <div className="font-medium truncate">
              <span>{relationLabel.en}: </span>
              <span>{record.relationNameEn || '—'}</span>
            </div>
            <div className="font-medium truncate">
              <span>ਲਿੰਗ / Gender: </span>
              <span>
                {genderLabel.pa} / {genderLabel.en}
              </span>
            </div>
            <div className="font-medium leading-[1.2]">
              <div>ਜਨਮ ਮਿਤੀ / ਉਮਰ:</div>
              <div>Date of Birth / Age: {record.dobOrAge || '—'}</div>
            </div>
          </div>

          {/* Far Right Security Strip */}
          <div className="w-[9.5mm] shrink-0 flex flex-col items-center justify-between py-[0.5mm]">
            <div
              className="text-[5.2px] font-mono tracking-wider text-slate-700 leading-none select-none"
              style={{ writingMode: 'vertical-rl' }}
            >
              {record.epicNo || 'EPIC'}
            </div>
            <div className="w-[8.8mm] h-[11mm] border border-slate-400/50 bg-slate-200/70 overflow-hidden opacity-45 grayscale">
              {record.photoDataUrl ? (
                <img
                  src={record.photoDataUrl}
                  alt=""
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <PortraitFallbackSvg className="w-full h-full" monochrome />
              )}
            </div>
          </div>
        </div>

        {/* Front Card Bottom Strip */}
        <div
          className="relative z-10 flex items-center justify-center px-2"
          style={{ height: '6mm' }}
        >
          <span className="text-[7.6px] font-semibold text-slate-900 tracking-tight whitespace-nowrap">
            e-Electors Photo Identity Card - ਈ-ਵੋਟਰ ਫੋਟੋ ਸ਼ਨਾਖਤੀ ਕਾਰਡ
          </span>
        </div>
      </div>

      {/* BACK CARD */}
      <div
        className="relative overflow-hidden rounded-[4px] border border-slate-400/80 bg-[#FFFDF9] shrink-0 flex flex-col justify-between"
        style={{ width: '88mm', height: '55.5mm' }}
      >
        <div className="flex-1 grid grid-cols-[27mm_1fr] gap-[2mm] px-[2.8mm] pt-[2mm] pb-[1mm]">
          {/* Left Side: Signature + QR + EPIC */}
          <div className="flex flex-col items-center">
            <div className="h-[8mm] w-full flex items-center justify-start pl-[1mm]">
              {record.signatureDataUrl ? (
                <img
                  src={record.signatureDataUrl}
                  alt="ERO Signature"
                  className="max-h-[7.5mm] max-w-[20mm] object-contain"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <EroSignatureSvg className="w-[18mm] h-[7.5mm]" />
              )}
            </div>
            <div className="mt-[0.5mm] p-[0.5mm] bg-white border border-slate-200">
              <QrCodeCanvas value={qrPayload} size={78} />
            </div>
            <div className="text-[5.5px] text-slate-700 leading-none mt-[1mm]">
              Scan By ECINET App
            </div>
            <div className="text-[8.2px] font-bold text-slate-950 font-mono leading-none mt-[1mm]">
              {record.epicNo || 'EPIC NO.'}
            </div>
          </div>

          {/* Right Side: Bilingual Address + ERO + Download Date */}
          <div className="min-w-0 text-slate-950 flex flex-col justify-start pt-[0.5mm]">
            <div className="text-[6.8px] font-semibold leading-[1.28] break-words">
              ਪਤਾ: {record.addressPa || '—'}
            </div>
            <div className="text-[6.6px] font-semibold leading-[1.25] break-words mt-[1.2mm]">
              Address: {record.addressEn || '—'}
            </div>
            <div className="text-[6.6px] font-semibold leading-[1.26] break-words mt-[1.8mm]">
              ਚੋਣਕਾਰ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਅਫ਼ਸਰ, {record.eroPa || '—'}
            </div>
            <div className="text-[6.5px] font-semibold leading-[1.24] break-words mt-[0.5mm]">
              Electoral Registration Officer, {record.eroEn || '—'}
            </div>
            <div className="text-[6.9px] font-bold leading-none mt-[1.8mm]">
              Download Date :- {record.downloadDate || '—'}
            </div>
          </div>
        </div>

        {/* Back Card Bottom Strip */}
        <div
          className="border-t border-slate-300 bg-[#EFECE3] px-[3mm] flex items-center justify-between text-[6.6px] font-medium text-slate-800"
          style={{ height: '6mm' }}
        >
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <Phone className="w-[2.6mm] h-[2.6mm] text-slate-700" />
            <span className="font-mono">{record.helpline || '1950'}</span>
          </span>
          <span className="inline-flex items-center gap-1 truncate max-w-[60mm]">
            <Globe className="w-[2.6mm] h-[2.6mm] text-slate-700 shrink-0" />
            <span className="truncate">{record.portalUrl || 'https://www.ceopunjab.gov.in/'}</span>
          </span>
        </div>
      </div>
    </div>
  );

  if (layoutMode === 'cards-only') {
    return (
      <div
        className="eepic-document bg-white text-slate-950 mx-auto"
        style={{ width: '210mm', minHeight: '297mm', padding: '18mm 13mm' }}
      >
        <div className="text-center mb-[8mm]">
          <div className="text-[14px] font-bold text-slate-950 leading-snug">
            ਭਾਰਤ ਚੋਣ ਕਮਿਸ਼ਨ
          </div>
          <div className="text-[14px] font-bold text-slate-950 tracking-tight leading-snug">
            ELECTION COMMISSION OF INDIA
          </div>
        </div>
        {cardsPair}
        <div className="relative mt-[9mm] flex items-center">
          <div className="w-full border-t border-dashed border-slate-500" />
          <ScissorsCutSvg className="w-4 h-4 text-slate-600 bg-white pl-0.5 shrink-0 -ml-2" />
        </div>
      </div>
    );
  }

  return (
    <div
      className="eepic-document bg-white text-slate-950 mx-auto flex flex-col justify-between"
      style={{ width: '210mm', minHeight: '297mm', padding: '8mm 11mm 7mm 11mm' }}
    >
      <div>
        {/* Top Page Title */}
        <div className="text-center mb-[4.5mm]">
          <div className="text-[14.5px] font-bold text-slate-950 leading-[1.3]">
            ਭਾਰਤ ਚੋਣ ਕਮਿਸ਼ਨ
          </div>
          <div className="text-[14px] font-bold text-slate-950 tracking-tight leading-[1.25]">
            ELECTION COMMISSION OF INDIA
          </div>
        </div>

        {/* Front & Back Card Row */}
        {cardsPair}

        {/* Dashed Cut Line with Scissors */}
        <div className="relative mt-[6.5mm] mb-[6mm] flex items-center">
          <div className="w-full border-t border-dashed border-slate-600" />
          <ScissorsCutSvg className="w-4 h-4 text-slate-700 bg-white pl-0.5 shrink-0 -ml-2" />
        </div>

        {/* Middle Section: Large QR + Slip Table */}
        <div className="grid grid-cols-[53mm_1fr] gap-[7mm] items-start px-[1mm]">
          {/* Left QR + Poll Metadata */}
          <div className="flex flex-col">
            <div className="p-[1mm] bg-white border border-slate-200 self-start">
              <QrCodeCanvas value={qrPayload} size={160} />
            </div>
            <div className="text-[9.5px] text-slate-800 text-center w-[44mm] mt-[2mm]">
              Scan By ECINET App
            </div>
            <div className="mt-[2.5mm] text-[9.5px] leading-[1.42] text-slate-900 space-y-[0.8mm]">
              <div className="font-medium">
                Download Date -: {record.downloadDate || '—'}
              </div>
              <div>ਚੋਣ ਮਿਤੀ / Poll Date :</div>
              <div className="font-bold">{record.pollDate || 'N.A'}</div>
              <div>ਸਮਾਂ / Timings :</div>
              <div className="font-bold">{record.timings || 'N.A'}</div>
            </div>
          </div>

          {/* Right Details Key-Value Table */}
          <div className="grid grid-cols-[58mm_1fr] gap-y-[2.6mm] gap-x-[4mm] text-[10px] leading-[1.35] text-slate-950 pt-[1mm]">
            <div className="font-medium">ਵੋਟਰ ਫੋਟੋ ਸ਼ਨਾਖਤੀ ਕਾਰਡ / Epic no. :</div>
            <div className="font-bold font-mono">{record.epicNo || '—'}</div>

            <div className="font-medium">ਲੜੀ ਨੰ. / Serial No. :</div>
            <div className="font-bold tabular-nums">{record.serialNo || '—'}</div>

            <div className="font-medium">ਵਿਧਾਨ ਸਭਾ ਚੋਣ ਹਲਕੇ ਦਾ ਨੰ. ਅਤੇ ਨਾਮ :</div>
            <div className="font-bold">{record.constituencyPa || '—'}</div>

            <div className="font-medium">Assembly Constituency No. and Name :</div>
            <div className="font-bold">{record.constituencyEn || '—'}</div>

            <div className="font-medium">ਭਾਗ ਨੰ. ਅਤੇ ਨਾਮ :</div>
            <div className="font-bold">{record.partPa || '—'}</div>

            <div className="font-medium">Part No. and Name :</div>
            <div className="font-bold">{record.partEn || '—'}</div>

            <div className="font-medium">ਪੋਲਿੰਗ ਸਟੇਸ਼ਨ ਦਾ ਪਤਾ :</div>
            <div className="font-bold">{record.pollingStationPa || '—'}</div>

            <div className="font-medium">Polling Station Address :</div>
            <div className="font-bold">{record.pollingStationEn || '—'}</div>
          </div>
        </div>

        {/* Red-bordered Instructions Box */}
        <div className="border border-[#C93B3B] px-[4.5mm] py-[3.5mm] mt-[6mm]">
          <div className="text-center text-[10.5px] font-semibold text-slate-950 mb-[2.5mm]">
            ਕਿਰਪਾ ਕਰਕੇ ਨੋਟ ਕਰੋ / Kindly note that
          </div>

          <ol className="space-y-[0.7mm] text-[8.7px] leading-[1.42] text-slate-900 list-decimal pl-[4.5mm]">
            <li>ਈ-ਵੋਟਰ ਫੋਟੋ ਸ਼ਨਾਖਤੀ ਕਾਰਡ ਚੋਣ ਦੇ ਉਦੇਸ਼ ਲਈ ਪਛਾਣ ਦਾ ਸਬੂਤ ਹੈ।</li>
            <li>
              ਇਸ ਕਾਰਡ ਦਾ ਹੋਣਾ ਹੀ ਇਹ ਕੋਈ ਗਾਰੰਟੀ ਨਹੀਂ ਹੈ ਕਿ ਤੁਸੀਂ ਮੌਜੂਦਾ ਵੋਟਰ ਸੂਚੀ ਦੇ ਵੋਟਰ ਹੋ।
              ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਨਾਮ ਹਰ ਇੱਕ ਚੋਣ ਤੋਂ ਪਹਿਲਾਂ ਮੌਜੂਦਾ ਵੋਟਰ ਸੂਚੀ ਵਿੱਚ ਜਾਂਚ ਲਵੋ। ਕਿਰਪਾ ਕਰਕੇ{' '}
              <span className="font-medium">www.voters.eci.gov.in</span> ਤੇ ਜਾਓ
            </li>
            <li>
              ਇਸ ਕਾਰਡ ਵਿੱਚ ਜਨਮ ਮਿਤੀ ਨੂੰ ਵੋਟਰ ਸੂਚੀ ਵਿੱਚ ਨਾਮ ਦਰਜ ਹੋਣ ਤੋਂ ਇਲਾਵਾ ਕਿਸੇ ਹੋਰ ਮੰਤਵ ਲਈ
              ਉਮਰ/ਜਨਮ ਮਿਤੀ ਦੇ ਸਬੂਤ ਵਜੋਂ ਨਹੀਂ ਮੰਨਿਆ ਜਾਵੇਗਾ।
            </li>
            <li>
              ਈ-ਵੋਟਰ ਫੋਟੋ ਸ਼ਨਾਖਤੀ ਕਾਰਡ ਪੂਰੇ ਭਾਰਤ ਵਿੱਚ ਵੈਧ ਹੈ, ਜਦੋਂ ਤੱਕ ਤੁਸੀਂ ਭਾਰਤ ਵਿੱਚ ਕਿਸੇ ਵੀ
              ਹਲਕੇ ਲਈ ਵੋਟਰ ਸੂਚੀ ਵਿੱਚ ਦਰਜ ਨਹੀਂ ਹੋ ਜਾਂਦੇ।
            </li>
            <li>
              ਈ-ਵੋਟਰ ਫੋਟੋ ਸ਼ਨਾਖਤੀ ਕਾਰਡ ਦੀ ਪ੍ਰਮਾਣਿਕ ਅਤੇ ਸੁਰੱਖਿਅਤ QR ਕੋਡ ਰੀਡਰ ਐਪਲੀਕੇਸ਼ਨ ਦੀ ਵਰਤੋਂ
              ਕਰਕੇ ਪੁਸ਼ਟੀ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ।
            </li>
            <li>ਇਹ ਇਲੈਕਟ੍ਰਾਨਿਕ ਤੌਰ 'ਤੇ ਤਿਆਰ ਕੀਤਾ ਗਿਆ ਦਸਤਾਵੇਜ਼ ਹੈ।</li>
          </ol>

          <ol className="space-y-[0.7mm] text-[8.6px] leading-[1.38] text-slate-900 list-decimal pl-[4.5mm] mt-[3.2mm]">
            <li>eEPIC is a proof of identity for the purpose of an election.</li>
            <li>
              Mere possession of EPIC is no guarantee of name being present in electoral roll. Please
              check your name in the current electoral roll before every election. Kindly visit{' '}
              <span className="font-medium">www.voters.eci.gov.in</span>
            </li>
            <li>
              Date of birth mentioned in this card shall not be treated as proof of age or date of
              birth for any purpose other than registration in electoral roll.
            </li>
            <li>
              eEPIC is valid throughout the country, till you are enrolled in electoral roll for any
              constituency in India.
            </li>
            <li>eEPIC can be verified using authentic and secure QR code reader application.</li>
            <li>This is electronically generated document.</li>
          </ol>
        </div>
      </div>

      {/* Bottom Social Icons */}
      <div className="pt-[3.5mm]">
        <SocialIconsRow />
      </div>
    </div>
  );
};
