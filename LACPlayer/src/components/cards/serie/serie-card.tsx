import { Serie } from '@/types/media';
import { Image, StyleSheet, Text, View, Pressable } from 'react-native';
import AppText from '@/components/AppText';

type Props = {
    media: Serie
    onPress?: () => void;
};

export default function SerieCard({ media, onPress }: Props) {

    const getGenres = () => {
        const allGenres = media.genres?.join(" • ") ?? "";

        return ["Series", allGenres].filter(Boolean).join(" • ");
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
                <AppText style={styles.title} numberOfLines={1}>
                    {media.title}
                </AppText>
                <AppText style={styles.genres} numberOfLines={1}>
                    {getGenres()}
                </AppText>
                
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        width: 145,
        borderRadius: 10,
        overflow: 'hidden',
    },
    image: {
        width: 145,
        height: 145,
        borderRadius: 6,
        backgroundColor: '#333333',
    },
    image_container: {
        position: 'relative',
    },
    info: {
        padding: 10,
        gap: 4,
    },
    title: {
        color: '#2B2D42',
        fontSize: 14,
        fontFamily: 'inter',
    },
    genres: {
        color: '#5C6378',
        fontSize: 10,
        fontFamily: 'inter',
    },
});
