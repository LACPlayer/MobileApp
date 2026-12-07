import { View, Text, StyleSheet, Image, Pressable, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '@/components/button';
import { useState } from 'react';
import { useMediaCenter } from '@/hooks/useMediaCenter';
import PauseIcon from "@/assets/images/pauseIcon.svg";
import PlayIcon from "@/assets/images/playIcon.svg";
import Slider from '@react-native-community/slider';
import ArrowUpIcon from "@/assets/images/arrowUpIcon.svg";
import ArrowDownIcon from "@/assets/images/arrowDownIcon.svg";
import ArrowLeftIcon from "@/assets/images/arrowLeftIcon.svg";
import ArrowRightIcon from "@/assets/images/arrowRightIcon.svg";
import CancelIcon from "@/assets/images/cancelIcon.svg";
import * as Haptics from 'expo-haptics';

export default function Remote() {
    const [play, setPlay] = useState(false);
    const [subtitleSelected, setSubTitles] = useState("Off");
    const [audioSelected, setAudio] = useState("English");
    const [progress, setProgress] = useState(0);
    const [volume, setVolume] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { center, setCenter } = useMediaCenter();

    const lightHaptic = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)
            .catch(() => {});
    };

    const mediumHaptic = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
            .catch(() => {});
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.top_container}>
                <Text style={styles.top_container_text}>{center?.name} · Connected</Text>
                <View style={styles.top_container_body}>
                    <Text style={styles.top_container_body_title}>Blue Hours</Text>
                    <Image
                        source={require('@/assets/images/icon.png')}
                        style={styles.image}
                        resizeMode="cover"
                    />
                    <View>
                        <Slider
                            style={{ width: '100%', height: 40 }}
                            minimumValue={0}
                            maximumValue={100}
                            value={progress}
                            minimumTrackTintColor="#2B2D42"
                            maximumTrackTintColor="#A4A5B4"
                            thumbTintColor="#2B2D42"
                            onValueChange={(value) => setProgress(value)}
                            onSlidingComplete={(value) => {
                                lightHaptic()
                                console.log(value);
                            }}
                        />
                        <View style={{flexDirection: 'row', justifyContent: 'space-between',}}>
                            <Text>2:14 + {progress}</Text>
                            <Text>4:32</Text>
                        </View>
                    </View>
                    <View style={styles.top_container_buttons}>
                        <Pressable 
                            onPress={() => {
                                lightHaptic();
                                console.log('-15');
                            }}
                            style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
                        >
                            {({ pressed }) => (
                                <Text style={[
                                    styles.button_backward,
                                    { color: pressed ? '#8D99AE' : '#2B2D42' }
                                ]}>
                                    -15
                                </Text>
                            )}
                        </Pressable>
                        <Pressable 
                            onPress={() => {
                                lightHaptic();
                                console.log('<');
                            }}
                            style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
                        >
                            {({ pressed }) => (
                                <Text style={[
                                    styles.button_next,
                                    { color: pressed ? '#8D99AE' : '#2B2D42' }
                                ]}>
                                    {"<"}
                                </Text>
                            )}
                        </Pressable>
                        <Pressable 
                            onPress={() => {
                                lightHaptic();
                                setPlay(!play)
                            }}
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
                            style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
                        >
                            {({ pressed }) => (
                                <Text style={[
                                    styles.button_next,
                                    { color: pressed ? '#8D99AE' : '#2B2D42' }
                                ]}>
                                    {">"}
                                </Text>
                            )}
                        </Pressable>
                        <Pressable 
                            onPress={() => {
                                lightHaptic();
                                console.log('+15');
                            }}
                            style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
                        >
                            {({ pressed }) => (
                                <Text style={[
                                    styles.button_backward,
                                    { color: pressed ? '#8D99AE' : '#2B2D42' }
                                ]}>
                                    +15
                                </Text>
                            )}
                        </Pressable>
                    </View>
                </View>
            </View>
            <Text style={styles.navigate_text}>
                Navigate media center
            </Text>
            <View style={styles.navigation_pad}>
                <View style={styles.navigation_row}>
                    <View style={styles.empty_button} />
                    <Pressable
                        style={({ pressed }) => [
                            styles.button_arrows,
                            pressed && { backgroundColor: '#8D99AE' }
                        ]}
                        onPress={() => {
                            lightHaptic();
                            console.log('Up');
                        }}
                    >
                        <ArrowUpIcon width={32} height={32} color="#2B2D42" />
                    </Pressable>
                    <View style={styles.empty_button} />
                </View>
                <View style={styles.navigation_row}>
                    <Pressable
                        style={({ pressed }) => [
                            styles.button_arrows,
                            pressed && { backgroundColor: '#8D99AE' }
                        ]}
                        onPress={() => {
                            lightHaptic();
                            console.log('Left');
                        }}
                    >
                        <ArrowLeftIcon width={32} height={32} color="#2B2D42" />
                    </Pressable>
                    <Pressable
                        style={({ pressed }) => [
                            styles.button_ok,
                            pressed && { backgroundColor: '#5C6378' }
                        ]}
                        onPress={() => {
                            mediumHaptic();
                            console.log('OK');
                        }}
                    >
                        <Text style={styles.button_ok_text}>OK</Text>
                    </Pressable>
                    <Pressable
                        style={({ pressed }) => [
                            styles.button_arrows,
                            pressed && { backgroundColor: '#8D99AE' }
                        ]}
                        onPress={() => {
                            lightHaptic();
                            console.log('Right');
                        }}
                    >
                        <ArrowRightIcon width={32} height={32} color="#2B2D42" />
                    </Pressable>
                </View>
                <View style={styles.navigation_row}>
                    <View style={styles.empty_button} />
                    <Pressable
                        style={({ pressed }) => [
                            styles.button_arrows,
                            pressed && { backgroundColor: '#8D99AE' }
                        ]}
                        onPress={() => {
                            lightHaptic();
                            console.log('Down');
                        }}
                    >
                        <ArrowDownIcon width={32} height={32} color="#2B2D42" />
                    </Pressable>
                    <View style={styles.empty_button} />
                </View>
            </View>
            <View style={{gap: 10, marginTop: -15,}}>
                <View style={{flexDirection: 'row', justifyContent: 'space-between', width: '80%'}}>
                    <Text style={styles.volume_text}>Volume</Text>
                    <Text style={styles.volume_text}>{Math.trunc(volume)}%</Text>
                </View>
                <View style={styles.volume_slider}>
                    <Text style={styles.volume_control}>-</Text>
                    <Slider
                            style={{ width: 190, height: 40 }}
                            minimumValue={0}
                            maximumValue={100}
                            value={volume}
                            minimumTrackTintColor="#2B2D42"
                            maximumTrackTintColor="#A4A5B4"
                            thumbTintColor="#2B2D42"
                            onValueChange={(value) => setVolume(value)}
                            onSlidingComplete={(value) => {
                                lightHaptic();
                                console.log(value);
                            }}
                        />
                    <Text style={styles.volume_control}>+</Text>
                </View>
            </View>
            <View style={{flexDirection: 'row', justifyContent: 'space-between', width: '90%',}}>
                <CustomButton
                    type='primary'
                    width={158}
                    height={48}
                    fontSize={14}
                    text={"Subtitles: " + subtitleSelected} 
                    onPress={() => {
                        lightHaptic();
                        setIsModalOpen(true);
                    }}
                />
                <CustomButton
                    type='primary'
                    width={158}
                    height={48}
                    fontSize={14}
                    text={"Audio: " + audioSelected} 
                    onPress={() => {
                        lightHaptic();
                        setIsModalOpen(true);
                    }}
                />
            </View>
            <Modal
                visible={isModalOpen}
                transparent
                animationType="fade"
                onRequestClose={() => {
                    lightHaptic();
                    setIsModalOpen(false);
                }}
            >
                <View style={styles.overlay}>
                    <Pressable
                        style={StyleSheet.absoluteFill}
                        onPress={() => {
                            lightHaptic();
                            setIsModalOpen(false);
                        }}
                    />
                    <View style={styles.modal_container}>
                        <View style={styles.modal_header}>
                            <Pressable
                                onPress={() => {
                                    lightHaptic();
                                    setIsModalOpen(false);
                                }}
                                accessible={true}
                                accessibilityRole="button"
                                accessibilityLabel="Close"
                                accessibilityHint="Closes the selection window"
                                style={styles.close_button}
                            >
                                <CancelIcon width={24} height={24} />
                            </Pressable>
                        </View>
                        <View style={styles.modal_content}>
                            <View style={{gap: 20}}>
                                <Text style={styles.top_container_body_title}>Subtitles</Text>
                                <View style={{gap: 10,}}>
                                    {["Off", "French", "English"].map((subtitle) => (
                                        <Pressable 
                                            onPress={() => {
                                                lightHaptic();
                                                setSubTitles(subtitle);
                                            }}
                                            style={() => [
                                                styles.modal_select,
                                                subtitleSelected === subtitle && { backgroundColor: '#5C6378'}
                                            ]}
                                        >
                                            <Text 
                                                style={[
                                                    styles.modal_text,
                                                    subtitleSelected === subtitle && { color: '#f3f3f3'}
                                                ]}
                                            >
                                                {subtitle}
                                            </Text>
                                        </Pressable>
                                    ))}
                                </View>
                            </View>
                            <View style={{gap: 20}}>
                                <Text style={styles.top_container_body_title}>Audio</Text>
                                <View style={{gap: 10}}>
                                    {["English", "French", "Spanish"].map((audio) => (
                                        <Pressable
                                            onPress={() => {
                                                lightHaptic();
                                                setAudio(audio);
                                            }}
                                            style={() => [
                                                styles.modal_select,
                                                audioSelected === audio && { backgroundColor: '#5C6378'}
                                            ]}
                                        >
                                            <Text
                                                style={[
                                                    styles.modal_text,
                                                    audioSelected === audio && { color: '#f3f3f3'}
                                                ]}
                                            >
                                                {audio}
                                            </Text>
                                        </Pressable>
                                    ))}
                                </View>
                            </View>
                        </View>
                    </View>
                </View>
            </Modal>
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
    volume_text: {
        fontSize: 13,
        fontFamily: 'inter',
        color: '#5C6378',
    },
    volume_slider: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '80%',
        alignItems: 'center',
        borderRadius: 8,
        backgroundColor: 'rgba(164, 165, 180, 0.29)',
        paddingHorizontal: 20,
    },
    volume_control: {
        fontSize: 20,
        fontFamily: 'inter',
        color: '#2B2D42',
        fontWeight: '500',
    },
    navigation_pad: {
        alignItems: 'center',
        gap: 5,
    },
    navigation_row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 5,
    },
    button_arrows: {
        width: 65,
        height: 55,
        backgroundColor: '#A4A5B4',
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    empty_button: {
        width: 65,
        height: 55,
    },
    button_ok: {
        width: 65,
        height: 55,
        backgroundColor: '#2B2D42',
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    button_ok_text: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 15,
    },
    modal_container: {
        backgroundColor: '#f3f3f3',
        width: '80%',
        borderRadius: 8,
        padding: 25,
    },
    modal_text: {
        color: '#2B2D42',
        fontSize: 14,
        fontWeight: '600',
        textAlign: 'center',
    },
    modal_select: {
        width: 80,
        height: 40,
        borderRadius: 8,
        justifyContent: 'center',
    },
    modal_header: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        width: '100%',
        marginBottom: 10,
    },
    close_button: {
        width: 48,
        height: 48,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modal_content: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 20,
    },
});
