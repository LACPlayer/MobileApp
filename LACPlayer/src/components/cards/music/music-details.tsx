import { Music, Track } from '@/types/media';
import {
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
import CustomButton from '@/components/button';
import TrackCard from '@/components/track';
import Toast from 'react-native-toast-message';
import AppText from '@/components/AppText';

type Props = {
    media: Music | null;
};

export default function MusicDetails({
    media,
}: Props) {
    const { queue, setQueue } = useQueueContext();

    if (!media) return null;

    function handleAddToQueue(media: Track) {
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

    function handleAddAlbumToQueue(tracks: Track[], title: string) {
        setQueue((prevQueue) => [
            ...prevQueue,
            ...tracks,
        ]);
        Toast.show({
            type: 'success',
            text1: 'Added to queue',
            text2: `${title} was added to queue`,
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
                        <AppText style={styles.back_button_text}>
                            ‹  Library
                        </AppText>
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
                            <AppText style={styles.title}>{media.title}</AppText>
                            <AppText style={styles.details}>Album · {media.artist} · {media.year} · {media.tracks.length} tracks</AppText>
                        </View>
                    </View>
                    <View style={{flexDirection: 'row', justifyContent: 'space-between', gap: 10,}}>
                        <CustomButton
                            text='Play album'
                            onPress={() => console.log("Play album")}
                            fontSize={16}
                            width={'40%'}
                        />
                        <CustomButton
                            text='+ Queue album'
                            onPress={() => handleAddAlbumToQueue(media.tracks, media.title)}
                            fontSize={16}
                            width={'55%'}
                            type='tertiary'
                        />
                    </View>
                    <View style={styles.season_picker}>
                        <AppText style={styles.episodes}>Episodes</AppText>
                    </View>
                    <View style={{gap: 20,}}>
                        {media.tracks.map((track, index) => (
                                <TrackCard
                                    key={track.id}
                                    text={"0" + (index + 1) + " · " + track.title}
                                    totalTime={track.durationSeconds / 60}
                                    onAddToQueue={() => handleAddToQueue(track)}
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
});