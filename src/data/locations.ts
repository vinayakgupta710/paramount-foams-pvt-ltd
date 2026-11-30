// The two physical sites. Keep in sync with LOCATIONS_JSON_LD in lib/site.ts.

export interface Location {
  id: 'factory' | 'office';
  label: string;
  sublabel: string;
  /** Address lines as printed in the footer and on the contact page. */
  lines: string[];
  address: string;
  mapSrc: string;
  directionsHref: string;
}

function directions(address: string): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
}

const FACTORY_ADDRESS = 'O1 and O1A, Industrial Area, Sonipat-131001, Haryana, India';
const OFFICE_ADDRESS = '350, SF, Tarun Enclave, Pitampura, New Delhi-110034, India';

export const locations: Location[] = [
  {
    id: 'office',
    label: 'Delhi Office',
    sublabel: 'Corporate office',
    lines: ['350, SF, Tarun Enclave,', 'Pitampura, New Delhi-110034'],
    address: OFFICE_ADDRESS,
    mapSrc: 'https://maps.google.com/maps?q=350+Tarun+Enclave+Pitampura+New+Delhi+110034&output=embed',
    directionsHref: directions(OFFICE_ADDRESS),
  },
  {
    id: 'factory',
    label: 'Sonipat Plant',
    sublabel: 'Manufacturing unit',
    lines: ['O1 and O1A, Industrial Area,', 'Sonipat-131001, Haryana'],
    address: FACTORY_ADDRESS,
    mapSrc: 'https://maps.google.com/maps?q=Industrial+Area+Sonipat+Haryana+131001+India&output=embed',
    directionsHref: directions(FACTORY_ADDRESS),
  },
];
