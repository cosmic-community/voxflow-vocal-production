export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface CosmicImage {
  url: string;
  imgix_url: string;
}

export interface SiteSettings extends CosmicObject {
  type: 'site-settings';
  metadata: {
    brand_name?: string;
    tagline?: string;
    hero_headline?: string;
    hero_subheadline?: string;
    cta_label?: string;
    coming_soon_notice?: string;
    accent_color?: string;
    logo?: CosmicImage;
  };
}

export interface Feature extends CosmicObject {
  type: 'features';
  metadata: {
    name?: string;
    description?: string;
    icon_emoji?: string;
    image?: CosmicImage;
    display_order?: number;
  };
}

export interface HowItStep extends CosmicObject {
  type: 'how-it-steps';
  metadata: {
    step_number?: number;
    title?: string;
    description?: string;
    image?: CosmicImage;
  };
}

export type GenreAvailability = 'Available' | 'Coming Soon';

export interface Genre extends CosmicObject {
  type: 'genres';
  metadata: {
    name?: string;
    description?: string;
    availability?: GenreAvailability | { key: string; value: string } | string;
    image?: CosmicImage;
  };
}

export interface InstructionExample extends CosmicObject {
  type: 'instruction-examples';
  metadata: {
    instruction?: string;
    what_happens?: string;
    related_genre?: Genre | null;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}