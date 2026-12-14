import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useMediaCenter } from '@/hooks/useMediaCenter';
import { router, usePathname } from 'expo-router';
import PauseIcon from "@/assets/images/pauseIcon.svg";
import PlayIcon from "@/assets/images/playIcon.svg";
import SettingsIcon from "@/assets/images/settingsIcon.svg";
import * as Haptics from 'expo-haptics';
import AppText from '@/components/AppText';
import CustomSlider from '@/components/slider';

export default function Live() {
    const [play, setPlay] = useState(false);
    const [progress, setProgress] = useState(0);
    const { center } = useMediaCenter();
    const pathname = usePathname();

    const lightHaptic = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
            .catch(() => {});
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.top_container}>
                <View style={styles.header}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                        <View>
                            <AppText style={styles.title}>Listen live</AppText>
                            <AppText style={styles.light_text}>{center?.name} · Connected</AppText>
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
                <View style={styles.top_container_body}>
                    <AppText style={styles.top_container_body_title}>Blue Hours</AppText>
                    <Image
                        source={require('@/assets/images/icon.png')}
                        style={styles.image}
                        resizeMode="cover"
                    />
                    <View style={{gap: 15, marginTop: 10,}}>
                        <CustomSlider
                            value={progress}
                            onValueChange={setProgress}
                            bckColor='#7486A8'
                            label='Listening progression'
                        />
                        <View style={{flexDirection: 'row', justifyContent: 'space-between',}}>
                            <AppText>2:14 + {progress}</AppText>
                            <AppText>4:32</AppText>
                        </View>
                    </View>
                    <View style={styles.top_container_buttons}>
                        <Pressable 
                            onPress={() => {
                                lightHaptic();
                                console.log('-15');
                            }}
                            accessible
                            accessibilityRole="button"
                            accessibilityLabel="Backwards 15 secondes"
                            style={({ pressed }) => [
                                styles.button_touch,
                                { opacity: pressed ? 0.7 : 1 },
                            ]}
                        >
                            {({ pressed }) => (
                                <AppText style={[
                                    styles.button_backward,
                                    { color: pressed ? '#8D99AE' : '#2B2D42' }
                                ]}>
                                    -15
                                </AppText>
                            )}
                        </Pressable>
                        <Pressable 
                            onPress={() => {
                                lightHaptic();
                                console.log('<');
                            }}
                            accessible
                            accessibilityRole="button"
                            accessibilityLabel="Previous media"
                            style={({ pressed }) => [
                                styles.button_touch,
                                { opacity: pressed ? 0.7 : 1 },
                            ]}
                        >
                            {({ pressed }) => (
                                <AppText style={[
                                    styles.button_next,
                                    { color: pressed ? '#8D99AE' : '#2B2D42' }
                                ]}>
                                    {"<"}
                                </AppText>
                            )}
                        </Pressable>
                        <Pressable 
                            onPress={() => {
                                lightHaptic();
                                setPlay(!play)
                            }}
                            accessible
                            accessibilityRole="button"
                            accessibilityLabel={play ? "Play" : "Pause"}
                            style={({ pressed }) => [
                                styles.button_pause,
                                pressed && { backgroundColor: '#8D99AE' }
                            ]}
                        >
                            {play ? (
                                <PlayIcon width={24} height={24} color={'#FFFFFF'}/>
                            ): (
                                <PauseIcon width={24} height={24} color={'#FFFFFF'}/>
                            )
                            }
                        </Pressable>
                        <Pressable 
                            onPress={() => {
                                lightHaptic();
                                console.log('>');
                            }}
                            accessible
                            accessibilityRole="button"
                            accessibilityLabel="Next media"
                            style={({ pressed }) => [
                                styles.button_touch,
                                { opacity: pressed ? 0.7 : 1 },
                            ]}
                        >
                            {({ pressed }) => (
                                <AppText style={[
                                    styles.button_next,
                                    { color: pressed ? '#8D99AE' : '#2B2D42' }
                                ]}>
                                    {">"}
                                </AppText>
                            )}
                        </Pressable>
                        <Pressable 
                            onPress={() => {
                                lightHaptic();
                                console.log('+15');
                            }}
                            accessible
                            accessibilityRole="button"
                            accessibilityLabel="Forward de 15 secondes"
                            style={({ pressed }) => [
                                styles.button_touch,
                                { opacity: pressed ? 0.7 : 1 },
                            ]}
                        >
                            {({ pressed }) => (
                                <AppText style={[
                                    styles.button_backward,
                                    { color: pressed ? '#8D99AE' : '#2B2D42' }
                                ]}>
                                    +15
                                </AppText>
                            )}
                        </Pressable>
                    </View>
                </View>
            </View>
            
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 30,
    },
    header: {
        marginBottom: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        fontFamily: 'bebas neue',
        color: '#2B2D42',
    },
    light_text: {
        fontSize: 14,
        fontFamily: 'inter',
        color: '#5C6378',
    },
    top_container: {
        width: '100%',
        borderRadius: 12,
    },
    top_container_text: {
        fontSize: 12,
        fontFamily: 'inter',
        color: '#5C6378',
        alignSelf: 'flex-start',
    },
    top_container_title: {
        fontSize: 28,
        fontFamily: 'inter',
        color: '#2B2D42',
        marginBottom: 5,
        alignSelf: 'flex-start',
        fontWeight: '500',
    },
    top_container_body: {
        marginTop: 5,
        gap: 10,
    },
    image: {
        width: '100%',
        height: 316,
        borderRadius: 6,
    },
    top_container_body_title: {
        fontSize: 24,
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
    button_touch: {
        minWidth: 48,
        minHeight: 48,
        justifyContent: 'center',
        alignItems: 'center',
    },
    icon_button: {
        width: 48,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
