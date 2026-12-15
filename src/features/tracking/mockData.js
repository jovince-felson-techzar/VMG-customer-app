/*
 * Sample proof-of-delivery document (values from the Figma design), shown
 * only by PodDocumentScreen. No trip screen links to it any more: replace
 * it with the POD API once the backend has one.
 */

/** Proof of delivery document. */
export const POD_DOCUMENT = {
  fileName: 'POD_TRP-24018.pdf',
  received: 'Received 8 Dec 2026, 2:58 PM · 1 page',
  number: 'No. 24018',
  rows: [
    { label: 'Consignee', value: 'Chuan Sin Sdn Bhd' },
    { label: 'From', value: 'Taiping, Perak' },
    { label: 'To', value: 'Shah Alam, Selangor' },
    { label: 'Goods', value: 'Pallet · 12 t' },
    { label: 'Truck', value: 'WXY 4821' },
    { label: 'Delivered', value: '08/12/2026 13:41' },
  ],
  receivedBy: 'Received by: Lim K. W.',
  mailNote: 'Also sent to nor.asiah@vmglogistics.com as a link, per your POD mail settings.',
};
