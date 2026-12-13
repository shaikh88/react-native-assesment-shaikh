export type AccountProfile = {
  id: number;
  name: string;
  status: string;
  species: string;
  gender: string;
  origin: string;
  location: string;
  imageUrl: string;
};

export type AccountStatus = 'idle' | 'loading' | 'succeeded' | 'failed';
