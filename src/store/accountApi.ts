import type { AccountProfile } from '../constants/accountProfile';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseLocationName(value: unknown): string {
  if (!isRecord(value) || typeof value.name !== 'string') {
    throw new Error('Rick and Morty API returned invalid location data.');
  }
  return value.name;
}

export function parseAccountProfile(payload: unknown): AccountProfile {
  if (
    !isRecord(payload) ||
    typeof payload.id !== 'number' ||
    typeof payload.name !== 'string' ||
    typeof payload.status !== 'string' ||
    typeof payload.species !== 'string' ||
    typeof payload.gender !== 'string' ||
    typeof payload.image !== 'string' ||
    !payload.image.startsWith('https://')
  ) {
    throw new Error('Rick and Morty API returned invalid character data.');
  }

  return {
    id: payload.id,
    name: payload.name,
    status: payload.status,
    species: payload.species,
    gender: payload.gender,
    origin: parseLocationName(payload.origin),
    location: parseLocationName(payload.location),
    imageUrl: payload.image,
  };
}
