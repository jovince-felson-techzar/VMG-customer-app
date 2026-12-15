/*
 * Profile sections built from the signed-in customer's profile
 * (GET /customers/me). Nothing here is sample data.
 *
 * Section shape: { title, setByVmg, rows: [{ label, value }], note }
 * An empty value ('—') is shown in the placeholder colour.
 */
import { toOptionLabel } from '../auth/registrationOptions';
import { EMPTY_VALUE, formatDate, orEmpty } from '../../utils/format';

export { EMPTY_VALUE };

export const STATUS = {
  PENDING_APPROVAL: { label: 'Pending approval', tone: 'orange' },
  ACTIVE: { label: 'Active', tone: 'green' },
  REJECTED: { label: 'Rejected', tone: 'red' },
  INACTIVE: { label: 'Inactive', tone: 'gray' },
};

export const isCompany = profile => profile?.type === 'COMPANY';

const yesNo = value => (value ? 'Yes' : 'No');
const onOff = value => (value ? 'On' : 'Off');
const label = (listKey, value) =>
  value === undefined || value === null || value === '' ? EMPTY_VALUE : toOptionLabel(listKey, value);
const money = value => (value === null || value === undefined ? EMPTY_VALUE : `RM ${Number(value).toFixed(2)}`);
const percent = value => (value === null || value === undefined ? EMPTY_VALUE : `${value}%`);

/* ── Summary values (Profile tab) ──────────────────────────── */

export const statusLabel = profile => STATUS[profile?.status]?.label ?? orEmpty(profile?.status);
export const statusTone = profile => STATUS[profile?.status]?.tone ?? 'gray';

/** "CID00007" or "Pending approval" when no Customer ID is assigned yet. */
export const customerIdText = profile => profile?.customerCode ?? statusLabel(profile);

/** "24 h / 72 h" */
export const podTurnaround = profile => {
  const { podLocalHours, podOutstationHours } = profile?.vmg ?? {};
  return podLocalHours == null && podOutstationHours == null
    ? EMPTY_VALUE
    : `${orEmpty(podLocalHours)} h / ${orEmpty(podOutstationHours)} h`;
};

const CONTACT_GROUPS = [
  ['operation', 'OPERATION'],
  ['finance', 'FINANCE'],
  ['pod', 'POD'],
];

export const contactsCount = profile =>
  CONTACT_GROUPS.reduce((total, [key]) => {
    const group = profile?.contacts?.[key];
    return total + (group?.primary ? 1 : 0) + (group?.secondary ? 1 : 0);
  }, 0);

/** "AR" from "Aisyah binti Rahman" */
export const initials = name =>
  (name ?? '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(word => word[0].toUpperCase())
    .join('');

/* ── Sections ──────────────────────────────────────────────── */

const accountSection = profile => ({
  title: 'ACCOUNT',
  setByVmg: true,
  rows: [
    { label: 'Customer ID', value: orEmpty(profile.customerCode) },
    { label: 'Status', value: statusLabel(profile) },
    { label: 'Approved on', value: formatDate(profile.approval?.approvedAt) },
    ...(isCompany(profile)
      ? [
          { label: 'Customer type', value: orEmpty(profile.vmg?.customerCategory) },
          { label: 'Customer is also vendor', value: yesNo(profile.vmg?.isVendor) },
        ]
      : [
          { label: 'Customer type', value: 'Individual' },
          { label: 'Payment', value: 'Pay per trip' },
        ]),
  ],
});

export const companyDetailsSections = profile => [
  accountSection(profile),
  {
    title: 'COMPANY PROFILE',
    rows: [
      { label: 'Business name', value: orEmpty(profile.company?.businessName) },
      { label: 'Branch name', value: orEmpty(profile.company?.branchName) },
      { label: 'Nature of business', value: orEmpty(profile.company?.natureOfBusiness) },
      { label: 'Company registration', value: orEmpty(profile.company?.companyRegistration) },
      { label: 'Website / URL', value: orEmpty(profile.company?.website) },
    ],
    note: 'Changes to company details are sent to VMG for approval.',
  },
];

export const addressPhoneSections = profile => [
  {
    title: 'ADDRESS',
    rows: [
      { label: 'Address line 1', value: orEmpty(profile.address?.addressLine1) },
      { label: 'Address line 2', value: orEmpty(profile.address?.addressLine2) },
      { label: 'Country', value: orEmpty(profile.address?.country) },
      { label: 'Zone', value: orEmpty(profile.address?.zone) },
      { label: 'State', value: orEmpty(profile.address?.state) },
      { label: 'City', value: orEmpty(profile.address?.city) },
      { label: 'Postal code', value: orEmpty(profile.address?.postalCode) },
    ],
  },
  {
    title: 'PHONE',
    rows: [
      { label: 'Primary phone no', value: orEmpty(profile.phone?.primaryPhone) },
      { label: 'Secondary phone no', value: orEmpty(profile.phone?.secondaryPhone) },
      { label: 'Fax', value: orEmpty(profile.phone?.fax) },
    ],
  },
];

export const billingTaxSections = profile => {
  const billing = profile.billing ?? {};
  const vmg = profile.vmg ?? {};
  return [
    {
      title: 'INVOICE',
      rows: [
        { label: 'Currency', value: label('currencies', billing.currency) },
        { label: 'Credit terms', value: label('creditTermsDays', billing.creditTermsDays) },
        { label: 'Invoice frequency', value: label('invoiceFrequencies', billing.invoiceFrequency) },
        { label: 'Billing cycle', value: label('billingCycles', billing.billingCycle) },
      ],
    },
    {
      title: 'TAX & E-INVOICE',
      rows: [
        { label: 'SST number', value: orEmpty(billing.sstNumber) },
        { label: 'TIN number', value: orEmpty(billing.tinNumber) },
        { label: 'e-Invoice ID type', value: orEmpty(billing.einvoiceIdType) },
        { label: 'e-Invoice ID value', value: orEmpty(billing.einvoiceIdValue) },
        { label: 'Service tax B2B exempted', value: yesNo(billing.serviceTaxB2bExempted) },
      ],
    },
    {
      title: 'VOLUME',
      rows: [{ label: 'Tonnage', value: orEmpty(billing.tonnage) }],
    },
    {
      title: 'COMMERCIAL TERMS',
      setByVmg: true,
      rows: [
        { label: 'Invoice prefix', value: orEmpty(vmg.invoicePrefix) },
        { label: 'Sales commission', value: percent(vmg.salesCommission) },
        { label: 'Fixed commission fee', value: money(vmg.fixedCommissionFee) },
      ],
      note: 'Agreed with your VMG account manager.',
    },
  ];
};

export const podMailSections = profile => {
  const vmg = profile.vmg ?? {};
  return [
    {
      title: 'POD TURNAROUND',
      setByVmg: true,
      rows: [
        { label: 'POD local (hrs)', value: orEmpty(vmg.podLocalHours) },
        { label: 'POD outstation (hrs)', value: orEmpty(vmg.podOutstationHours) },
      ],
      note: 'Target hours for the POD softcopy to reach you after delivery.',
    },
    {
      title: 'MAIL SETTINGS',
      setByVmg: true,
      rows: [
        { label: 'POD mail details', value: orEmpty(vmg.podMailDetails) },
        { label: 'Send POD as link', value: onOff(vmg.sendPodAsLink) },
        { label: 'Send invoice as link', value: onOff(vmg.sendInvoiceAsLink) },
        { label: 'Send custom bond details in plan mail', value: onOff(vmg.sendCustomBondInPlanMail) },
      ],
      note: 'Set by VMG when your account was approved. Contact VMG to change them.',
    },
  ];
};

const contactRows = (contact = {}) => [
  { label: 'Full name', value: orEmpty(contact?.fullName) },
  { label: 'Mail', value: orEmpty(contact?.email) },
  { label: 'Mobile no', value: orEmpty(contact?.mobileNo) },
  { label: 'Phone no', value: orEmpty(contact?.phoneNo) },
  { label: 'Ext', value: orEmpty(contact?.ext) },
  { label: 'Fax no', value: orEmpty(contact?.faxNo) },
];

export const contactSections = profile =>
  CONTACT_GROUPS.flatMap(([key, name]) => [
    { title: `PRIMARY ${name} CONTACT`, rows: contactRows(profile.contacts?.[key]?.primary) },
    { title: `SECONDARY ${name} CONTACT`, rows: contactRows(profile.contacts?.[key]?.secondary) },
  ]);

/** Individual customer: account, personal details and address. */
export const individualSections = profile => [
  accountSection(profile),
  {
    title: 'PERSONAL DETAILS',
    rows: [
      { label: 'Full name', value: orEmpty(profile.personal?.fullName) },
      { label: 'IC / passport no', value: orEmpty(profile.personal?.icPassportNo) },
      { label: 'Email', value: orEmpty(profile.personal?.email) },
      { label: 'Mobile no', value: orEmpty(profile.personal?.mobileNo) },
      { label: 'Alternate phone no', value: orEmpty(profile.personal?.alternatePhone) },
    ],
  },
  {
    title: 'ADDRESS',
    rows: [
      { label: 'Address line 1', value: orEmpty(profile.address?.addressLine1) },
      { label: 'Address line 2', value: orEmpty(profile.address?.addressLine2) },
      {
        label: 'City · state',
        value: [profile.address?.city, profile.address?.state].filter(Boolean).join(' · ') || EMPTY_VALUE,
      },
      { label: 'Postal code', value: orEmpty(profile.address?.postalCode) },
      { label: 'Country', value: orEmpty(profile.address?.country) },
    ],
  },
];
