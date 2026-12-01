import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import { Dispatch, SetStateAction } from 'react';
import { scheduleOnRN } from 'react-native-worklets';
import Animated, { useSharedValue, useAnimatedStyle } from 'react-native-reanimated';
import CancelIcon from "@/assets/images/cancelIcon.svg";
import MoveIcon from "@/assets/images/moveIcon.svg";
import { MediaQueue } from '@/contexts/queueContext';

interface QueueItemProps {
    media: MediaQueue;
    firstItem: MediaQueue;
    setMediaList: Dispatch<SetStateAction<MediaQueue[]>>;
    index: number;
    currentIndex: number | null;
    setCurrentIndex: Dispatch<SetStateAction<number | null>>;
    previousIndex: number | null;
    setPreviousIndex: Dispatch<SetStateAction<number | null>>;
    currentTranslationY: number;
    setCurrentTranslationY: Dispatch<SetStateAction<number>>;
    listLength: number;
    moveQueueItem: (previousIndex: number, nextIndex: number) => void;
}

export default function QueueItem({
    media,
    firstItem,
    setMediaList,
    index,
    currentIndex,
    setCurrentIndex,
    previousIndex,
    setPreviousIndex,
    currentTranslationY,
    setCurrentTranslationY,
    listLength,
    moveQueueItem,
    }: QueueItemProps) {

        function compareMedias(media1: MediaQueue, media2: MediaQueue) {
            return media1.title === media2.title && media1.durationSeconds === media2.durationSeconds;
        }

        const translationY = useSharedValue(0);
        const ITEM_HEIGHT = 105;
        const newIndex = useSharedValue(index);
        const siblingTranslationY = useSharedValue(0);
        if (previousIndex !== null && currentIndex !== null) {
            if (index > previousIndex && index <= currentIndex)
                siblingTranslationY.value = -ITEM_HEIGHT;
            else if (index >= currentIndex && index < previousIndex)
                siblingTranslationY.value = ITEM_HEIGHT;
            else
                siblingTranslationY.value = 0;
        } else
            siblingTranslationY.value = 0;

        const animatedStyle = useAnimatedStyle(() => ({
            transform: [{ translateY: translationY.value + siblingTranslationY.value }],
        }));

        const panGesture = usePanGesture({
            onUpdate: (event) => {
                translationY.value = event.translationY;
                const diffIndex = Math.round(translationY.value / ITEM_HEIGHT);
                newIndex.value = index + diffIndex;
                if (newIndex.value < 0)
                    newIndex.value = 0;
                else if (newIndex.value > listLength - 1)
                    newIndex.value = listLength - 1;
                scheduleOnRN(setCurrentIndex, newIndex.value);
            },
            onBegin: () => {
                scheduleOnRN(setCurrentIndex, index);
                scheduleOnRN(setPreviousIndex, index);
            },
            onFinalize: () => {
                translationY.value = 0;
                scheduleOnRN(setCurrentIndex, null);
                scheduleOnRN(moveQueueItem, index, newIndex.value);
                newIndex.value = index;
                scheduleOnRN(setPreviousIndex, null);
            }
        })

        function formatDuration(totalSeconds: number): string {
            const hours = Math.floor(totalSeconds / 3600);
            const minutes = Math.floor((totalSeconds % 3600) / 60);
            const seconds = Math.floor(totalSeconds % 60);

            const format = (value: number) => value.toString().padStart(2, '0');

            if (hours > 0) {
                return `${hours}:${format(minutes)}:${format(seconds)}`;
            }

            return `${minutes}:${format(seconds)}`;
        }

        return (
            <Animated.View 
                style={[
                    styles.card_container,
                    animatedStyle,
                    compareMedias(media, firstItem) && {backgroundColor: '#2B2D42'},
                ]}
            >
                <View style={styles.card_container_left}>
                    <Image
                        source={require('@/assets/images/icon.png')}
                        style={styles.image}
                        resizeMode="cover"
                    />
                    <View style={styles.card_text_container}>
                        <Text 
                            style={[
                                styles.card_title,
                                compareMedias(media, firstItem) && {color: '#FFFFFF'},
                            ]}
                        >
                            {media.title}
                        </Text>
                        <Text 
                            style={[
                                styles.card_time,
                                compareMedias(media, firstItem) && {color: '#FFFFFF'},
                            ]}
                        >
                            {media.durationSeconds !== undefined ? formatDuration(media.durationSeconds) : ''}
                        </Text>
                    </View>
                </View>
                <View style={styles.icons_container}>
                    <GestureDetector gesture={panGesture}>
                        <Pressable>
                            <MoveIcon 
                                width={25} 
                                height={25} 
                                color={compareMedias(media, firstItem) ? '#FFFFFF' : '#2B2D42'}
                            />
                        </Pressable>
                    </GestureDetector>
                    <Pressable 
                        onPress={() => setMediaList((previous) => 
                            previous.filter((currentMedia) => !compareMedias(currentMedia, media))
                        )}
                    >
                        <CancelIcon 
                            width={25} 
                            height={25} 
                            color={compareMedias(media, firstItem) ? '#FFFFFF' : '#2B2D42'}
                        />
                    </Pressable>
                </View>
            </Animated.View>
        )
}

const styles = StyleSheet.create({
    card_container: {
        backgroundColor: 'rgba(164, 165, 180, 0.29)',
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        borderRadius: 8,
        padding: 10,
    },
    icons_container: {
        flexDirection: 'row',
        gap: 10,
        alignItems: 'center',
        paddingRight: 15,
    },
    card_container_left: {
        flexDirection: 'row',
        gap: 15,
        flex: 1,
        flexShrink: 1,
    },
    card_title: {
        fontSize: 16,
        fontFamily: 'inter',
        color: '#2B2D42',
        flexWrap: 'wrap',
    },
    card_time: {
        fontSize: 13,
        fontFamily: 'inter',
        color: '#5C6378'
    },
    card_text_container: {
        gap: 10,
        flex: 1,
        flexShrink: 1,
    },
    image: {
        width: 56,
        height: 56,
        borderRadius: 5,
    },
})