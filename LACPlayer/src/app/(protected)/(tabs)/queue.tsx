import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import QueueItem from '@/components/queueItem';

export default function Queue() {
    const [mediaList, setMediaList] = useState<{title: string, time: string}[]>(
        [
            {
                title: "Blue Hours",
                time: "4:32",
            },
            {
                title: "Night Drive",
                time: "3:46",
            },
            {
                title: "Quiet Tide",
                time: "5:08",
            },
            {
                title: "Echoes",
                time: "4:11",
            },
        ]
    );

    return (
        <SafeAreaView style={styles.screen}>
            <View style={styles.header}>
                <Text style={styles.title}>
                    Queue
                </Text>
                <Text style={styles.light_text}>
                    Living room · 4 tracks · 17 min
                </Text>
            </View>
            <ScrollView 
                style={styles.container}
                contentContainerStyle={styles.container_content}
                showsVerticalScrollIndicator={false}
            >
                {mediaList.map((media) => (
                    <QueueItem
                        key={media.title}
                        media={media}
                        firstItem={mediaList[0]}
                        setMediaList={setMediaList}
                    />
                ))}
                <View style={styles.text_container}>
                    <Text style={styles.dark_text}>
                        Your next listen, lined up.
                    </Text>
                    <Text style={styles.light_text}>
                        Drag ↕ to reorder. Tap × to remove an item. Your queue stays in sync with Living room.
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 30,
    },
    header: {
        gap: 10,
        marginBottom: 30,
    },
    container: {
        flex: 1,
    },
    container_content: {
        alignItems: 'center',
        gap: 20,
        paddingBottom: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        fontFamily: 'bebas neue',
        color: '#2B2D42'
    },
    light_text: {
        fontSize: 14,
        fontFamily: 'inter',
        color: '#5C6378'
    },
    dark_text: {
        fontSize: 22,
        fontFamily: 'inter',
        color: '#2B2D42'
    },
    text_container: {
        gap: 20,
    },
});
