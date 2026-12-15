/**
 * Registration form ⇄ API (POST /customers/register).
 *
 *  buildRegistrationPayload – form values → request body
 *  getRegistrationErrorMessage – API error → text for the user,
 *    using the form labels (e.g. "Business name is required")
 */
import { toOptionValue } from './registrationOptions';
import {
  COMPANY_ADDRESS_SECTIONS,
  COMPANY_BILLING_SECTIONS,
  COMPANY_PROFILE_SECTIONS,
  FINANCE_CONTACT_SECTIONS,
  INDIVIDUAL_ADDRESS_SECTIONS,
  INDIVIDUAL_DETAILS_SECTIONS,
  OPERATION_CONTACT_SECTIONS,
  POD_CONTACT_SECTIONS,
} from './registrationFields';

export const CUSTOMER_TYPES = { COMPANY: 'COMPANY', INDIVIDUAL: 'INDIVIDUAL' };

const SECTIONS = {
  [CUSTOMER_TYPES.COMPANY]: [
    ...COMPANY_PROFILE_SECTIONS,
    ...COMPANY_ADDRESS_SECTIONS,
    ...COMPANY_BILLING_SECTIONS,
    ...OPERATION_CONTACT_SECTIONS,
    ...FINANCE_CONTACT_SECTIONS,
    ...POD_CONTACT_SECTIONS,
  ],
  [CUSTOMER_TYPES.INDIVIDUAL]: [...INDIVIDUAL_DETAILS_SECTIONS, ...INDIVIDUAL_ADDRESS_SECTIONS],
};

/* ── Form key → API field path ─────────────────────────────── */

const ADDRESS_PATHS = {
  addressLine1: 'address.addressLine1',
  addressLine2: 'address.addressLine2',
  country: 'address.country',
  zone: 'address.zone',
  state: 'address.state',
  city: 'address.city',
  postalCode: 'address.postalCode',
};

const CONTACT_FIELD_PATHS = {
  FullName: 'fullName',
  Mail: 'email',
  Mobile: 'mobileNo',
  Phone: 'phoneNo',
  Ext: 'ext',
  Fax: 'faxNo',
};

const capitalize = text => text.charAt(0).toUpperCase() + text.slice(1);

// operationPrimaryFullName → contacts.operation.primary.fullName (all 3 types × 2 priorities)
const CONTACT_PATHS = Object.fromEntries(
  ['operation', 'finance', 'pod'].flatMap(type =>
    ['primary', 'secondary'].flatMap(priority =>
      Object.entries(CONTACT_FIELD_PATHS).map(([suffix, field]) => [
        `${type}${capitalize(priority)}${suffix}`,
        `contacts.${type}.${priority}.${field}`,
      ]),
    ),
  ),
);

const FIELD_PATHS = {
  email: 'email',
  password: 'password',
  // company
  businessName: 'company.businessName',
  branchName: 'company.branchName',
  natureOfBusiness: 'company.natureOfBusiness',
  companyRegistration: 'company.companyRegistration',
  website: 'company.website',
  ...ADDRESS_PATHS,
  primaryPhone: 'phone.primaryPhone',
  secondaryPhone: 'phone.secondaryPhone',
  fax: 'phone.fax',
  currency: 'billing.currency',
  creditTerms: 'billing.creditTermsDays',
  invoiceFrequency: 'billing.invoiceFrequency',
  billingCycle: 'billing.billingCycle',
  sstNumber: 'billing.sstNumber',
  tinNumber: 'billing.tinNumber',
  eInvoiceIdType: 'billing.einvoiceIdType',
  eInvoiceIdValue: 'billing.einvoiceIdValue',
  serviceTaxExempted: 'billing.serviceTaxB2bExempted',
  tonnage: 'billing.tonnage',
  ...CONTACT_PATHS,
  // individual
  fullName: 'personal.fullName',
  icPassport: 'personal.icPassportNo',
  mobile: 'personal.mobileNo',
  alternatePhone: 'personal.alternatePhone',
};

// Required groups are always sent, so a missing field is reported by its own name.
const EMPTY_GROUPS = {
  [CUSTOMER_TYPES.COMPANY]: () => ({
    company: {},
    address: {},
    phone: {},
    billing: {},
    contacts: { operation: { primary: {} }, finance: { primary: {} }, pod: { primary: {} } },
  }),
  [CUSTOMER_TYPES.INDIVIDUAL]: () => ({ personal: {}, address: {} }),
};

const isEmpty = value =>
  value === undefined || value === null || (typeof value === 'string' && value.trim() === '');

const setPath = (target, path, value) => {
  const keys = path.split('.');
  const last = keys.pop();
  let node = target;
  keys.forEach(key => {
    node[key] = node[key] ?? {};
    node = node[key];
  });
  node[last] = value;
};

/** Form values (registrationStore) → POST /customers/register body. */
export const buildRegistrationPayload = (customerType, values) => {
  const payload = { customerType, ...EMPTY_GROUPS[customerType]() };

  SECTIONS[customerType]
    .flatMap(section => section.fields)
    .forEach(field => {
      const path = FIELD_PATHS[field.key];
      if (!path) {
        return; // display-only rows, e.g. the locked "Payment" row
      }
      let value = values[field.key];
      if (field.type === 'toggle') {
        value = !!value;
      } else if (isEmpty(value)) {
        return; // empty optional fields are left out
      } else if (field.optionsKey) {
        value = toOptionValue(field.optionsKey, value);
      } else if (typeof value === 'string') {
        value = value.trim();
      }
      setPath(payload, path, value);
    });

  return payload;
};

/* ── Errors ────────────────────────────────────────────────── */

// "SECONDARY OPERATION CONTACT (OPTIONAL)" → "Secondary operation contact"
const sectionName = title => capitalize(title.replace(/\s*\(OPTIONAL\)$/, '').toLowerCase());

// API path → { key, label } for every form field of both flows.
const FIELDS_BY_PATH = Object.fromEntries(
  Object.values(SECTIONS)
    .flat()
    .flatMap(section =>
      section.fields
        .filter(field => FIELD_PATHS[field.key])
        .map(field => {
          const path = FIELD_PATHS[field.key];
          const label = path.startsWith('contacts.')
            ? `${sectionName(section.title)} – ${field.label}`
            : field.label;
          return [path, { key: field.key, label }];
        }),
    ),
);

const MAX_ERROR_LINES = 6;

/**
 * Text for an Alert from a failed API call.
 * @param {Error}  error  - axios error
 * @param {object} values - form values, to tell "required" apart from "invalid"
 */
export const getRegistrationErrorMessage = (error, values = {}) => {
  if (!error.response) {
    return "Can't reach the server. Check your internet connection and try again.";
  }
  const { message, errors } = error.response.data ?? {};
  if (!errors?.length) {
    return message ?? 'Something went wrong. Please try again.';
  }

  const lines = [
    ...new Set(
      errors.map(({ field = '', message: fieldMessage }) => {
        const info = FIELDS_BY_PATH[field.replace(/^(body|query)\./, '')];
        if (!info) {
          return fieldMessage;
        }
        return isEmpty(values[info.key]) ? `${info.label} is required` : `${info.label}: ${fieldMessage}`;
      }),
    ),
  ];
  const extra = lines.length - MAX_ERROR_LINES;
  return [...lines.slice(0, MAX_ERROR_LINES), ...(extra > 0 ? [`…and ${extra} more`] : [])].join('\n');
};
