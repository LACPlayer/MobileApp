import {
    View,
    Text,
    StyleSheet,
    TextInput,
    Pressable,
} from 'react-native';
import { useState } from 'react';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    return (
        <SafeAreaView style={styles.screen}>
            <Pressable
                style={styles.back_button}
                onPress={() => {router.back();}}
            >
                <Text style={styles.back_text}>{'<'}</Text>
            </Pressable>

            <View style={styles.container}>
                <Text style={styles.title}>
                    Se connecter !
                </Text>

                <View style={{ width: '70%', gap: 20 }}>
                    <View>
                        <Text style={styles.sub_title}>
                            Adresse email:
                        </Text>

                        <TextInput
                            style={styles.input_text}
                            placeholder="Adresse email"
                            placeholderTextColor="#000000"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                    </View>

                    <View>
                        <Text style={styles.sub_title}>
                            Mot de passe:
                        </Text>
                        <View style={styles.password_container}>
                            <TextInput
                                style={styles.password_input}
                                placeholder="Mot de passe"
                                placeholderTextColor="#000000"
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry={!showPassword}
                                autoCapitalize="none"
                                autoCorrect={false}
                            />

                            <Pressable
                                onPress={() => setShowPassword(!showPassword)}
                                style={styles.eye_button}
                            >
                                <Text>{showPassword ? 'x' : 'o'}</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>

                <View style={{ width: '50%' }}>
                    <Pressable
                        style={styles.button}
                        onPress={() => router.push('/library')}
                    >
                        <Text style={styles.buttonText}>
                            Valider
                        </Text>
                    </Pressable>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },

    back_button: {
        position: 'absolute',
        top: 100,
        left: 30,
        width: 45,
        height: 45,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
        backgroundColor: '#d4ccda',
        zIndex: 100,
    },

    back_text: {
        color: '#983ad6',
        fontSize: 28,
        fontWeight: 'bold',
    },

    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 40,
        paddingBottom: 80,
    },

    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 12,
        color: '#983ad6',
    },

    input_text: {
        borderRadius: 10,
        backgroundColor: '#d4ccda',
        borderWidth: 1,
        padding: 6,
    },

    password_container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#d4ccda',
        borderRadius: 10,
        borderWidth: 1,
    },

    password_input: {
        flex: 1,
        padding: 6,
    },

    eye_button: {
        padding: 10,
    },

    sub_title: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 8,
        color: '#983ad6',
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
});
