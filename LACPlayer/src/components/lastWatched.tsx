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
                    <View
                        style={styles.progressBar}
                        accessible
                        accessibilityRole="progressbar"
                        accessibilityLabel="Listening progression"
                        accessibilityValue={{
                            min: 0,
                            max: 100,
                            now: Math.round(percentage),
                            text: `${Math.round(percentage)} %`,
                        }}
                    >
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
                        type='tertiary'
                    />}
                </View>
            </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#606594',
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
        color: '#E2E8F0',
        lineHeight: 21,
    },
    title: {
        fontSize: 14,
        fontWeight: '800',
        fontFamily: 'inter',
        color: '#FFFFFF',
    },
    progressBar: {
        width: '100%',
        height: 6,
        backgroundColor: '#DCE5F2',
        borderRadius: 10,
        overflow: 'hidden',
    },
    progressBar_pourcentage: {
        height: '100%',
        backgroundColor: '#2B2D42',
        borderColor: '#ffffff',
        borderWidth: 1,
        borderRadius: 10,
    },
});
