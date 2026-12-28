export type RelationType = 'father' | 'husband' | 'mother' | 'other';
export type GenderType = 'male' | 'female' | 'other';
export type PrintLayoutMode = 'full' | 'cards-only';
export type UiLanguage = 'pa' | 'en';

export interface VoterRecord {
  id: string;
  epicNo: string;
  namePa: string;
  nameEn: string;
  relationType: RelationType;
  relationNamePa: string;
  relationNameEn: string;
  gender: GenderType;
  dobOrAge: string;
  addressPa: string;
  addressEn: string;
  eroPa: string;
  eroEn: string;
  serialNo: string;
  constituencyPa: string;
  constituencyEn: string;
  partPa: string;
  partEn: string;
  pollingStationPa: string;
  pollingStationEn: string;
  downloadDate: string;
  pollDate: string;
  timings: string;
  helpline: string;
  portalUrl: string;
  photoDataUrl: string;
  signatureDataUrl: string;
  updatedAt: string;
}

export const RELATION_LABELS: Record<RelationType, { pa: string; en: string }> = {
  father: { pa: 'ਪਿਤਾ ਦਾ ਨਾਂ', en: "Father's Name" },
  husband: { pa: 'ਪਤੀ ਦਾ ਨਾਂ', en: "Husband's Name" },
  mother: { pa: 'ਮਾਤਾ ਦਾ ਨਾਂ', en: "Mother's Name" },
  other: { pa: 'ਸਰਪ੍ਰਸਤ ਦਾ ਨਾਂ', en: "Guardian's Name" },
};

export const GENDER_LABELS: Record<GenderType, { pa: string; en: string }> = {
  male: { pa: 'ਪੁਰਸ਼', en: 'Male' },
  female: { pa: 'ਇਸਤਰੀ', en: 'Female' },
  other: { pa: 'ਹੋਰ', en: 'Other' },
};

export const SAMPLE_VOTER_RECORD: VoterRecord = {
  id: 'sample-rwd0001040',
  epicNo: 'RWD0001040',
  namePa: 'ਮਹਿੰਦਰ ਸਿੰਘ',
  nameEn: 'Mahinder Singh',
  relationType: 'father',
  relationNamePa: 'ਤੇਜਾ ਸਿੰਘ',
  relationNameEn: 'Teja Singh',
  gender: 'male',
  dobOrAge: '01-01-1953',
  addressPa: 'ਮ.ਨੰ.-15, ਬੋਦਲ,ਪਿੰਡ-ਬੋਦਲ,ਡਾਕ.-ਖੁੰਦਰ ਉਤਾੜ, ਤਹਿ-ਫਿਰੋਜ਼ਪੁਰ, ਜਿਲ੍ਹਾ-ਫਿਰੋਜ਼ਪੁਰ-152023',
  addressEn: 'H.No.-15, BODAL, Vill-BODAL, P.O.-KHUNDARH UTARH,Teh-FEROZEPUR, Distt-FEROZEPUR-152023',
  eroPa: '77 - ਫਿਰੋਜ਼ਪੁਰ ਦਿਹਾਤੀ (ਅ.ਜ.)',
  eroEn: '77 - Firozpur Rural (SC)',
  serialNo: '62',
  constituencyPa: '77-ਫਿਰੋਜ਼ਪੁਰ ਦਿਹਾਤੀ',
  constituencyEn: '77-Firozpur Rural',
  partPa: '4-ਬੋਦਲ',
  partEn: '4-BODAL',
  pollingStationPa: 'ਸਰਕਾਰੀ ਐਲੀ ਸਕੂਲ ਬੋਦਲ',
  pollingStationEn: 'GOVT ELE SCHOOL BODAL',
  downloadDate: '28-11-2026',
  pollDate: 'N.A',
  timings: 'N.A',
  helpline: '1950',
  portalUrl: 'https://www.ceopunjab.gov.in/',
  photoDataUrl: '',
  signatureDataUrl: '',
  updatedAt: '2026-11-28T02:00:00.000Z',
};

export function createBlankVoterRecord(epicNo = ''): VoterRecord {
  const today = new Date();
  const dd = String(today.getDate()).padStart(2, '0');
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const yyyy = today.getFullYear();

  return {
    id: `voter-${Date.now()}`,
    epicNo: epicNo.trim().toUpperCase(),
    namePa: '',
    nameEn: '',
    relationType: 'father',
    relationNamePa: '',
    relationNameEn: '',
    gender: 'male',
    dobOrAge: '',
    addressPa: '',
    addressEn: '',
    eroPa: '',
    eroEn: '',
    serialNo: '',
    constituencyPa: '',
    constituencyEn: '',
    partPa: '',
    partEn: '',
    pollingStationPa: '',
    pollingStationEn: '',
    downloadDate: `${dd}-${mm}-${yyyy}`,
    pollDate: 'N.A',
    timings: 'N.A',
    helpline: '1950',
    portalUrl: 'https://www.ceopunjab.gov.in/',
    photoDataUrl: '',
    signatureDataUrl: '',
    updatedAt: new Date().toISOString(),
  };
}
