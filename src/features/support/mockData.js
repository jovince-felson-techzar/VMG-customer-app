import {
  SupportBreakdownIcon,
  SupportEmergencyIcon,
  SupportFragileIcon,
  SupportMissingGoodsIcon,
} from '../../assets/icons';

/*
 * Support data.
 *
 * There is no tickets API in the backend yet, so the customer's ticket
 * list and the trips a ticket can be raised for are empty (no sample
 * tickets are shown). Fill TICKETS / TICKET_TRIPS from the API once it exists.
 */

/** Issue types: icon, tinted tile colour (see IssueTypeCard / TicketRow). */
export const ISSUE_TYPES = [
  { key: 'emergency', label: 'Emergency', Icon: SupportEmergencyIcon, tone: 'red' },
  { key: 'breakdown', label: 'Truck breakdown', Icon: SupportBreakdownIcon, tone: 'red' },
  { key: 'fragile', label: 'Fragile goods', Icon: SupportFragileIcon, tone: 'purple' },
  { key: 'missing', label: 'Missing goods', Icon: SupportMissingGoodsIcon, tone: 'orange' },
];

export const getIssueType = key => ISSUE_TYPES.find(type => type.key === key);

export const TICKET_STATUS = {
  inProgress: { label: 'In progress', tone: 'orange' },
  resolved: { label: 'Resolved', tone: 'green' },
};

export const TICKETS = [];

export const getTicket = id => TICKETS.find(ticket => ticket.id === id);

/** Trips a ticket can be raised for (Raise ticket → Trip). */
export const TICKET_TRIPS = [];

/** VMG's own contact details (not customer data). */
export const VMG_CONTACT = {
  phone: '+60 5-801 2663',
  email: 'ops@vmgtransport.com.my',
};
