export const INVOICE_FILTERS = ['All', 'Unpaid', 'Paid'];

export const INVOICES = [];

export const BANK_DETAILS = {
  name: 'VMG Transport Sdn Bhd',
  bank: 'Maybank',
  account: '5123 4567 8901',
};

export const getInvoice = id => INVOICES.find(invoice => invoice.id === id);
