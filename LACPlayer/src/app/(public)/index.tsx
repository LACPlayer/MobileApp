import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import CustomButton from '@/components/button';
import { router } from 'expo-router';

export default function Index() {
    return (
        <View style={styles.container}>
            <View style={styles.text_container}>
                <Text style={styles.title}>
                    Your media player
                </Text>
                <Text style={styles.sub_title}>
                    Browse your collection, build a queue and control your media center. All from your phone
                </Text>
                <View style={styles.steps_container}>
                    <Text>01  Connect on the same Wi-Fi</Text>
                    <Text>02  Choose your media center</Text>
                    <Text>03  Pair once. Press play</Text>
                </View>
            </View>
            <View style={styles.button_container}>
                <CustomButton text='Get Started' onPress={() => router.push('/pairing')}/>
                <Text style={styles.text_button}>
                    Make sure your media center is switched on
                </Text>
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
        padding: 35,
        gap: 30,
    },
    text_container: {
        justifyContent: 'flex-start',
        gap: 15,
    },
    steps_container: {
        gap: 15,
        marginTop: 20,
    },
    steps: {
        fontSize: 15,
        fontFamily: 'inter',
        color: '#2B2D42',
        lineHeight: 22,
    },
    title: {
        fontSize: 52,
        fontFamily: 'bebas neue',
        fontWeight: 'bold',
        color: '#2B2D42'
    },
    sub_title: {
        fontSize: 18,
        fontFamily: 'inter',
        color: '#5C6378'
    },
    logo: {
        marginBottom: 40,
        width: 80,
        height: 80,
    },
    button_container: {
        justifyContent: 'flex-start',
        gap: 10,
    },
    text_button: {
        fontSize: 13,
        fontFamily: 'inter',
        color: '#5C6378'
    }
});
