# ip-distance

Calculate the distance (in km) between two IP addresses using the [Haversine formula](https://en.wikipedia.org/wiki/Haversine_formula).

Uses [ipinfo.io](https://ipinfo.io) to geolocate IP addresses, then computes the great-circle distance between them.

## Install

```bash
pnpm add ip-distance
```

## Usage

```ts
import { getIpDistance, ipLookup } from 'ip-distance';

// Get distance between two IPs in kilometers
const km = await getIpDistance('1.1.1.1', '8.8.8.8');
console.log(`${km.toFixed(2)} km`);

// Look up geolocation info for a single IP
const info = await ipLookup('8.8.8.8');
console.log(info.city, info.country);
```

## API

### `getIpDistance(a: string, b: string): Promise<number>`

Returns the distance in kilometers between two IP addresses.

### `ipLookup(address: string): Promise<IPInfo>`

Returns geolocation info for a single IP address from ipinfo.io.

### `calcCrow(lat1, lon1, lat2, lon2): number`

The underlying Haversine calculation. Takes four numbers (latitude/longitude pairs in degrees) and returns the distance in kilometers.

## How it works

1. Both IP addresses are geolocated in parallel via the ipinfo.io API
2. Latitude/longitude coordinates are extracted from the responses
3. The [Haversine formula](https://en.wikipedia.org/wiki/Haversine_formula) computes the great-circle distance assuming Earth's radius of 6,371 km

## Development

```bash
pnpm install
pnpm build
pnpm test
```

## License

MIT
