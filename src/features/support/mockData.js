import {
  SupportBreakdownIcon,
  SupportEmergencyIcon,
  SupportFragileIcon,
  SupportMissingGoodsIcon,
} from '../../assets/icons';

export const ISSUE_TYPES = [
  {
    key: 'emergency',
    label: 'Emergency',
    Icon: SupportEmergencyIcon,
    tone: 'red',
  },
  {
    key: 'breakdown',
    label: 'Truck breakdown',
    Icon: SupportBreakdownIcon,
    tone: 'red',
  },
  {
    key: 'fragile',
    label: 'Fragile goods',
    Icon: SupportFragileIcon,
    tone: 'purple',
  },
  {
    key: 'missing',
    label: 'Missing goods',
    Icon: SupportMissingGoodsIcon,
    tone: 'orange',
  },
];

export const getIssueType = key => ISSUE_TYPES.find(type => type.key === key);

export const TICKET_STATUS = {
  inProgress: { label: 'In progress', tone: 'orange' },
  resolved: { label: 'Resolved', tone: 'green' },
};

export const TICKETS = [];

export const getTicket = id => TICKETS.find(ticket => ticket.id === id);

export const TICKET_TRIPS = [];

export const VMG_CONTACT = {
  phone: '+60 5-801 2663',
  email: 'ops@vmgtransport.com.my',
};
