import { View, StyleSheet, Pressable, Image } from 'react-native';
import CustomButton from '@/components/button';
import { router } from 'expo-router';
import AppText from '@/components/AppText';

export default function Index() {
    return (
        <View style={styles.container}>
            <View style={styles.text_container}>
                <AppText style={styles.title}>
                    Your media player
                </AppText>
                <AppText style={styles.sub_title}>
                    Browse your collection, build a queue and control your media center. All from your phone
                </AppText>
                <View style={styles.steps_container}>
                    <AppText>01  Connect on the same Wi-Fi</AppText>
                    <AppText>02  Choose your media center</AppText>
                    <AppText>03  Pair once. Press play</AppText>
                </View>
            </View>
            <View style={styles.button_container}>
                <CustomButton text='Get Started' onPress={() => router.push('/pairing')} width={332}/>
                <AppText style={styles.text_button}>
                    Make sure your media center is switched on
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
