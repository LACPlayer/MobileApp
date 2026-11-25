import { View, Text, StyleSheet, Image, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import CancelIcon from "@/assets/images/cancelIcon.svg";
import MoveIcon from "@/assets/images/moveIcon.svg";

const mediaList = [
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
    ];

export default function Queue() {
    const [mediaSelected, setMediaSelected] = useState(mediaList[0]);

    function checkFirstPlace(media1, media2) {
        return media1.title === media2.title && media1.time === media2.time;
    }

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
                    <View 
                        key={media.title} 
                        style={[
                            styles.card_container,
                            checkFirstPlace(media, mediaList[0]) && {backgroundColor: '#2B2D42'},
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
                                        checkFirstPlace(media, mediaList[0]) && {color: '#FFFFFF'},
                                    ]}
                                >
                                    {media.title}
                                </Text>
                                <Text 
                                    style={[
                                        styles.card_time,
                                        checkFirstPlace(media, mediaList[0]) && {color: '#FFFFFF'},
                                    ]}
                                >
                                    {media.time}
                                </Text>
                            </View>
                        </View>
                        <View style={styles.icons_container}>
                            <Pressable>
                                <MoveIcon 
                                    width={25} 
                                    height={25} 
                                    color={checkFirstPlace(media, mediaList[0]) ? '#FFFFFF' : '#2B2D42'}
                                />
                            </Pressable>
                            <Pressable>
                                <CancelIcon 
                                    width={25} 
                                    height={25} 
                                    color={checkFirstPlace(media, mediaList[0]) ? '#FFFFFF' : '#2B2D42'}
                                />
                            </Pressable>
                        </View>
                    </View>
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
    image: {
        width: 56,
        height: 56,
        borderRadius: 5,
    },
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
    }
});
