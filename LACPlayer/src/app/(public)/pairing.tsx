import { View, Text, StyleSheet, Pressable, Image, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { MediaCenter } from '@/types/mediaCenter';
import { useState, useEffect } from 'react';
import { onDeviceFound, scanForDevices, stopScan } from '@/services/zeroConf';
import SerieIcon from "@/assets/images/serieIcon.svg";
import ArrowRightIcon from "@/assets/images/arrowRightIcon.svg";
import CustomButton from '@/components/button';
import { useMediaCenter } from '@/hooks/useMediaCenter';
import AppText from '@/components/AppText';

export default function Pairing() {
    const [devices, setDevices] = useState<MediaCenter[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [selectedDevice, setSelectedDevice] = useState<MediaCenter>();
    const { center, setCenter } = useMediaCenter();

    const tempCenters: MediaCenter[] = [
        {
            name: "Living Room",
            ip: "192.168.1.24",
            port: 8081,
        },
        {
            name: "Bedroom",
            ip: "192.168.1.38",
            port: 8081,
        }
    ]

    function handleSelectedDevice(center: MediaCenter) {
        setSelectedDevice(center);
        setCenter(center);
        router.push({
            pathname: '/pairing-code',
            params: {
                center: JSON.stringify(center),
            },
        });
    }

    async function handleSearchAgain() {
        setIsSearching(true);
        try {
            setDevices([]);
            stopScan();
            await scanForDevices();
        } catch (error) {
            console.log("error when searching for media centers: ", error);
        } finally {
            setIsSearching(false);
        }
    }

    function getDevices(newDevice: MediaCenter) {
        setDevices(previousDevices => [...previousDevices, newDevice])
    }

    useEffect(() => {
        const unsubscribe = onDeviceFound(getDevices);
        scanForDevices();

        return () => {
            unsubscribe();
            stopScan();
        };
    }, []);

    return (
        <View style={styles.container}>
            <View style={styles.text_container}>
                <AppText style={styles.title}>
                    Connect your media center
                </AppText>
                <AppText style={[styles.sub_text, { marginTop: -10 }]}>
                    Keep both devices on the same Wi-Fi
                </AppText>
                <AppText style={styles.sub_text_second}>
                    Available media centers:
                </AppText>
                {tempCenters.length > 0 ? (
                    tempCenters.map((center) => (
                        <Pressable 
                            style={({ pressed }) => [
                                styles.center_card,
                                pressed && { opacity: 0.7 }
                            ]}
                            key={center.name}
                            onPress={() => handleSelectedDevice(center)}
                        >
                            <View style={styles.center_card_left}>
                                <SerieIcon width={28} height={28} color={'#000000'} />
                                <View style={styles.center_card_text}>
                                    <AppText style={styles.center_card_title}>{center.name}</AppText>
                                    <AppText style={styles.center_card_address}>{center.ip}</AppText>
                                </View>
                            </View>
                            <ArrowRightIcon width={28} height={28} />
                        </Pressable>
                    ))
                ) : (
                    <AppText style={styles.text_not_found}>
                        No media centers found
                    </AppText>
                )}
                {tempCenters.length > 0 ? (
                    <AppText style={styles.sub_text}>
                        {tempCenters.length + ' devices found on your network'}
                    </AppText>
                ) : (
                    <AppText style={styles.sub_text}>
                        Connect to the same Wi-Fi and make sure
                        your media center is switched on.
                    </AppText>
                )}
            </View>
            <View style={styles.button_container}>
                { isSearching ? (
                    <ActivityIndicator size="large"/>
                ) : (
                    <CustomButton text='Search again' onPress={handleSearchAgain} width={290}/>
                )}
                <AppText style={styles.text_button}>
                    Not seeing your media center?
                    Check Wi-Fi and try searching again.
                </AppText>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        padding: 50,
        gap: 40,
    },
    text_container: {
        justifyContent: 'flex-start',
        gap: 25,
    },
    title: {
        fontSize: 38,
        fontWeight: 'bold',
        fontFamily: 'bebas neue',
        color: '#2B2D42'
    },
    sub_text: {
        fontSize: 14,
        fontFamily: 'inter',
        color: '#5C6378',
        lineHeight: 20,
    },
    sub_text_second: {
        fontSize: 17,
        fontFamily: 'inter',
        color: '#2B2D42',
        fontWeight: '800',
        marginTop: 20,
    },
    text_not_found: {
        fontSize: 20,
        fontFamily: 'inter',
        color: '#2B2D42',
    },
    center_card: {
        borderRadius: 8,
        backgroundColor: '#E6E6E6',
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        height: 57,
        paddingHorizontal: 15,
    },
    center_card_left: {
        flexDirection: "row",
        alignItems: "center",
        gap: 15,
    },
    center_card_text: {
        flexDirection: "column",
        gap: 8,
    },
    center_card_title: {
        fontSize: 15,
        color: "#2B2D42",
        fontFamily: 'inter',
    },
    center_card_address: {
        fontSize: 12,
        fontFamily: 'inter',
        color: "#5C6378",
    },
    button_container: {
        justifyContent: 'flex-start',
        gap: 20,
    },
    text_button: {
        fontSize: 13,
        fontFamily: 'inter',
        color: '#5C6378'
    }
});
