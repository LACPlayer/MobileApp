import { Episode, Serie } from '@/types/media';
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
import { useState } from 'react';
import { useQueueContext } from '@/hooks/useQueue';
import LastWatched from '@/components/lastWatched';
import CustomButton from '@/components/button';
import EpisodeCard from '@/components/episode';
import Toast from 'react-native-toast-message';
import CancelIcon from "@/assets/images/cancelIcon.svg";
import AppText from '@/components/AppText';

type Props = {
    media: Serie | null;
};

export default function SerieDetails({
    media,
}: Props) {
    const [seasonSelected, setSeasonSelected] = useState(1);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { queue, setQueue } = useQueueContext();

    if (!media) return null;

    function getProgress(episode: Episode) {
        if (episode?.progressSeconds !== undefined && episode.durationSeconds !== undefined)
            return (episode.progressSeconds / episode.durationSeconds) * 100;
        return 0;
    }

    function handleAddToQueue(media: Episode) {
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
                            <AppText style={styles.details}>Series · {media.year} · {media.genres?.join(" · ")}</AppText>
                        </View>
                    </View>
                    <AppText style={styles.summary}>{media.summary}</AppText>
                    <LastWatched
                        text='S1 · Ep. 2 · Les traces'
                        progressTime={520}
                        totalTime={45}
                        progress={40}
                        isMovie={false}
                    />
                    <View style={styles.season_picker}>
                        <AppText style={styles.episodes}>Episodes</AppText>
                        <CustomButton
                            type='primary'
                            width={'40%'}
                            height={40}
                            fontSize={14}
                            text={"Season " + seasonSelected} 
                            onPress={() => setIsModalOpen(true)}
                        />
                    </View>
                    <View style={{gap: 20,}}>
                        {media.seasons
                            .find((season) => season.seasonNumber === seasonSelected)
                            ?.episodes.map((episode) => (
                                <EpisodeCard
                                    key={episode.episodeNumber}
                                    text={"0" + episode.episodeNumber + " · " + episode.title}
                                    progressTime={episode.progressSeconds !== undefined ? episode.progressSeconds / 60 : 0}
                                    totalTime={episode.durationSeconds !== undefined ? episode.durationSeconds / 60 : 0}
                                    progress={getProgress(episode)}
                                    onAddToQueue={() => handleAddToQueue(episode)}
                                />
                        ))}
                    </View>
                </ScrollView>
            </View>
            <Modal
                visible={isModalOpen}
                transparent
                animationType="fade"
                onRequestClose={() => setIsModalOpen(false)}
            >
                <View style={styles.overlay}>
                    <Pressable
                        accessible={false}
                        style={StyleSheet.absoluteFill}
                        onPress={() => setIsModalOpen(false)}
                    />
                    <View style={styles.modal_container}>
                        <View style={styles.modal_header}>
                            <Pressable
                                onPress={() => setIsModalOpen(false)}
                                accessible={true}
                                accessibilityRole="button"
                                accessibilityLabel="Close"
                                accessibilityHint="Closes the season selection window"
                                style={styles.close_button}
                            >
                                <CancelIcon width={24} height={24} />
                            </Pressable>
                        </View>
                        <View style={{gap: 10, alignItems: 'center',}}>
                            <AppText style={styles.title}>Seasons</AppText>
                            {media.seasons?.map((season) => (
                                <Pressable
                                    key={season.seasonNumber}
                                    onPress={() => setSeasonSelected(season.seasonNumber)}
                                    accessible
                                    accessibilityRole="button"
                                    accessibilityLabel={`Season ${season.seasonNumber}`}
                                    accessibilityState={{
                                        selected: seasonSelected === season.seasonNumber,
                                    }}
                                    style={() => [
                                        styles.modal_select,
                                        seasonSelected === season.seasonNumber && { backgroundColor: '#5C6378'}
                                    ]}
                                >
                                    <AppText 
                                        style={[
                                            styles.modal_text,
                                            seasonSelected === season.seasonNumber && { color: '#f3f3f3'}
                                        ]}
                                    >
                                        Season {season.seasonNumber}
                                    </AppText>
                                </Pressable>
                            ))}
                        </View>
                    </View>
                </View>
            </Modal>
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
        padding: 20,
        width: '85%',
        maxWidth: 400,
        maxHeight: '85%',
    },
    modal_text: {
        color: '#2B2D42',
        fontSize: 14,
        fontWeight: '600',
        textAlign: 'center',
    },
    modal_select: {
        minWidth: 120,
        minHeight: 48,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modal_header: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        width: '100%',
    },
    close_button: {
        width: 48,
        height: 48,
        justifyContent: 'center',
        alignItems: 'center',
    },
});