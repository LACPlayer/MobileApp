import { View, Text, StyleSheet, Pressable, Image, TextInput, TouchableWithoutFeedback, KeyboardAvoidingView, Keyboard, Platform } from 'react-native';
import { router } from 'expo-router';
import { useState, useRef } from 'react';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function Pairing_Code() {
    const [text, onChangeText] = useState('Useless Text');
    const [permission, requestPermission] = useCameraPermissions();
    const [showScanner, setShowScanner] = useState(false);
    const [scanned, setScanned] = useState(false);
    const scanLock = useRef(false);

    const openScanner = async () => {
        if (!permission?.granted) {
            const result = await requestPermission();

            if (!result.granted) return;
        }
        scanLock.current = false;
        setScanned(false);
        setShowScanner(true);
    };
    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <KeyboardAvoidingView
                style={{ flex: 1, backgroundColor: '#f5f5f5' }} 
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <View style={styles.container}>
                    {showScanner ? (
                        <>
                            <Text style={styles.title}>
                                Scanner le QR code
                            </Text>
                            <CameraView
                                style={styles.camera}
                                facing="back"
                                barcodeScannerSettings={{
                                    barcodeTypes: ['qr'],
                                }}
                                onBarcodeScanned={({ data }) => {
                                if (scanLock.current) return;
                                    scanLock.current = true;
                                    setScanned(true);
                                    console.log('QR Code :', data);
                                    setShowScanner(false);
                                    router.push('/library');
                                }}
                            />
                            <Pressable
                                style={styles.button}
                                onPress={() => setShowScanner(false)}
                            >
                                <Text style={styles.buttonText}>Annuler</Text>
                            </Pressable>
                        </>
                    ) : (
                        <>
                            <Image
                                source={require('@/assets/images/favicon.png')}
                                style={styles.logo}
                            />
                            <Text style={styles.title}>
                                Connecte-toi à un média center
                            </Text>
                            <View style={styles.buttons_container}>
                                <Pressable
                                    style={styles.button}
                                    onPress={openScanner}
                                >
                                    <Text style={styles.buttonText}>
                                        Scanner le QR code
                                    </Text>
                                </Pressable>
                            </View>
                            <Text style={{
                                fontSize: 14,
                                color: '#000000',
                                textAlign: 'center',
                                paddingVertical: 8
                            }}>
                                Ou :
                            </Text>
                            <TextInput
                                style={styles.input}
                                onChangeText={onChangeText}
                                value={text}
                                placeholder="Mettre le code"
                            />

                            <View style={styles.buttons_container}>
                                <Pressable
                                    style={styles.button}
                                    onPress={() => router.push('/library')}
                                >
                                    <Text style={styles.buttonText}>
                                        Valider le code
                                    </Text>
                                </Pressable>
                            </View>
                        </>
                    )}
                </View>
            </KeyboardAvoidingView>
        </TouchableWithoutFeedback>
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
    },
    input: {
        borderBlockColor: '#0e0101',
        borderWidth: 1,
        width: 150,
        marginTop: 10,
        padding: 4,
    },
    camera: {
        width: '100%',
        height: 350,
        borderRadius: 15,
        overflow: 'hidden',
    },
});
