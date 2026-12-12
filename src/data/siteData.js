export const SITE_META = {
  brandName: 'Kainchi Dham Pilgrim Guide',
  domain: 'https://kainchidhamtemple.com',
  legalNotice:
    'Independent Pilgrim & Travel Resource — Not affiliated with the official Kainchi Dham Ashram Trust.',
  whatsappNumber: '919800000000',
  whatsappPrefill:
    'Namaste, I am planning a visit to Kainchi Dham (Neem Karoli Baba Ashram) and would like help with darshan planning, route timings, or verified local transport.',
  partnerLinks: {
    cabs: 'https://kainchidhamcabs.com',
    stays: 'https://staynearkainchidham.com',
    trips: 'https://kainchidhamtrips.com',
  },
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'History', to: '/history' },
  { label: 'Darshan Guide', to: '/darshan-guide' },
  { label: 'How to Reach', to: '/how-to-reach' },
  { label: 'Where to Stay', to: '/where-to-stay' },
  { label: 'Kumaon Circuit', to: '/kumaon-circuit' },
];

export const DARSHAN_SEASONS = {
  summer: {
    id: 'summer',
    label: 'Summer Timings',
    months: 'April – October',
    window: '6:30 AM – 6:30 PM',
    morningAarti: '7:00 AM',
    eveningAarti: '6:00 PM – 6:30 PM',
    gateOpen: '6:30 AM',
    gateClose: '6:30 PM',
    notes:
      'Pleasant mountain mornings (12°C–24°C). Peak pilgrimage season runs May–June; arrive before 7:30 AM on weekends and Tuesdays to avoid long queues along NH-109.',
  },
  winter: {
    id: 'winter',
    label: 'Winter Timings',
    months: 'November – March',
    window: '7:00 AM – 6:00 PM',
    morningAarti: '7:30 AM',
    eveningAarti: '5:30 PM – 6:00 PM',
    gateOpen: '7:00 AM',
    gateClose: '6:00 PM',
    notes:
      'Crisp, serene valley atmosphere (2°C–14°C). Carry layered woollens and warm socks, as footwear is deposited outside the ashram gate and stone walkways get cold.',
  },
};

export function getCurrentDarshanSeason(date = new Date()) {
  // Month is 0-indexed: Apr (3) through Oct (9) => summer; Nov (10) through Mar (2) => winter
  const month = date.getMonth();
  return month >= 3 && month <= 9 ? 'summer' : 'winter';
}

export function getTempleLiveStatus(date = new Date()) {
  // Compute IST (UTC+5:30) cleanly without external date libraries
  const utcMinutes = date.getUTCHours() * 60 + date.getUTCMinutes();
  const istMinutes = (utcMinutes + 330) % (24 * 60);
  const seasonKey = getCurrentDarshanSeason(date);
  const openMinutes = seasonKey === 'summer' ? 6 * 60 + 30 : 7 * 60;
  const closeMinutes = seasonKey === 'summer' ? 18 * 60 + 30 : 18 * 60;
  const isOpen = istMinutes >= openMinutes && istMinutes < closeMinutes;

  return {
    seasonKey,
    season: DARSHAN_SEASONS[seasonKey],
    isOpen,
  };
}
