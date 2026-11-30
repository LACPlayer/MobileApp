import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useMediaCenter } from '@/hooks/useMediaCenter';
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
    const [currentIndex, setCurrentIndex] = useState<number | null>(null);
    const [previousIndex, setPreviousIndex] = useState<number | null>(null);
    const [currentTranslationY, setCurrentTranslationY] = useState(0);
    const { center, setCenter } = useMediaCenter();

    function moveQueueItem(previousIndex: number, nextIndex: number) {
        if (previousIndex !== nextIndex) {
            setMediaList(previous => {
                const temp = [...previous];
                const tempItem = temp[previousIndex];
                temp.splice(previousIndex, 1);
                temp.splice(nextIndex, 0, tempItem);
                return temp;
            })
        }
    };

    return (
        <SafeAreaView style={styles.screen}>
            <View style={styles.header}>
                <Text style={styles.title}>
                    Queue
                </Text>
                <Text style={styles.light_text}>
                    {center?.name} · {mediaList.length} tracks · 17 min
                </Text>
            </View>
            <ScrollView 
                style={styles.container}
                contentContainerStyle={styles.container_content}
                showsVerticalScrollIndicator={false}
            >
                {mediaList.map((media, index) => (
                    <QueueItem
                        key={media.title}
                        media={media}
                        firstItem={mediaList[0]}
                        setMediaList={setMediaList}
                        index={index}
                        currentIndex={currentIndex}
                        setCurrentIndex={setCurrentIndex}
                        previousIndex={previousIndex}
                        setPreviousIndex={setPreviousIndex}
                        currentTranslationY={currentTranslationY}
                        setCurrentTranslationY={setCurrentTranslationY}
                        listLength={mediaList.length}
                        moveQueueItem={moveQueueItem}
                    />
                ))}
                <View style={styles.text_container}>
                    <Text style={styles.dark_text}>
                        Your next listen, lined up.
                    </Text>
                    <Text style={styles.light_text}>
                        Drag {'\u2195\uFE0E'} to reorder. Tap × to remove an item. Your queue stays in sync with Living room.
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
