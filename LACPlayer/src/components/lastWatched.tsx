import { Text, StyleSheet, ViewStyle, DimensionValue, View } from 'react-native';
import CustomButton from './button';
import AppText from './AppText';

interface CustomLastwatchedProps {
    text: string;
    progressTime: number;
    totalTime: number;
    progress: number;
    width?: DimensionValue;
    style?: ViewStyle;
    isMovie: boolean;
}

export default function LastWatched({
    text = "",
    isMovie = true,
    width = '100%',
    progressTime = 0,
    totalTime = 0,
    progress = 0,
    style,
    }: CustomLastwatchedProps) {
        const percentage = Math.min(100, Math.max(0, progress));

        return (
            <View style={[styles.container, { width }]}>
                <View style={styles.content}>
                    {!isMovie && <AppText style={styles.text}>
                        Last watched
                    </AppText>}
                    <AppText style={styles.title}>
                        {text}
                    </AppText>
                    <AppText style={styles.text}>
                        {percentage !== 100
                            ? `${Math.round(progressTime / 60)} / ${totalTime}min`
                            : `${totalTime}min · Finished`}
                    </AppText>
                    <View style={styles.progressBar}>
                        <View style={[
                            styles.progressBar_pourcentage,
                            { width: `${percentage}%` },
                        ]}/>
                    </View>
                </View>
                <View>
                    { percentage !== 100 && <CustomButton
                        width={114}
                        height={48}
                        fontSize={14}
                        text='Resume'
                        onPress={() => console.log("Resume ")}
                    />}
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
    progressBar: {
        width: '100%',
        height: 6,
        backgroundColor: '#8D99AE',
        borderRadius: 10,
        overflow: 'hidden',
    },
    progressBar_pourcentage: {
        height: '100%',
        backgroundColor: '#2B2D42',
        borderRadius: 10,
    },
});
