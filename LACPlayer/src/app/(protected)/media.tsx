import { Media } from '@/types/media';
import { MediaCenter } from '@/types/mediaCenter';
import { useLocalSearchParams } from 'expo-router';
import MovieDetails from '@/components/cards/movie/movie-details';
import SerieDetails from '@/components/cards/serie/serie-details';

export default function MediaPage() {

    const { media } = useLocalSearchParams<{ media: string }>();
    const selectedMedia: Media = JSON.parse(media);

    switch (selectedMedia.type) {
        case 'movie':
            return (
                <MovieDetails
                    media={selectedMedia}
                />
            );
        case 'serie':
            return (
                <SerieDetails
                    media={selectedMedia}
                />
            );
        // case 'podcast':
        //     return (
        //         <PodcastDetails
        //             media={media}
        //             visible={visible}
        //             onClose={onClose}
        //         />
        //     );
        // case 'music':
        //     return (
        //         <MusicDetails
        //             media={media}
        //             visible={visible}
        //             onClose={onClose}
        //         />
        //     );
        default:
            return null;
    }
}