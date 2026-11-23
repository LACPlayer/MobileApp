import { Serie } from '@/types/media';
import {
    Modal,
    View,
    Text,
    Image,
    ScrollView,
    Pressable,
    StyleSheet,
} from 'react-native';

type Props = {
    media: Serie | null;
    visible: boolean;
    onClose: () => void;
};

export default function SerieDetails({
    media,
    visible,
    onClose,
}: Props) {
    if (!media) return null;

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <Pressable
                    style={StyleSheet.absoluteFill}
                    onPress={onClose}
                />
                <View style={styles.modal_container}>
                    <ScrollView
                        showsVerticalScrollIndicator={false}
                    >
                        <View style={styles.poster_container}>
                            <Image
                                source={
                                    media.image
                                        ? { uri: media.image }
                                        : require('@/assets/images/icon.png')
                                }
                                style={styles.poster}
                                resizeMode="cover"
                            />

                            <Pressable
                                style={styles.close_button}
                                onPress={onClose}
                            >
                                <Text style={styles.close}>✕</Text>
                            </Pressable>
                        </View>

                        <View style={styles.content}>
                            <View style={styles.header}>
                                <Text style={styles.title}>
                                    {media.title}
                                </Text>
                            </View>

                            <Text style={styles.metadata}>
                                {[media.year]
                                    .filter(Boolean)
                                    .join(' • ')}
                            </Text>

                            <Text style={styles.genres}>
                                {media.genres?.join(' • ')}
                            </Text>

                            <Text style={styles.section_title}>
                                Résumé
                            </Text>

                            <Text style={styles.description}>
                                {media.summary || "Aucun Résumé disponible."}
                            </Text>
                            <View>
                                {media.seasons?.map((season) => (
                                    <View key={season.seasonNumber} style={{gap: 4}}>
                                        <Text style={{ color: '#ffffff', fontSize: 20, fontWeight: 'bold', paddingBottom: 8 }}>
                                            Saison {season.seasonNumber}
                                        </Text>

                                        {season.episodes?.map((episode) => (
                                            <View
                                                key={episode.episodeNumber}
                                                style={styles.episode_container}
                                            >
                                                <View style={styles.episode_title_header}>
                                                    <Text style={styles.episode_title} numberOfLines={1}>
                                                        {episode.episodeNumber}. {episode.title}
                                                    </Text>

                                                    <Text style={styles.episode_duration}>
                                                        {episode.durationMinutes} min
                                                    </Text>
                                                </View>

                                                <View style={styles.episode_actions}>
                                                    <Pressable
                                                        style={styles.episode_button}
                                                        onPress={() => {}}
                                                    >
                                                        <Text style={styles.button_text}>+</Text>
                                                    </Pressable>

                                                    <Pressable
                                                        style={styles.episode_button}
                                                        onPress={() => {}}
                                                    >
                                                        <Text style={styles.button_text}>▶</Text>
                                                    </Pressable>
                                                </View>
                                            </View>
                                        ))}
                                    </View>
                                ))}
                            </View>
                        </View>
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 15,
    },
    modal_container: {
        width: '100%',
        maxHeight: '90%',
        backgroundColor: '#252525',
        borderRadius: 15,
        overflow: 'hidden',
    },
    poster: {
        width: '100%',
        height: 220,
    },
    content: {
        padding: 20,
        gap: 12,
    },
    header: {
        flexDirection: 'row',
        gap: 10,
    },
    title: {
        color: '#FFFFFF',
        fontSize: 22,
        fontWeight: 'bold',
        flex: 1,
    },
    close: {
        color: '#FFFFFF',
        fontSize: 24,
        padding: 5,
    },
    metadata: {
        color: '#AAAAAA',
        fontSize: 13,
    },
    genres: {
        color: '#FFFFFF',
        fontSize: 13,
    },
    section_title: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 10,
    },
    description: {
        color: '#CCCCCC',
        fontSize: 14,
        lineHeight: 22,
    },
    poster_container: {
        position: 'relative',
    },
    close_button: {
        position: 'absolute',
        top: 15,
        right: 15,
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: 'rgba(0, 0, 0, 0.65)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    episode_container: {
        width: '100%',
        height: 64,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#777575',
        paddingHorizontal: 12,
        borderRadius: 8,
        marginBottom: 8,
    },

    episode_title_header: {
        flex: 1,
        justifyContent: 'center',
        marginRight: 12,
        gap: 4,
    },

    episode_title: {
        color: '#ffffff',
        fontSize: 14,
        fontWeight: 'bold',
    },

    episode_duration: {
        color: '#DDDDDD',
        fontSize: 12,
    },

    episode_actions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },

    episode_button: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#3a3a3a',
        justifyContent: 'center',
        alignItems: 'center',
    },

    button_text: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});