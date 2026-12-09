import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import { Dispatch, SetStateAction } from 'react';
import { scheduleOnRN } from 'react-native-worklets';
import Animated, { useSharedValue, useAnimatedStyle } from 'react-native-reanimated';
import CancelIcon from "@/assets/images/cancelIcon.svg";
import MoveIcon from "@/assets/images/moveIcon.svg";
import ArrowQueueDown from "@/assets/images/arrowQueueDown.svg";
import ArrowQueueUp from "@/assets/images/arrowQueueUp.svg";
import { MediaQueue } from '@/contexts/queueContext';
import AppText from './AppText';

interface QueueItemProps {
    media: MediaQueue;
    setMediaList: Dispatch<SetStateAction<MediaQueue[]>>;
    index: number;
    currentIndex: number | null;
    setCurrentIndex: Dispatch<SetStateAction<number | null>>;
    previousIndex: number | null;
    setPreviousIndex: Dispatch<SetStateAction<number | null>>;
    listLength: number;
    moveQueueItem: (previousIndex: number, nextIndex: number) => void;
}

export default function QueueItem({
    media,
    setMediaList,
    index,
    currentIndex,
    setCurrentIndex,
    previousIndex,
    setPreviousIndex,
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
            activateAfterLongPress: 400,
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

        const handleMoveUp = () => {
            if (index > 0) {
                moveQueueItem(index, index - 1);
            }
        };

        const handleMoveDown = () => {
            if (index < listLength - 1) {
                moveQueueItem(index, index + 1);
            }
        };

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

        function formatAccessibleDuration(totalSeconds: number): string {
            const hours = Math.floor(totalSeconds / 3600);
            const minutes = Math.floor((totalSeconds % 3600) / 60);
            const seconds = Math.floor(totalSeconds % 60);
            const parts = [];

            if (hours > 0) {
                parts.push(`${hours} hours`);
            }
            if (minutes > 0) {
                parts.push(`${minutes} minutes`);
            }
            if (seconds > 0 || parts.length === 0) {
                parts.push(`${seconds} seconds`);
            }
            return parts.join(' and ');
        }

        return (
            <GestureDetector gesture={panGesture}>
                <Animated.View 
                    style={[
                        styles.card_container,
                        animatedStyle,
                        index === 0 && {backgroundColor: '#2B2D42'},
                    ]}
                >
                    <View style={styles.card_container_left}>
                        <Image
                            source={require('@/assets/images/icon.png')}
                            style={styles.image}
                            resizeMode="cover"
                        />
                        <View style={styles.card_text_container}>
                            <AppText 
                                style={[
                                    styles.card_title,
                                    index === 0 && {color: '#FFFFFF'},
                                ]}
                            >
                                {media.title}
                            </AppText>
                            <AppText 
                                style={[
                                    styles.card_time,
                                    index === 0 && {color: '#FFFFFF'},
                                ]}
                                accessibilityLabel={
                                    media.durationSeconds !== undefined
                                        ? formatAccessibleDuration(media.durationSeconds)
                                        : ''
                                }
                            >
                                {media.durationSeconds !== undefined ? formatDuration(media.durationSeconds) : ''}
                            </AppText>
                        </View>
                    </View>
                    <View style={styles.icons_container}>
                        <Pressable
                            style={styles.icon_button}
                            onPress={handleMoveUp}
                            accessible
                            accessibilityRole="button"
                            accessibilityLabel="Move up"
                            accessibilityHint="Move media one position up"
                        >
                            <ArrowQueueUp 
                                width={25} 
                                height={25} 
                                color={'#FFFFFF'}
                            />
                        </Pressable>
                        <Pressable
                            style={styles.icon_button}
                            onPress={handleMoveDown}
                            accessible
                            accessibilityRole="button"
                            accessibilityLabel="Move down"
                            accessibilityHint="Move media one position down"
                        >
                            <ArrowQueueDown 
                                width={25} 
                                height={25} 
                                color={'#FFFFFF'}
                            />
                        </Pressable>
                        <Pressable
                            style={styles.icon_button}
                            onPress={() => setMediaList((previous) => 
                                previous.filter((currentMedia) => !compareMedias(currentMedia, media))
                            )}
                            accessible
                            accessibilityRole="button"
                            accessibilityLabel={`Remove ${media.title} from queue`}
                            accessibilityHint="Remove this media from the queue"
                        >
                            <CancelIcon 
                                width={25} 
                                height={25} 
                                color={'#FFFFFF'}
                            />
                        </Pressable>
                    </View>
                </Animated.View>
            </GestureDetector>
        )
}

const styles = StyleSheet.create({
    card_container: {
        backgroundColor: '#606594',
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        borderRadius: 8,
        padding: 10,
    },
    icons_container: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    icon_button: {
        width: 48,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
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
        color: '#FFFFFF',
        flexWrap: 'wrap',
    },
    card_time: {
        fontSize: 13,
        fontFamily: 'inter',
        color: '#FFFFFF'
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