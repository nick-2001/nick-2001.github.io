export interface Publication {
  id: number;
  title: string;
  title_en: string;
  authors: string;
  venue: string;
  venue_short: string;
  year: number;
  url: string;
  pdf_url?: string;
  thumbnail?: string;
  tags: string[];
}

export interface PublicationsResponse {
  items: Publication[];
}
