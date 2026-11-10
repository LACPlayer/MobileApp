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

export type Episode = {
    episodeNumber: number;
    title?: string;
    durationMinutes?: number;
    summary?: string;
    progressSeconds?: number;
    file: string;
}

export type Season = {
    seasonNumber: number;
    episodes: Episode[];
}

export type Serie = BaseMedia & {
    type: 'serie';
    year?: number;
    genres?: string[];
    summary?: string;
    seasons?: Season[];
}

export type Media = Movie | Serie;