import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useMediaCenter } from '@/hooks/useMediaCenter';
import { useQueueContext } from '@/hooks/useQueue';
import { router, usePathname } from 'expo-router';
import QueueItem from '@/components/queueItem';
import SettingsIcon from "@/assets/images/settingsIcon.svg";
import AppText from '@/components/AppText';

export default function Queue() {
    const { queue, setQueue } = useQueueContext();
    const [currentIndex, setCurrentIndex] = useState<number | null>(null);
    const [previousIndex, setPreviousIndex] = useState<number | null>(null);
    const { center, setCenter } = useMediaCenter();
    const pathname = usePathname();

    function moveQueueItem(previousIndex: number, nextIndex: number) {
        if (previousIndex !== nextIndex) {
            setQueue(previous => {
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
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <View>
                    <AppText style={styles.title}>Queue</AppText>
                    <AppText style={styles.light_text}>
                        {center?.name} · {queue.length} tracks · 17 min
                    </AppText>
                </View>
                <Pressable
                    onPress={() => router.push({
                        pathname: "/(protected)/text-size-selection",
                        params: { returnTo: pathname },
                    })}
                    accessible
                    accessibilityRole="button"
                    accessibilityLabel="Text display settings"
                    style={({ pressed }) => [
                        styles.icon_button,
                        { opacity: pressed ? 0.5 : 1 },
                    ]}
                >
                    <SettingsIcon width={32} height={32} color={'#2B2D42'} />
                </Pressable>
            </View>
        </View>
            <ScrollView 
                style={styles.container}
                contentContainerStyle={styles.container_content}
                showsVerticalScrollIndicator={false}
            >
                {queue.map((media, index) => (
                    <QueueItem
                        key={`${media.title}-${index}`}
                        media={media}
                        setMediaList={setQueue}
                        index={index}
                        currentIndex={currentIndex}
                        setCurrentIndex={setCurrentIndex}
                        previousIndex={previousIndex}
                        setPreviousIndex={setPreviousIndex}
                        listLength={queue.length}
                        moveQueueItem={moveQueueItem}
                    />
                ))}
                <View style={styles.text_container}>
                    <AppText style={styles.dark_text}>
                        Your next listen, lined up.
                    </AppText>
                    <AppText style={styles.light_text}>
                        Use the arrows to reorder. Tap × to remove an item.
                        You can also drag an item to move it.
                    </AppText>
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
    icon_button: {
        width: 48,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
