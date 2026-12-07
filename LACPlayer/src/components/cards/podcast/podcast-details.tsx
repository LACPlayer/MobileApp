import { Podcast, PodcastEpisode } from '@/types/media';
import {
    Modal,
    View,
    Text,
    Image,
    Pressable,
    StyleSheet,
    ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useQueueContext } from '@/hooks/useQueue';
import LastWatched from '@/components/lastWatched';
import EpisodeCard from '@/components/episode';
import Toast from 'react-native-toast-message';

type Props = {
    media: Podcast | null;
};

export default function PodcastDetails({
    media,
}: Props) {
    const { queue, setQueue } = useQueueContext();

    if (!media) return null;

    function getProgress(episode: PodcastEpisode) {
        if (episode?.progressSeconds !== undefined && episode.durationSeconds !== undefined)
            return episode.durationSeconds > 0
                    ? (episode.progressSeconds / episode.durationSeconds) * 100
                    : 0
        return 0;
    }

    function handleAddToQueue(media: PodcastEpisode) {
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
        <SafeAreaView style={{flex: 1, backgroundColor: '#f5f5f5'}}>
            <View style={styles.container}>    
                <View style={styles.text_container}>
                    <Pressable 
                        onPress={() => router.push("/library")}
                        style={{
                            minWidth: 48,
                            minHeight: 48,
                            justifyContent: 'center',
                        }}
                    >
                        <Text style={styles.back_button_text}>
                            ‹  Library
                        </Text>
                    </Pressable>
                </View>
                <ScrollView
                    style={{ flex: 1 }}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.content}
                >
                    <View style={{flexDirection: 'row', gap: 20}}>
                        <Image
                            source={require('@/assets/images/icon.png')}
                            style={styles.image}
                            resizeMode="cover"
                        />
                        <View style={{ flex: 1, minWidth: 0, gap: 10 }}>
                            <Text style={styles.title}>{media.title}</Text>
                            <Text style={styles.details}>Podcast · {media.episodes.length} episodes</Text>
                        </View>
                    </View>
                    <Text style={styles.summary}>{media.description}</Text>
                    <LastWatched
                        text='S1 · Ep. 2 · Les traces'
                        progressTime={320}
                        totalTime={45}
                        progress={40}
                        isMovie={false}
                    />
                    <View style={styles.season_picker}>
                        <Text style={styles.episodes}>Episodes</Text>
                    </View>
                    <View style={{gap: 20,}}>
                        {media.episodes.map((episode, index) => (
                                <EpisodeCard
                                    key={episode.id}
                                    text={"0" + (index + 1) + " · " + episode.title}
                                    progressTime={episode.progressSeconds !== undefined ? episode.progressSeconds / 60 : 0}
                                    totalTime={episode.durationSeconds / 60}
                                    progress={getProgress(episode)}
                                    onAddToQueue={() => handleAddToQueue(episode)}
                                />
                        ))}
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
        gap: 30,
        paddingBottom: 30,
    },
    image: {
        width: 116,
        height: 116,
        borderRadius: 8,
    },
    title: {
        fontSize: 34,
        fontWeight: 'bold',
        fontFamily: 'bebas neue',
        color: '#2B2D42'
    },
    details: {
        fontSize: 14,
        fontFamily: 'inter',
        color: '#5C6378',
        flexWrap: 'wrap',
    },
    summary: {
        fontSize: 15,
        fontFamily: 'inter',
        color: '#5C6378'
    },
    episodes: {
        fontSize: 26,
        fontWeight: 'bold',
        fontFamily: 'bebas neue',
        color: '#2B2D42'
    },
    season_picker: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    picker: {
        height: 50,
        width: '100%',
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 15,
    },
    modal_container: {
        backgroundColor: '#f3f3f3',
        borderRadius: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 40,
    },
    modal_text: {
        color: '#2B2D42',
        fontSize: 14,
        fontWeight: '600',
        textAlign: 'center',
    },
    modal_select: {
        width: 80,
        height: 40,
        borderRadius: 8,
        justifyContent: 'center',
    },
});