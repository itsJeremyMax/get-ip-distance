import { getIpDistance, ipLookup } from '../src';

// Get the distance between two IP addresses
async function main() {
  // Look up info for a single IP
  const info = await ipLookup('8.8.8.8');
  console.log(`Google DNS is located in ${info.city}, ${info.region}, ${info.country}`);

  // Calculate distance between Cloudflare DNS and Google DNS
  const distance = await getIpDistance('1.1.1.1', '8.8.8.8');
  console.log(`Distance between 1.1.1.1 and 8.8.8.8: ${distance.toFixed(2)} km`);
}

main().catch(console.error);
