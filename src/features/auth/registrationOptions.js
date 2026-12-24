import { customerService } from '../../services';

const DEFAULT_OPTIONS = {
  currencies: [{ value: 'MYR', label: 'MYR - Malaysian Ringgit' }],
  creditTermsDays: [0, 7, 14, 30, 45, 60, 90],
  invoiceFrequencies: [
    { value: 'SUMMARY', label: 'Summary' },
    { value: 'INDIVIDUAL', label: 'Individual (per trip)' },
  ],
  billingCycles: [
    { value: 'SINGLE', label: 'Single (pay per trip)' },
    { value: 'WEEKLY', label: 'Weekly' },
    { value: 'MONTHLY', label: 'Monthly' },
  ],
  einvoiceIdTypes: [
    { value: 'BRN', label: 'Business registration no (BRN)' },
    { value: 'NRIC', label: 'NRIC' },
    { value: 'PASSPORT', label: 'Passport' },
    { value: 'ARMY', label: 'Army ID' },
  ],
  countries: ['MALAYSIA'],
  zones: ['NORTH', 'CENTRAL', 'SOUTH', 'EAST COAST', 'EAST MALAYSIA'],
  states: [
    { name: 'PERLIS', zone: 'NORTH' },
    { name: 'KEDAH', zone: 'NORTH' },
    { name: 'PULAU PINANG', zone: 'NORTH' },
    { name: 'PERAK', zone: 'NORTH' },
    { name: 'SELANGOR', zone: 'CENTRAL' },
    { name: 'KUALA LUMPUR', zone: 'CENTRAL' },
    { name: 'PUTRAJAYA', zone: 'CENTRAL' },
    { name: 'NEGERI SEMBILAN', zone: 'CENTRAL' },
    { name: 'MELAKA', zone: 'SOUTH' },
    { name: 'JOHOR', zone: 'SOUTH' },
    { name: 'PAHANG', zone: 'EAST COAST' },
    { name: 'TERENGGANU', zone: 'EAST COAST' },
    { name: 'KELANTAN', zone: 'EAST COAST' },
    { name: 'SABAH', zone: 'EAST MALAYSIA' },
    { name: 'SARAWAK', zone: 'EAST MALAYSIA' },
    { name: 'LABUAN', zone: 'EAST MALAYSIA' },
  ],
};

let options = DEFAULT_OPTIONS;

export const loadRegistrationOptions = async () => {
  try {
    const response = await customerService.getRegistrationOptions();
    const loaded = response.data?.data ?? {};
    options = Object.fromEntries(
      Object.entries(DEFAULT_OPTIONS).map(([key, fallback]) => [
        key,
        Array.isArray(loaded[key]) && loaded[key].length
          ? loaded[key]
          : fallback,
      ]),
    );
  } catch {}
};

const labelOf = (listKey, option) => {
  if (listKey === 'creditTermsDays') {
    return Number(option) === 0 ? 'Cash on delivery' : `${option} days`;
  }
  return typeof option === 'object' ? option.label ?? option.name : option;
};

const valueOf = option =>
  typeof option === 'object' ? option.value ?? option.name : option;

export const getOptionLabels = listKey =>
  (options[listKey] ?? []).map(option => labelOf(listKey, option));

export const toOptionValue = (listKey, label) => {
  if (label === undefined || label === null || label === '') {
    return undefined;
  }
  const match = (options[listKey] ?? []).find(
    option => labelOf(listKey, option) === label,
  );
  return match === undefined ? label : valueOf(match);
};

export const toOptionLabel = (listKey, value) => {
  const match = (options[listKey] ?? []).find(
    option => String(valueOf(option)) === String(value),
  );
  return match === undefined ? value : labelOf(listKey, match);
};

export const CITIES_BY_STATE = {
  JOHOR: ['JOHOR BAHRU', 'BATU PAHAT', 'MUAR', 'KLUANG', 'PASIR GUDANG'],
  KEDAH: ['ALOR SETAR', 'SUNGAI PETANI', 'KULIM', 'LANGKAWI'],
  KELANTAN: ['KOTA BHARU', 'PASIR MAS', 'TANAH MERAH'],
  MELAKA: ['MELAKA', 'ALOR GAJAH', 'JASIN'],
  'NEGERI SEMBILAN': ['SEREMBAN', 'NILAI', 'PORT DICKSON'],
  PAHANG: ['KUANTAN', 'TEMERLOH', 'BENTONG'],
  PERAK: ['IPOH', 'TAIPING', 'TELUK INTAN', 'MANJUNG', 'KAMPAR'],
  PERLIS: ['KANGAR', 'ARAU'],
  'PULAU PINANG': [
    'GEORGE TOWN',
    'BUTTERWORTH',
    'BUKIT MERTAJAM',
    'BAYAN LEPAS',
  ],
  SABAH: ['KOTA KINABALU', 'SANDAKAN', 'TAWAU'],
  SARAWAK: ['KUCHING', 'MIRI', 'SIBU', 'BINTULU'],
  SELANGOR: ['SHAH ALAM', 'PETALING JAYA', 'KLANG', 'SUBANG JAYA', 'RAWANG'],
  TERENGGANU: ['KUALA TERENGGANU', 'KEMAMAN', 'DUNGUN'],
  'KUALA LUMPUR': ['KUALA LUMPUR'],
  LABUAN: ['LABUAN'],
  PUTRAJAYA: ['PUTRAJAYA'],
};

export const ALL_CITIES = Object.values(CITIES_BY_STATE).flat();
