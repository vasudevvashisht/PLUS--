export interface Article {
  id: number;
  artist: string;
  title: string;
  date: string;
  imageUrl: string;
  content: string;
}

export interface NavLinkItem {
  name: string;
  path: string;
}

export interface Artwork {
  id: number;
  title: string;
  artist: string;
  imageUrl: string;
}

export interface ArtistProfile {
  id: number;
  name: string;
  discipline: string;
  bio: string;
  imageUrl: string;
}

export interface Exhibition {
  id: number;
  title: string;
  status: 'Current' | 'Past' | 'Upcoming';
  dateRange: string;
  description: string;
  imageUrl: string;
}