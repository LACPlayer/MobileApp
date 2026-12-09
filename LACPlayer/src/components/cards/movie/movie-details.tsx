import { Movie } from '@/types/media';
import {
    View,
    Text,
    Image,
    ScrollView,
    Pressable,
    StyleSheet,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQueueContext } from '@/hooks/useQueue';
import CustomButton from '@/components/button';
import LastWatched from '@/components/lastWatched';
import Toast from 'react-native-toast-message';
import AppText from '@/components/AppText';

type Props = {
    media: Movie | null;
};

export default function MovieDetails({
    media,
}: Props) {
    const { queue, setQueue } = useQueueContext();

    if (!media) return null;

    function getProgress() {
        if (media?.progressSeconds !== undefined && media.durationSeconds !== undefined)
            return (media.progressSeconds / media.durationSeconds) * 100;
        return 0;
    }

    function handleAddToQueue(media: Movie) {
        setQueue((prevQueue) => [
            ...prevQueue,
            media,
        ]);
        Toast.show({
            type: 'success',
            text1: 'Added to queue',
            text2: `${media.title} was added to queue`,
            position: 'bottom',
        });
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
            <View style={styles.container}>
                <View style={styles.text_container}>
                    <Pressable
                        onPress={() => router.push("/library")}
                        style={{
                            minWidth: 48,
                            minHeight: 48,
                            justifyContent: 'center',
                        }}
                        accessible
                        accessibilityRole="button"
                        accessibilityLabel="Back to library"
                        accessibilityHint="Returns to the media library"
                    >
                        <AppText style={styles.back_button_text}>
                            ‹  Library
                        </AppText>
                    </Pressable>
                </View>
                <ScrollView
                    style={{ flex: 1 }}
                    contentContainerStyle={styles.scroll_content}
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.content}>
                        <Image
                            source={require('@/assets/images/icon.png')}
                            style={styles.image}
                            resizeMode="cover"
                        />
                        <View style={{ gap: 10 }}>
                            <AppText style={styles.title}>{media.title}</AppText>
                            <AppText style={styles.details}>
                                Movie · {media.year} · {media.genres?.join(" · ")} · {media.durationSeconds !== undefined ? (media.durationSeconds / 60) + "min" : ''}
                            </AppText>
                        </View>
                        <AppText style={styles.summary}>{media.summary}</AppText>
                    </View>
                    <View style={{ gap: 20, marginTop: 20 }}>
                        <LastWatched
                            text='Last watched'
                            progressTime={media.progressSeconds !== undefined ? media.progressSeconds : 0}
                            totalTime={media.durationSeconds !== undefined ? media.durationSeconds / 60 : 0}
                            progress={getProgress()}
                            isMovie={true}
                        />
                        <View style={{ gap: 10 }}>
                            <CustomButton
                                text='Add movie to queue'
                                fontSize={16}
                                height={50}
                                onPress={() => handleAddToQueue(media)}
                                type='primary'
                            />
                            <CustomButton
                                text='Restart movie'
                                fontSize={16}
                                height={50}
                                onPress={() => console.log("Restart movie")}
                                type='darkBlue'
                            />
                        </View>
                    </View>
                </ScrollView>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 30,
    },
    text_container: {
        justifyContent: 'flex-start',
        marginBottom: 30,
        width: '100%',
    },
    back_button_text: {
        fontSize: 15,
        fontFamily: 'inter',
        fontWeight: '500',
        color: '#2B2D42',
        marginTop: 10,
        marginBottom: 10,
    },
    content: {
        width: '100%',
        gap: 15,
    },
    scroll_content: {
        flexGrow: 1,
        paddingBottom: 30,
    },
    image: {
        width: '100%',
        height: 200,
        borderRadius: 8,
    },
    title: {
        fontSize: 38,
        fontWeight: 'bold',
        fontFamily: 'bebas neue',
        color: '#2B2D42'
    },
    details: {
        fontSize: 14,
        fontFamily: 'inter',
        color: '#5C6378'
    },
    summary: {
        fontSize: 15,
        fontFamily: 'inter',
        color: '#5C6378'
    }
});