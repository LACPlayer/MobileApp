import { Text, StyleSheet, ViewStyle, DimensionValue, View } from 'react-native';
import CustomButton from '@/components/button';
import CustomButtonIcon from './buttonIcon';
import { Track } from '@/types/media';
import AppText from './AppText';

interface CustomLastwatchedProps {
    text: string;
    totalTime: number;
    onAddToQueue: () => void;
    width?: DimensionValue;
    style?: ViewStyle;
}

export default function TrackCard({
    text = "",
    width = '100%',
    totalTime = 0,
    onAddToQueue,
    style,
    }: CustomLastwatchedProps) {

        function displayTime() {
            return totalTime.toFixed(2).replace('.', ':');
        }

        return (
            <View style={[styles.container, { width }]}>
                <View style={styles.content}>
                    <AppText style={styles.title}>
                        {text}
                    </AppText>
                    <AppText style={styles.text}>
                        {displayTime()}
                    </AppText>
                </View>
                <View style={styles.boutons_container}>
                    <CustomButtonIcon
                        width={50}
                        height={48}
                        isPlayIcon={true}
                        iconColor='#f2f2f2'
                        iconHeight={20}
                        iconWidth={20}
                        onPress={() => console.log("Resume album ")}
                    />
                    <CustomButtonIcon
                        width={50}
                        height={48}
                        isAddQueueIcon={true}
                        iconColor='#2B2D42'
                        iconHeight={20}
                        iconWidth={20}
                        onPress={onAddToQueue}
                        type='tertiary'
                    />
                </View>
            </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'rgba(164, 165, 180, 0.29)',
        borderRadius: 8,
        padding: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    content: {
        flex: 1,
        gap: 10,
        marginRight: 20,
    },
    text: {
        fontSize: 13,
        fontFamily: 'inter',
        color: '#5C6378',
        lineHeight: 21,
    },
    title: {
        fontSize: 14,
        fontWeight: '800',
        fontFamily: 'inter',
        color: '#2B2D42',
    },
    input: {
        height: 50,
        backgroundColor: '#F3F3F3',
        borderWidth: 1.5,
        borderColor: '#8D99AE',
        borderRadius: 13,
        paddingHorizontal: 25,
        fontSize: 16,
        color: '#2B2D42',
    },
    boutons_container: {
        flexDirection: 'row',
        gap: 10,
    },
});
