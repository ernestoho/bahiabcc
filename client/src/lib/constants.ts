export const MENU_CATEGORIES = [
  { id: 'starters', name: 'Starters' },
  { id: 'mains', name: 'Main Courses' },
  { id: 'desserts', name: 'Desserts' },
  { id: 'cocktails', name: 'Cocktails' },
] as const;

export const GALLERY_CATEGORIES = [
  { id: 'all', name: 'All' },
  { id: 'food', name: 'Food' },
  { id: 'drinks', name: 'Drinks' },
  { id: 'atmosphere', name: 'Atmosphere' },
  { id: 'events', name: 'Events' },
] as const;

export const RESERVATION_TIMES = [
  '6:00 PM',
  '6:30 PM',
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
  '9:00 PM',
  '9:30 PM',
] as const;

export const PARTY_SIZES = [
  { value: '1', label: '1 Guest' },
  { value: '2', label: '2 Guests' },
  { value: '3', label: '3 Guests' },
  { value: '4', label: '4 Guests' },
  { value: '5', label: '5 Guests' },
  { value: '6', label: '6 Guests' },
  { value: '7', label: '7 Guests' },
  { value: '8', label: '8+ Guests' },
] as const;

export const CONTACT_INFO = {
  phone: '+1 (809) 571-0888',
  email: 'info@bahiabeachclub.com',
  address: 'Cabarete Beach, Puerto Plata, Dominican Republic',
  hours: 'Daily: 11:00 AM - 2:00 AM',
  instagram: '@bahiabeachclub.cab',
  facebook: 'BahiaBeachClubCabarete',
} as const;
