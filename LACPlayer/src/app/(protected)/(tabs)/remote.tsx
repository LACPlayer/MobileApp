import { View, StyleSheet, Pressable, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomButton from '@/components/button';
import { useState } from 'react';
import { useMediaCenter } from '@/hooks/useMediaCenter';
import { router, usePathname } from 'expo-router';
import ArrowUpIcon from "@/assets/images/arrowUpIcon.svg";
import ArrowDownIcon from "@/assets/images/arrowDownIcon.svg";
import ArrowLeftIcon from "@/assets/images/arrowLeftIcon.svg";
import ArrowRightIcon from "@/assets/images/arrowRightIcon.svg";
import CancelIcon from "@/assets/images/cancelIcon.svg";
import SettingsIcon from "@/assets/images/settingsIcon.svg";
import * as Haptics from 'expo-haptics';
import AppText from '@/components/appText';
import CustomSlider from '@/components/slider';

export default function Remote() {
    const [subtitleSelected, setSubTitles] = useState("Off");
    const [audioSelected, setAudio] = useState("English");
    const [volume, setVolume] = useState(0);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { center } = useMediaCenter();
    const pathname = usePathname();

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
            <View style={styles.header}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <View>
                        <AppText style={styles.title}>Remote</AppText>
                        <AppText style={styles.light_text}>
                            {center?.name} · Connected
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
            <View style={styles.controls_container}>
                <AppText style={styles.navigate_text}>
                    Navigate media center
                </AppText>
                <View style={styles.navigation_pad}>
                    <View style={styles.navigation_row}>
                        <View style={styles.empty_button} />
                        <Pressable
                            style={({ pressed }) => [
                                styles.button_arrows,
                                pressed && { backgroundColor: '#8D99AE' }
                            ]}
                            accessible
                            accessibilityRole="button"
                            accessibilityLabel="Navigate up"
                            onPress={() => {
                                lightHaptic();
                                console.log('Up');
                            }}
                        >
                            <ArrowUpIcon width={32} height={32} color="#FFFFFF" />
                        </Pressable>
                        <View style={styles.empty_button} />
                    </View>
                    <View style={styles.navigation_row}>
                        <Pressable
                            style={({ pressed }) => [
                                styles.button_arrows,
                                pressed && { backgroundColor: '#8D99AE' }
                            ]}
                            accessible
                            accessibilityRole="button"
                            accessibilityLabel="Navigate left"
                            onPress={() => {
                                lightHaptic();
                                console.log('Left');
                            }}
                        >
                            <ArrowLeftIcon width={32} height={32} color="#FFFFFF" />
                        </Pressable>
                        <Pressable
                            style={({ pressed }) => [
                                styles.button_ok,
                                pressed && { backgroundColor: '#5C6378' }
                            ]}
                            accessible
                            accessibilityRole="button"
                            accessibilityLabel="Validate"
                            onPress={() => {
                                mediumHaptic();
                                console.log('OK');
                            }}
                        >
                            <AppText style={styles.button_ok_text}>OK</AppText>
                        </Pressable>
                        <Pressable
                            style={({ pressed }) => [
                                styles.button_arrows,
                                pressed && { backgroundColor: '#8D99AE' }
                            ]}
                            accessible
                            accessibilityRole="button"
                            accessibilityLabel="Navigate right"
                            onPress={() => {
                                lightHaptic();
                                console.log('Right');
                            }}
                        >
                            <ArrowRightIcon width={32} height={32} color="#FFFFFF" />
                        </Pressable>
                    </View>
                    <View style={styles.navigation_row}>
                        <View style={styles.empty_button} />
                        <Pressable
                            style={({ pressed }) => [
                                styles.button_arrows,
                                pressed && { backgroundColor: '#8D99AE' }
                            ]}
                            accessible
                            accessibilityRole="button"
                            accessibilityLabel="Navigate down"
                            onPress={() => {
                                lightHaptic();
                                console.log('Down');
                            }}
                        >
                            <ArrowDownIcon width={32} height={32} color="#FFFFFF" />
                        </Pressable>
                        <View style={styles.empty_button} />
                    </View>
                </View>
                <View style={styles.volume_container}>
                    <View style={styles.volume_labels}>
                        <AppText style={styles.volume_text}>Volume</AppText>
                        <AppText style={styles.volume_text}>{Math.trunc(volume)}%</AppText>
                    </View>
                    <View style={styles.volume_slider}>
                        <AppText style={styles.volume_control}>-</AppText>
                        <CustomSlider
                            value={volume}
                            onValueChange={setVolume}
                            style={{ flex: 1 }}
                            bckColor='#DCE5F2'
                            label='Volume'
                        />
                        <AppText style={styles.volume_control}>+</AppText>
                    </View>
                </View>
                <View style={styles.audio_buttons}>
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
                        accessible={false}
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
                                <CancelIcon width={24} height={24} color={'#2B2D42'} />
                            </Pressable>
                        </View>
                        <View style={styles.modal_content}>
                            <View style={{gap: 20}}>
                                <AppText style={styles.top_container_body_title}>Subtitles</AppText>
                                <View style={{gap: 10,}}>
                                    {["Off", "French", "English"].map((subtitle) => (
                                        <Pressable
                                            key={subtitle}
                                            onPress={() => {
                                                lightHaptic();
                                                setSubTitles(subtitle);
                                            }}
                                            accessibilityRole="button"
                                            accessibilityState={{
                                                selected: subtitleSelected === subtitle,
                                            }}
                                            style={() => [
                                                styles.modal_select,
                                                subtitleSelected === subtitle && { backgroundColor: '#5C6378'}
                                            ]}
                                        >
                                            <AppText 
                                                style={[
                                                    styles.modal_text,
                                                    subtitleSelected === subtitle && { color: '#f3f3f3'}
                                                ]}
                                            >
                                                {subtitle}
                                            </AppText>
                                        </Pressable>
                                    ))}
                                </View>
                            </View>
                            <View style={{gap: 20}}>
                                <AppText style={styles.top_container_body_title}>Audio</AppText>
                                <View style={{gap: 10}}>
                                    {["English", "French", "Spanish"].map((audio) => (
                                        <Pressable
                                            key={audio}
                                            onPress={() => {
                                                lightHaptic();
                                                setAudio(audio);
                                            }}
                                            accessibilityRole="button"
                                            accessibilityState={{
                                                selected: audioSelected === audio,
                                            }}
                                            style={() => [
                                                styles.modal_select,
                                                audioSelected === audio && { backgroundColor: '#5C6378'}
                                            ]}
                                        >
                                            <AppText
                                                style={[
                                                    styles.modal_text,
                                                    audioSelected === audio && { color: '#f3f3f3'}
                                                ]}
                                            >
                                                {audio}
                                            </AppText>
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
        backgroundColor: '#f5f5f5',
        padding: 30,
    },
    header: {
        width: '100%',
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
    top_container_body_title: {
        fontSize: 18,
        fontFamily: 'inter',
        color: '#2B2D42',
        textAlign: 'center',
        fontWeight: '600',
    },
    button_backward: {
        fontSize: 15,
        fontFamily: 'inter',
        color: '#2B2D42',
        fontWeight: '500',
    },
    controls_container: {
        flex: 1,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 25,
    },
    navigate_text: {
        fontSize: 15,
        fontFamily: 'inter',
        color: '#5C6378',
        textAlign: 'center',
        marginBottom: 30,
    },
    volume_text: {
        fontSize: 13,
        fontFamily: 'inter',
        color: '#5C6378',
    },
    volume_container: {
        width: '100%',
        gap: 10,
    },
    volume_labels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
    },
    volume_slider: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        gap: 20,
        borderRadius: 8,
        backgroundColor: '#606594',
        paddingHorizontal: 20,
        height: 48,
    },
    volume_control: {
        fontSize: 20,
        fontFamily: 'inter',
        color: '#FFFFFF',
        fontWeight: '500',
    },
    navigation_pad: {
        width: '100%',
        alignItems: 'center',
        gap: 5,
    },
    navigation_row: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 5,
    },
    button_arrows: {
        width: 65,
        height: 55,
        backgroundColor: '#606594',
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
    audio_buttons: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 10,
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
        minHeight: 48,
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
    icon_button: {
        width: 48,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
