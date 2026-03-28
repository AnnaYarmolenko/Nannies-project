export type Review = {
  reviewer: string;
  rating: number;
  comment: string;
};

export type Nanny = {
  name: string;
  avatar_url: string;
  birthday: string;
  experience: string;
  reviews: Review[];
  education: string;
  kids_age: string;
  price_per_hour: number;
  location: string;
  about: string;
  characters: string[];
  rating: number;
  price_sortKey: string;
  rating_sortKey: string;
};

export type NannyWithId = Nanny & { id: string };
