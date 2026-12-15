/*
 * Invoices data.
 *
 * There is no invoices API in the backend yet, so the customer's invoice
 * list is empty (no sample invoices are shown). Fill INVOICES from the
 * invoices API once it exists.
 */
export const INVOICE_FILTERS = ['All', 'Unpaid', 'Paid'];

export const INVOICES = [];

/** VMG's own bank account for payments (not customer data). */
export const BANK_DETAILS = {
  name: 'VMG Transport Sdn Bhd',
  bank: 'Maybank',
  account: '5123 4567 8901',
};

export const getInvoice = id => INVOICES.find(invoice => invoice.id === id);
