import { Coords } from '../types/Coords.js';
import { IPInfo } from '../types/IPInfo.js';
import { calcCrow } from './calcCrow.js';

/**
 * Look up geolocation info for an IP address using ipinfo.io.
 */
export async function ipLookup(address: string): Promise<IPInfo> {
  const response = await fetch(`https://ipinfo.io/${address}/json`);
  if (!response.ok) {
    throw new Error(`IP lookup failed for ${address}: ${response.statusText}`);
  }
  return response.json() as Promise<IPInfo>;
}

/**
 * Parse the "lat,long" string from ipinfo.io into numeric coordinates.
 */
function parseCoords(loc: string): Coords {
  const [lat, long] = loc.split(',').map(Number);
  return { lat, long };
}

/**
 * Get the distance in kilometers between two IP addresses.
 */
export async function getIpDistance(a: string, b: string): Promise<number> {
  const [ipA, ipB] = await Promise.all([ipLookup(a), ipLookup(b)]);

  const coordsA = parseCoords(ipA.loc);
  const coordsB = parseCoords(ipB.loc);

  return calcCrow(coordsA.lat, coordsA.long, coordsB.lat, coordsB.long);
}
