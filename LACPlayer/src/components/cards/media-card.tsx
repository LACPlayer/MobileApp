import MovieCard from '@/components/cards/movie/movie-card';
import { Media, MediaType } from '@/types/media';

type Props = {
    media: Media,
    onPress?: () => void;
};
export default function MediaCard({ media, onPress }: Props) {
    switch (media.type) {
        case 'movie':
            return <MovieCard media={media} onPress={onPress} />;

        // next series -> podcasts -> music 

        default:
            return null;
    }
}