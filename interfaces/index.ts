export interface CardProps {
  title: string;
  description: string;
  image: string;
}

export interface ButtonProps {
  text: string;
  onClick: () => void;
}


export interface PropertyProps {
    name:     string;
    address:  Address;
    rating:   number;
    category: string[];
    price:    number;
    offers:   Offers;
    image:    string;
    discount: string;
}

export interface Address {
    state:   string;
    city:    string;
    country: string;
}

export interface Offers {
    bed:       string;
    shower:    string;
    occupants: string;
}

export interface Review {
  name: string;
  avatar: string;
  rating: number;
  comment: string;
}

export interface PropertyProps {
  name: string;
  image: string;
  rating: number;
  address: Address;
  description: string;
  category: string[];
  price: number;
  reviews: Review[];
}
