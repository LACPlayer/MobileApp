import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import { Dispatch, SetStateAction } from 'react';
import CancelIcon from "@/assets/images/cancelIcon.svg";
import MoveIcon from "@/assets/images/moveIcon.svg";

interface QueueItemProps {
    media: {title: string, time: string};
    firstItem: {title: string, time: string};
    setMediaList: Dispatch<SetStateAction<{ title: string; time: string }[]>>;
}

export default function QueueItem({
    media,
    firstItem,
    setMediaList,
    }: QueueItemProps) {

    function compareMedias(media1, media2) {
        return media1.title === media2.title && media1.time === media2.time;
    }

    const panGesture = usePanGesture({
        onUpdate: (event) => {
            console.log(event.translationX);
            console.log(event.translationY);
        }
    })

    return (
        <View 
            style={[
                styles.card_container,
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
                        {media.time}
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
        </View>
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
    },
    card_title: {
        fontSize: 16,
        fontFamily: 'inter',
        color: '#2B2D42'
    },
    card_time: {
        fontSize: 13,
        fontFamily: 'inter',
        color: '#5C6378'
    },
    card_text_container: {
        gap: 10,
    },
    image: {
        width: 56,
        height: 56,
        borderRadius: 5,
    },
})