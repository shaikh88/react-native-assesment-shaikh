import { parseAccountProfile } from '../accountApi';
import { accountFixture } from '../../test/testFixtures';

describe('parseAccountProfile', () => {
  it('maps a Rick and Morty character into the account profile model', () => {
    expect(parseAccountProfile(accountFixture)).toEqual({
      id: 2,
      name: 'Morty Smith',
      status: 'Alive',
      species: 'Human',
      gender: 'Male',
      origin: 'unknown',
      location: 'Citadel of Ricks',
      imageUrl: accountFixture.image,
    });
  });

  it('rejects character data with an invalid location', () => {
    expect(() =>
      parseAccountProfile({
        ...accountFixture,
        location: null,
      }),
    ).toThrow('Rick and Morty API returned invalid location data.');
  });

  it('rejects non-HTTPS profile images', () => {
    expect(() =>
      parseAccountProfile({
        ...accountFixture,
        image: 'http://example.test/morty.png',
      }),
    ).toThrow('Rick and Morty API returned invalid character data.');
  });
});
