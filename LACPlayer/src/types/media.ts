export type MediaType = 'movie' | 'series' | 'music' | 'podcast';

type BaseMedia = {
    id: string;
    title: string;
    image?: string | null;
};

export type Movie = BaseMedia & {
    type: 'movie';
    originalTitle?: string;
    year?: number;
    durationMinutes?: number;
    genres?: string[];
    summary?: string;
    rating?: number;
    contentRating?: string;
    isFavorite?: boolean;
    watched?: boolean;
    progressSeconds?: number;
    file?: string;
};

export type Media = Movie;