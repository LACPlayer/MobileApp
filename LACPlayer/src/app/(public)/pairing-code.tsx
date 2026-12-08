import { 
    View,
    StyleSheet,
    Pressable, 
    TouchableWithoutFeedback, 
    KeyboardAvoidingView, 
    Keyboard, 
    Platform, 
    ScrollView 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { useState, useRef } from 'react';
import { CameraView, useCameraPermissions } from 'expo-camera';
import SerieIcon from "@/assets/images/serieIcon.svg";
import CustomButton from '@/components/button';
import CustomInputText from '@/components/inputText';
import { MediaCenter } from '@/types/mediaCenter';
import { useTextContext } from '@/hooks/useTextSize';
import AppText from '@/components/AppText';

export default function Pairing_Code() {
    const [code, setCode] = useState<string>('');
    const [permission, requestPermission] = useCameraPermissions();
    const [showScanner, setShowScanner] = useState(false);
    const [scanned, setScanned] = useState(false);
    const scanLock = useRef(false);
    const { center } = useLocalSearchParams<{ center: string }>();
    const selectedCenter: MediaCenter = JSON.parse(center);
    const { size } = useTextContext();

    const openScanner = async () => {
        if (!permission?.granted) {
            const result = await requestPermission();

            if (!result.granted) return;
        }
        scanLock.current = false;
        setScanned(false);
        setShowScanner(true);
    };

    const content = (
        <>
            <View style={styles.text_container}>
                <Pressable 
                    onPress={() => router.back()}
                    accessible
                    accessibilityRole="button"
                    accessibilityLabel="Back to media centers"
                    accessibilityHint="Returns to the media center list"
                    style={{
                        minWidth: 48,
                        minHeight: 48,
                        justifyContent: 'center',
                    }}
                >
                    <AppText style={styles.back_button_text}>
                        ‹  Media centers
                    </AppText>
                </Pressable>
                <AppText style={styles.title}>
                    Pair with {selectedCenter.name}
                </AppText>
                <AppText style={styles.description}>
                    {"On your TV, open Settings → Pair device.\nScan its QR code or enter the pairing code."}
                </AppText>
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
                            setScanned(true);
                            console.log('QR Code :', data);
                            setShowScanner(false);
                            router.push('/library');
                        }}
                    />
                    <CustomButton 
                        text='Cancel' 
                        onPress={() => setShowScanner(false)}
                        width={322}
                        type='darkBlue'
                        style={{marginVertical: 20}}
                    />
                </>
            ) : (
                <>
                    <View style={styles.qr_box}>
                        <SerieIcon width={48} height={48} color={'#f5f5f5'} />
                        <AppText style={styles.qr_box_text}>
                            Point your camera at the QR code on your TV
                        </AppText>
                    </View>
                    <View style={{gap: 25, alignItems: 'center'}}>
                <CustomButton 
                    text='Scan QR code' 
                    onPress={openScanner}
                    width={322}
                />
                <AppText style={styles.description_code}>
                    or enter a pairing code
                </AppText>
                <CustomInputText
                    value={code}
                    text='6-digit pairing code'
                    onChangeText={setCode}
                    placeholder='000 000'
                    width={322}
                    accessibilityLabel="6-digit pairing code"
                    accessibilityHint="Enter the six-digit code displayed on your TV"
                />
                <CustomButton 
                    text='Pair media center' 
                    onPress={() => router.push('/library')}
                    width={322}
                />
            </View>
                </>
            )}
        </>
    )
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
                <KeyboardAvoidingView
                    style={{ flex: 1, backgroundColor: '#f5f5f5' }} 
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                >
                {size > 1 ? (
                    <ScrollView
                        contentContainerStyle={styles.container}
                        keyboardShouldPersistTaps="handled"
                        showsVerticalScrollIndicator={false}
                    >
                        {content}
                    </ScrollView>
                ) : (
                    <View style={styles.container}>
                        {content}
                    </View>
                )}
                </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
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
