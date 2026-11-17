import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { router } from 'expo-router';
import { MediaCenter } from '@/types/mediaCenter';
import { useState, useEffect } from 'react';
import { onDeviceFound, scanForDevices, stopScan } from '@/services/zeroConf';

export default function Pairing() {
    const [devices, setDevices] = useState<MediaCenter[]>([]);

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
            <Image
                source={require('@/assets/images/favicon.png')}
                style={styles.logo}/>
            <Text style={styles.title}>
                Connecte-toi à un média center 
            </Text>
            <Text 
                style={{fontSize: 14, color: '#000000', textAlign: 'center', paddingVertical: 8}}
            >
                Média centers disponibles (cliquer pour passer à l'appareillage):
            </Text>
            {["TV maison", "TV Appart"].map((tv) => (
                <Text key={tv}>{tv}</Text>
            ))}
            <View style={styles.buttons_container}>
                <Pressable
                    style={styles.button}
                    onPress={() => router.push('/pairing-code')}
                >
                    <Text style={styles.buttonText}>
                        Se connecter au média center
                    </Text>
                </Pressable>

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
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 12,
        color: '#983ad6'
    },
    logo: {
        marginBottom: 40,
        width: 80,
        height: 80,
    },
    button: {
        backgroundColor: '#d4ccda',
        borderRadius: 10,
        alignItems: 'center',
        margin: 15,
        padding: 6,
    },
    buttonText: {
        color: '#983ad6',
        fontSize: 18,
        padding: 8,
    },
    buttons_container: {
        margin: 12,
    }
});
