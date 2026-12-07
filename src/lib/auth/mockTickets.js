const STORAGE_KEY = 'freeticket.mock.tickets.v2';

function readStoredTickets() {
  const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
  return Array.isArray(stored) ? stored : [];
}

function belongsTo(ticket, consumerId) {
  return (ticket.consumerId ?? 'demo-consumer') === consumerId;
}

export function readMockTickets(consumerId) {
  if (typeof window === 'undefined' || !consumerId) return [];
  try {
    return readStoredTickets().filter((ticket) => belongsTo(ticket, consumerId));
  } catch {
    return [];
  }
}

export function addMockTicket(consumerId, ticket) {
  const save = () => {
    const tickets = readStoredTickets();
    const existing = tickets.find((item) => belongsTo(item, consumerId) && item.listingId === ticket.listingId);
    if (existing) return existing;

    const reservation = { ...ticket, consumerId };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([reservation, ...tickets]));
    return reservation;
  };

  return navigator.locks ? navigator.locks.request(STORAGE_KEY, save) : Promise.resolve().then(save);
}
