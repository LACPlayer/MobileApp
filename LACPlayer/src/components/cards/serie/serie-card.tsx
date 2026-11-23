import { Serie } from '@/types/media';
import { Image, StyleSheet, Text, View, Pressable } from 'react-native';

type Props = {
    media: Serie
    onPress?: () => void;
};

export default function SerieCard({ media, onPress }: Props) {
    //const progress = media.durationMinutes ? (media.progressSeconds / (media.durationMinutes * 60)) * 100 : 0;

    const getDateAndGenres = () => {
        const allGenres = media.genres?.join(", ") ?? "";

        return [media.year, allGenres].filter(Boolean).join(" • ");
    };

    return (
        <Pressable style={styles.container} onPress={onPress}>
            <View style={styles.image_container}>
                <Image
                    source={
                        media.image
                        ? { uri: media.image }
                        : require('@/assets/images/icon.png')
                    }
                    style={styles.image}
                    resizeMode="cover"
                />
            </View>
            <View style={styles.info}>
                <Text style={styles.title} numberOfLines={1}>
                {media.title}
                </Text>
                {(media.year || media.genres?.length) && (
                    <Text style={styles.date} numberOfLines={1}>
                        {getDateAndGenres()}
                    </Text>
                )}
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        width: 165,
        backgroundColor: '#252525',
        borderRadius: 10,
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: 120,
        backgroundColor: '#333333',
    },
    image_container: {
        position: 'relative',
    },
    progress_background: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 4,
        backgroundColor: '#777777',
    },
    progress_bar: {
        height: '100%',
        backgroundColor: '#E50914',
    },
    info: {
        padding: 10,
        gap: 4,
    },
    title: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },
    date: {
        color: '#AAAAAA',
        fontSize: 12,
    },
});
