import { View, Text, StyleSheet, Pressable, TouchableWithoutFeedback, KeyboardAvoidingView, Keyboard, Platform } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useState, useRef } from 'react';
import { CameraView, useCameraPermissions } from 'expo-camera';
import SerieIcon from "@/assets/images/serieIcon.svg";
import CustomButton from '@/components/button';
import CustomInputText from '@/components/inputText';
import { MediaCenter } from '@/types/mediaCenter';
import { useMediaCenter } from '@/hooks/useMediaCenter';
import { addDevice } from '@/services/desktop-pairing';

export default function Pairing_Code() {
    const [code, setCode] = useState<string>('');
    const [permission, requestPermission] = useCameraPermissions();
    const [showScanner, setShowScanner] = useState(false);
    const [isPairing, setIsPairing] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const scanLock = useRef(false);
    const { center } = useLocalSearchParams<{ center: string }>();
    const selectedCenter: MediaCenter = JSON.parse(center);
    const { setCenter } = useMediaCenter();

    const openScanner = async () => {
        if (!permission?.granted) {
            const result = await requestPermission();

            if (!result.granted) return;
        }
        scanLock.current = false;
        setShowScanner(true);
    };

    const handlePairing = async (invitationToken: string) => {
        if (!invitationToken.trim() || isPairing) return;

        setIsPairing(true);
        setError(null);
        try {
            const result = await addDevice(invitationToken.trim());

            if (result.code === 200 && result.authToken) {
                setCenter(selectedCenter);
                router.replace('/library');
            } else {
                setError("Invalid pairing code. Please try again.");
            }
        } catch (err) {
            console.error("Pairing error:", err);
            setError("Unable to pair with this media center.");
        } finally {
            setIsPairing(false);
        }
    };

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <KeyboardAvoidingView
                style={{ flex: 1, backgroundColor: '#f5f5f5' }} 
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                
                <View style={styles.container}>    
                    <View style={styles.text_container}>
                        <Pressable onPress={() => router.back()}>
                            <Text style={styles.back_button_text}>
                                ‹  Media centers
                            </Text>
                        </Pressable>
                        <Text style={styles.title}>
                            Pair with {selectedCenter.name}
                        </Text>
                        <Text style={styles.description}>
                            {"On your TV, open Settings → Pair device.\nScan its QR code or enter the pairing code."}
                        </Text>
                    </View>
                    {showScanner ? (
                        <>
                            <CameraView
                                style={styles.camera}
                                facing="back"
                                barcodeScannerSettings={{
                                    barcodeTypes: ['qr'],
                                }}
                                onBarcodeScanned={({ data }) => {
                                    if (scanLock.current) return;
                                    scanLock.current = true;
                                    setShowScanner(false);
                                    handlePairing(data);
                                }}
                            />
                            <CustomButton 
                                text='Cancel' 
                                onPress={() => setShowScanner(false)}
                                width={322}
                                type='tertiary'
                                style={{marginVertical: 20}}
                            />
                        </>
                    ) : (
                        <>
                            <View style={styles.qr_box}>
                                <SerieIcon width={48} height={48} color={'#f5f5f5'} />
                                <Text style={styles.qr_box_text}>
                                    Point your camera at the QR code on your TV
                                </Text>
                            </View>
                            <View style={{gap: 25, alignItems: 'center'}}>
                        <CustomButton 
                            text='Scan QR code' 
                            onPress={openScanner}
                            width={322}
                        />
                        <Text style={styles.description_code}>
                            or enter a pairing code
                        </Text>
                        <CustomInputText
                            value={code}
                            text='6-digit pairing code'
                            onChangeText={setCode}
                            placeholder='000 000'
                            width={322}
                        />
                        {error && (
                            <Text style={{ color: 'red', fontSize: 13 }}>
                                {error}
                            </Text>
                        )}
                        <CustomButton 
                            text={isPairing ? 'Pairing...' : 'Pair media center'}
                            onPress={() => handlePairing(code)}
                            width={322}
                        />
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
        padding: 30,
    },
    text_container: {
        justifyContent: 'flex-start',
        gap: 5,
        marginBottom: 40,
        width: '100%',
    },
    description: {
        fontSize: 15,
        fontFamily: 'inter',
        color: '#5C6378'
    },
    description_code: {
        fontSize: 15,
        fontFamily: 'inter',
        color: '#5C6378'
    },
    title: {
        fontSize: 34,
        fontWeight: 'bold',
        marginBottom: 12,
        fontFamily: 'bebas neue',
        color: '#2B2D42'
    },
    back_button_text: {
        fontSize: 15,
        fontWeight: '500',
        fontFamily: 'inter',
        color: '#2B2D42',
        marginTop: 10,
        marginBottom: 10,
    },
    qr_box: {
        borderRadius: 15,
        width: 228,
        height: 206,
        backgroundColor: '#2B2D42',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
        gap: 20,
    },
    qr_box_text: {
        fontSize: 15,
        fontFamily: 'inter',
        color: '#FFFFFF',
        textAlign: 'center',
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
