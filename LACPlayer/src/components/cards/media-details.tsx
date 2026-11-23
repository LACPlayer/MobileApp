import MovieDetials from '@/components/cards/movie/movie-details';
import { Media } from '@/types/media';
import SerieDetails from './serie/serie-details';
import PodcastDetails from './podcast/podcast-details';
import MusicDetails from './music/music-details';

type Props = {
    media: Media | null;
    visible: boolean;
    onClose: () => void;
};

export default function MediaDetails({media, visible, onClose}: Props) {
    if (!media || !visible) return null;

    switch (media.type) {
        case 'movie':
            return (
                <MovieDetials
                    media={media}
                    visible={visible}
                    onClose={onClose}
                />
            );
        case 'serie':
            return (
                <SerieDetails
                    media={media}
                    visible={visible}
                    onClose={onClose}
                />
            );
        case 'podcast':
            return (
                <PodcastDetails
                    media={media}
                    visible={visible}
                    onClose={onClose}
                />
            );
        case 'music':
            return (
                <MusicDetails
                    media={media}
                    visible={visible}
                    onClose={onClose}
                />
            );

        default:
            return null;
    }
}
