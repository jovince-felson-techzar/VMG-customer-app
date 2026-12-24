import { ALL_CITIES, CITIES_BY_STATE } from './registrationOptions';

const CITY_OPTIONS = {
  dependsOn: { key: 'state', map: CITIES_BY_STATE },
  options: ALL_CITIES,
};

const EMAIL_INPUT = {
  keyboardType: 'email-address',
  autoCapitalize: 'none',
  autoCorrect: false,
  autoComplete: 'email',
  textContentType: 'emailAddress',
};
const NEW_EMAIL_INPUT = { ...EMAIL_INPUT, textContentType: 'username' };
const PASSWORD_INPUT = {
  secureTextEntry: true,
  autoCapitalize: 'none',
  autoCorrect: false,
  autoComplete: 'new-password',
  textContentType: 'newPassword',
};
const PHONE_INPUT = {
  keyboardType: 'phone-pad',
  autoComplete: 'tel',
  textContentType: 'telephoneNumber',
};
const NUMBER_INPUT = { keyboardType: 'number-pad' };
const NAME_INPUT = {
  autoCapitalize: 'words',
  autoComplete: 'name',
  textContentType: 'name',
};
const CAPS_INPUT = { autoCapitalize: 'characters' };
const POSTAL_INPUT = {
  keyboardType: 'number-pad',
  autoComplete: 'postal-code',
  textContentType: 'postalCode',
};

const PASSWORD_PLACEHOLDER = 'Create a password';

export const COMPANY_PROFILE_SECTIONS = [
  {
    title: 'SIGN-IN DETAILS',
    fields: [
      {
        key: 'email',
        label: 'Email address',
        placeholder: 'Enter your email address',
        inputProps: NEW_EMAIL_INPUT,
      },
      {
        key: 'password',
        label: 'Password',
        placeholder: PASSWORD_PLACEHOLDER,
        inputProps: PASSWORD_INPUT,
      },
    ],
  },
  {
    title: 'COMPANY',
    fields: [
      {
        key: 'businessName',
        label: 'Business name',
        placeholder: 'Enter business name',
        inputProps: CAPS_INPUT,
      },
      {
        key: 'branchName',
        label: 'Branch name',
        placeholder: 'Enter branch name',
        inputProps: CAPS_INPUT,
      },
      {
        key: 'natureOfBusiness',
        label: 'Nature of business',
        placeholder: 'Enter nature of business',
        inputProps: CAPS_INPUT,
      },
      {
        key: 'companyRegistration',
        label: 'Company registration',
        placeholder: 'Enter registration number',
        inputProps: CAPS_INPUT,
      },
      {
        key: 'website',
        label: 'Website / URL',
        placeholder: 'Enter website URL',
        inputProps: {
          keyboardType: 'url',
          autoCapitalize: 'none',
          autoCorrect: false,
          textContentType: 'URL',
        },
      },
    ],
  },
];

export const COMPANY_ADDRESS_SECTIONS = [
  {
    title: 'ADDRESS',
    fields: [
      {
        key: 'addressLine1',
        label: 'Address line 1',
        placeholder: 'Enter street address',
        inputProps: CAPS_INPUT,
      },
      {
        key: 'addressLine2',
        label: 'Address line 2',
        placeholder: 'Enter area or building name',
        inputProps: CAPS_INPUT,
      },
      {
        key: 'country',
        label: 'Country',
        placeholder: 'Select country',
        type: 'select',
        optionsKey: 'countries',
      },
      {
        key: 'zone',
        label: 'Zone',
        placeholder: 'Select zone',
        type: 'select',
        optionsKey: 'zones',
      },
      {
        key: 'state',
        label: 'State',
        placeholder: 'Select state',
        type: 'select',
        optionsKey: 'states',
        resets: ['city'],
      },
      {
        key: 'city',
        label: 'City',
        placeholder: 'Select city',
        type: 'select',
        ...CITY_OPTIONS,
      },
      {
        key: 'postalCode',
        label: 'Postal code',
        placeholder: 'Enter postal code',
        inputProps: POSTAL_INPUT,
      },
    ],
  },
  {
    title: 'PHONE',
    fields: [
      {
        key: 'primaryPhone',
        label: 'Primary phone no',
        placeholder: 'Enter primary phone number',
        inputProps: PHONE_INPUT,
      },
      {
        key: 'secondaryPhone',
        label: 'Secondary phone no',
        placeholder: 'Enter phone number (optional)',
        inputProps: PHONE_INPUT,
      },
      {
        key: 'fax',
        label: 'Fax',
        placeholder: 'Enter fax number (optional)',
        inputProps: PHONE_INPUT,
      },
    ],
  },
];

export const COMPANY_BILLING_SECTIONS = [
  {
    title: 'INVOICE',
    fields: [
      {
        key: 'currency',
        label: 'Currency',
        placeholder: 'Select currency',
        type: 'select',
        optionsKey: 'currencies',
      },
      {
        key: 'creditTerms',
        label: 'Credit terms',
        placeholder: 'Select credit terms',
        type: 'select',
        optionsKey: 'creditTermsDays',
      },
      {
        key: 'invoiceFrequency',
        label: 'Invoice frequency',
        placeholder: 'Select invoice frequency',
        type: 'select',
        optionsKey: 'invoiceFrequencies',
      },
      {
        key: 'billingCycle',
        label: 'Billing cycle',
        placeholder: 'Select billing cycle',
        type: 'select',
        optionsKey: 'billingCycles',
      },
    ],
  },
  {
    title: 'TAX & E-INVOICE',
    fields: [
      {
        key: 'sstNumber',
        label: 'SST number',
        placeholder: 'Enter SST number',
        inputProps: CAPS_INPUT,
      },
      {
        key: 'tinNumber',
        label: 'TIN number',
        placeholder: 'Enter TIN number',
        inputProps: CAPS_INPUT,
      },
      {
        key: 'eInvoiceIdType',
        label: 'e-Invoice ID type',
        placeholder: 'Select e-Invoice ID type',
        type: 'select',
        optionsKey: 'einvoiceIdTypes',
      },
      {
        key: 'eInvoiceIdValue',
        label: 'e-Invoice ID value',
        placeholder: 'Enter e-Invoice ID value',
        inputProps: CAPS_INPUT,
      },
      {
        key: 'serviceTaxExempted',
        label: 'Service tax B2B exempted',
        type: 'toggle',
      },
    ],
  },
  {
    title: 'VOLUME',
    fields: [
      {
        key: 'tonnage',
        label: 'Tonnage',
        placeholder: 'Enter tonnage',
        inputProps: { keyboardType: 'decimal-pad' },
      },
    ],
  },
];

const contactFields = prefix => [
  {
    key: `${prefix}FullName`,
    label: 'Full name',
    placeholder: 'Enter full name',
    inputProps: NAME_INPUT,
  },
  {
    key: `${prefix}Mail`,
    label: 'Mail',
    placeholder: 'Enter email address',
    inputProps: EMAIL_INPUT,
  },
  {
    key: `${prefix}Mobile`,
    label: 'Mobile no',
    placeholder: 'Enter mobile number',
    inputProps: PHONE_INPUT,
  },
  {
    key: `${prefix}Phone`,
    label: 'Phone no',
    placeholder: 'Enter phone number',
    inputProps: PHONE_INPUT,
  },
  {
    key: `${prefix}Ext`,
    label: 'Ext',
    placeholder: 'Enter extension (optional)',
    inputProps: NUMBER_INPUT,
  },
  {
    key: `${prefix}Fax`,
    label: 'Fax no',
    placeholder: 'Enter fax number (optional)',
    inputProps: PHONE_INPUT,
  },
];

export const OPERATION_CONTACT_SECTIONS = [
  {
    title: 'PRIMARY OPERATION CONTACT',
    fields: contactFields('operationPrimary'),
  },
  {
    title: 'SECONDARY OPERATION CONTACT (OPTIONAL)',
    fields: contactFields('operationSecondary'),
  },
];

export const FINANCE_CONTACT_SECTIONS = [
  {
    title: 'PRIMARY FINANCE CONTACT',
    fields: contactFields('financePrimary'),
  },
  {
    title: 'SECONDARY FINANCE CONTACT (OPTIONAL)',
    fields: contactFields('financeSecondary'),
  },
];

export const POD_CONTACT_SECTIONS = [
  {
    title: 'PRIMARY POD CONTACT',
    fields: contactFields('podPrimary'),
  },
  {
    title: 'SECONDARY POD CONTACT (OPTIONAL)',
    fields: contactFields('podSecondary'),
  },
];

export const INDIVIDUAL_DETAILS_SECTIONS = [
  {
    title: 'SIGN-IN DETAILS',
    fields: [
      {
        key: 'email',
        label: 'Email address',
        placeholder: 'Enter your email address',
        inputProps: NEW_EMAIL_INPUT,
      },
      {
        key: 'password',
        label: 'Password',
        placeholder: PASSWORD_PLACEHOLDER,
        inputProps: PASSWORD_INPUT,
      },
    ],
  },
  {
    title: 'ABOUT YOU',
    note: 'Your IC or passport number is used for e-invoicing only.',
    fields: [
      {
        key: 'fullName',
        label: 'Full name (as per IC)',
        placeholder: 'Enter your full name',
        inputProps: NAME_INPUT,
      },
      {
        key: 'icPassport',
        label: 'IC / passport no',
        placeholder: 'Enter IC or passport number',
        inputProps: CAPS_INPUT,
      },
      {
        key: 'mobile',
        label: 'Mobile no',
        placeholder: 'Enter your mobile number',
        inputProps: PHONE_INPUT,
      },
      {
        key: 'alternatePhone',
        label: 'Alternate phone no',
        placeholder: 'Enter phone number (optional)',
        inputProps: PHONE_INPUT,
      },
    ],
  },
];

export const INDIVIDUAL_ADDRESS_SECTIONS = [
  {
    title: 'ADDRESS',
    fields: [
      {
        key: 'addressLine1',
        label: 'Address line 1',
        placeholder: 'Enter street address',
        inputProps: { autoComplete: 'address-line1' },
      },
      {
        key: 'addressLine2',
        label: 'Address line 2',
        placeholder: 'Enter area or building name',
        inputProps: { autoComplete: 'address-line2' },
      },
      {
        key: 'country',
        label: 'Country',
        placeholder: 'Select country',
        type: 'select',
        optionsKey: 'countries',
      },
      {
        key: 'state',
        label: 'State',
        placeholder: 'Select state',
        type: 'select',
        optionsKey: 'states',
        resets: ['city'],
      },
      {
        key: 'city',
        label: 'City',
        placeholder: 'Select city',
        type: 'select',
        ...CITY_OPTIONS,
      },
      {
        key: 'postalCode',
        label: 'Postal code',
        placeholder: 'Enter postal code',
        inputProps: POSTAL_INPUT,
      },
    ],
  },
  {
    title: 'BILLING',
    note: 'Individuals are billed per completed trip. Business billing terms are available with a Company account.',
    fields: [
      {
        key: 'payment',
        label: 'Payment',
        type: 'locked',
        value: 'Pay per trip · invoice after each trip',
      },
    ],
  },
];
