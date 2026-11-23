import MovieCard from '@/components/cards/movie/movie-card';
import { Media, MediaType } from '@/types/media';
import SerieCard from './serie/serie-card';
import PodcastCard from './podcast/podcast-card';
import MusicCard from './music/music-card';

type Props = {
    media: Media,
    onPress?: () => void;
};
export default function MediaCard({ media, onPress }: Props) {
    switch (media.type) {
        case 'movie':
            return <MovieCard media={media} onPress={onPress} />;
        case 'serie':
            return <SerieCard media={media} onPress={onPress}/>;
        case 'podcast':
            return <PodcastCard media={media} onPress={onPress}/>;
        case 'music':
            return <MusicCard media={media} onPress={onPress}/>;

        default:
            return null;
    }
}