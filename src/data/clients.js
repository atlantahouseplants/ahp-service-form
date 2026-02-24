// AHP Client List — grouped for the searchable dropdown
// IMPORTANT: These names match Google Drive folder names exactly.
// Do NOT correct spellings (e.g., "Sweet Aurburn BBQ" is intentional).
// To add or remove clients, edit this file only.

export const CLIENT_GROUPS = [
  {
    group: 'Commercial Accounts',
    clients: [
      'Acciona Construction USA',
      'Advocate Health Rome Hospital',
      'Aim Point Digital',
      'Anderson Windows',
      'Archer Western',
      'Best Foot Forward',
      'Communities In Schools of Georgia',
      'Concord Group',
      'Edward Jones',
      'GA Tech - Office of Commercialization',
      'Heritage Distribution',
      'Honey Pot',
      'Iris O4W',
      'Link Logistics',
      'Loria Ansley',
      'Luna Upper Westside',
      'Marriott Perimeter Center',
      'Matsuda Eyewear',
      'Michelin Connected Fleet',
      'Onco Health',
      'One Street Residential',
      'Peach State Pizza',
      'Perkins & Will',
      'Sweet Aurburn BBQ',
      'Tio Lucho',
      'With Agency',
    ],
  },
  {
    group: 'Residential Accounts',
    clients: [
      'Bakari Residence',
      'Gallery Residence',
      'Gasket Loft Residence',
      'Hapeville Studio',
      'Meredith Bouloux',
      'Orr Residence',
      'Shoob Residence',
      'Thadani Residence',
      'Turner Residence',
      'Ventura Residence',
      'Zalik Residence',
    ],
  },
  {
    group: 'Test',
    clients: ['Geoff Test'],
  },
];

// Flat array of all client names for search filtering
export const ALL_CLIENTS = CLIENT_GROUPS.flatMap((g) => g.clients);
