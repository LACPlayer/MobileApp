import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import MediaDetails from '@/components/cards/media-details';
import MediaCard from '@/components/cards/media-card';
import libraryData from '@/assets/data/library-mock.json';

export default function Library() {
    const [selectedMedia, setSelectedMedia] = useState(null);

    const allMedia = [
        ...libraryData.movies,
        ...libraryData.series,
        ...libraryData.podcasts,
        ...libraryData.music,
    ];

    const calculateProgressPercentage = (progressSeconds: number, durationMinutes: number) => {
        if (!durationMinutes || durationMinutes <= 0) return 0;
        
        const durationSeconds = durationMinutes * 60;
        const percentage = (progressSeconds / durationSeconds) * 100;
        
        // S'assure que le résultat reste compris entre 0 et 100
        return Math.min(Math.max(Math.round(percentage), 0), 100);
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>
                    Médiathèque
                </Text>

                <Pressable style={styles.add_button}>
                    <Text style={styles.button_text}>+</Text>
                </Pressable>
            </View>
            <Text>
                Search bar
            </Text>
            <Text>
                Filtres (musiques, films, podcasts...)
            </Text>
            <ScrollView
                style={styles.content_container}
                contentContainerStyle={styles.cards}
            >
                {allMedia.map((movie) => (
                    <MediaCard
                        key={movie.id}
                        media={movie}
                        onPress={() => setSelectedMedia(movie)}
                    />
                ))}
            </ScrollView>

            <MediaDetails
                media={selectedMedia}
                visible={selectedMedia !== null}
                onClose={() => setSelectedMedia(null)}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        gap: 10
    },
    header: {
        width: '100%',
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
    },

    title: {
        fontSize: 24,
        fontWeight: 'bold',
    },

    add_button: {
        position: 'absolute',
        right: 20,
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: 'rgb(3, 98, 240)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    button_text: {
        color: '#FFFFFF',
        fontSize: 24,
    },
    content_container: {
        paddingTop: 8,
        flex: 1,
        width: '100%',
        borderTopWidth: 1,
        borderTopColor: '#e9d8d8',
    },

    cards: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-evenly',
        alignContent: 'flex-start',
        gap: 10,
        padding: 10,
    },
});
