export type Firearm = {
  id: string;
  name: string;
  type: 'Pistol' | 'Rifle' | 'Shotgun';
  caliber: string;
  capacity: string;
  description: string;
  imageId: string;
};

export type MarketplaceListing = {
  id: string;
  title: string;
  type: 'Dijual' | 'Dicari' | 'Tukar';
  price: string;
  seller: string;
  location: string;
  description: string;
  imageId: string;
};
