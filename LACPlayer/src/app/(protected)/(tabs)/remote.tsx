import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '@/components/button';
import { useState } from 'react';
import PauseIcon from "@/assets/images/pauseIcon.svg";
import PlayIcon from "@/assets/images/playIcon.svg";

export default function Remote() {
    const [play, setPlay] = useState(false);
    const [subTitles, setSubTitles] = useState(false);

    function handleSubTitles() {
        if (subTitles) {
            return "Subtitles: On"
        } else {
            return "Subtitles: Off"
        }
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.top_container}>
                <Text style={styles.top_container_text}>Living room · Connected</Text>
                <View style={styles.top_container_body}>
                    <Text style={styles.top_container_body_title}>Blue Hours</Text>
                    <Image
                        source={require('@/assets/images/icon.png')}
                        style={styles.image}
                        resizeMode="cover"
                    />
                    <View>
                        <Text>barre de progression</Text>
                    </View>
                    <View style={styles.top_container_buttons}>
                        <Pressable onPress={() => console.log('Pressed')}>
                            <Text style={styles.button_backward}>-15</Text>
                        </Pressable>
                        <Pressable onPress={() => console.log('Pressed')}>
                            <Text style={styles.button_next}>{'<'}</Text>
                        </Pressable>
                        <Pressable 
                            onPress={() => setPlay(!play)}
                            style={styles.button_pause}
                        >
                            {play ? (
                                <PlayIcon width={24} height={24} color={'#FFFFFF'}/>
                            ): (
                                <PauseIcon width={24} height={24} color={'#FFFFFF'}/>
                            )
                            }
                        </Pressable>
                        <Pressable onPress={() => console.log('Pressed')}>
                            <Text style={styles.button_next}>{'>'}</Text>
                        </Pressable>
                        <Pressable onPress={() => console.log('Pressed')}>
                            <Text style={styles.button_backward}>+15</Text>
                        </Pressable>
                    </View>
                </View>
            </View>
            <Text style={styles.navigate_text}>
                Navigate media center
            </Text>
            <View>
                <Text>Boutons de navigation</Text>
                <View>
                    <Text>ligne du milieu avec bouton left, ok, right</Text>
                </View>
            </View>
            <View>
                <Text>Volume</Text>
            </View>
            <View style={{flexDirection: 'row', justifyContent: 'space-between', width: '90%',}}>
                <CustomButton
                    type='primary'
                    width={158}
                    text={handleSubTitles()} 
                    onPress={() => setSubTitles(!subTitles)}
                />
                <CustomButton
                    type='primary'
                    width={158}
                    text={"Audio: English"} 
                    onPress={() => console.log("Ajouter fonction")}
                />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        gap: 20,
    },
    top_container: {
        backgroundColor: 'rgba(164, 165, 180, 0.29)',
        height: 297,
        width: '90%',
        borderRadius: 12,
        paddingHorizontal: 20,
        paddingVertical: 12,
    },
    top_container_text: {
        fontSize: 12,
        fontFamily: 'inter',
        color: '#5C6378',
        marginBottom: 5,
    },
    top_container_body: {
        marginTop: 5,
        gap: 10,
    },
    image: {
        width: '100%',
        height: 117,
        borderRadius: 6,
    },
    top_container_body_title: {
        fontSize: 18,
        fontFamily: 'inter',
        color: '#2B2D42',
        textAlign: 'center',
        fontWeight: '600',
    },
    top_container_buttons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    button_backward: {
        fontSize: 15,
        fontFamily: 'inter',
        color: '#2B2D42',
        fontWeight: '500',
    },
    button_next: {
        fontSize: 36,
        fontFamily: 'inter',
        color: '#2B2D42',
        fontWeight: '500',
    },
    button_pause: {
        borderRadius: 30,
        backgroundColor: '#2B2D42',
        width: 60,
        height: 60,
        justifyContent: 'center',
        alignItems: 'center',
    },
    navigate_text: {
        fontSize: 15,
        fontFamily: 'inter',
        color: '#5C6378',
    },
});
