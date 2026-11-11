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

export type PodcastEpisode = {
    id: string;
    title?: string;
    publishedAt?: string;
    durationSeconds: number;
    progressSeconds?: number;
    file?: string;
}

export type Podcast = BaseMedia & {
    type: 'podcast';
    publisher: string;
    description: string;
    episodes: PodcastEpisode[];
}

export type Track = {
    trackNumber: number;
    title: string;
    durationSeconds: number;
    file: string;
}

export type Music = BaseMedia & {
    id: string;
    type: 'music';
    artist: string;
    title: string;
    year?: number;
    coverUrl?: string;
    tracks: Track[];
}

export type Media = Movie | Serie | Podcast | Music;