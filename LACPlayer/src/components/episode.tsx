import { Text, StyleSheet, ViewStyle, DimensionValue, View } from 'react-native';
import CustomButton from '@/components/button';
import CustomButtonIcon from './buttonIcon';
import { Episode, PodcastEpisode } from '@/types/media';
import AppText from './AppText';

interface CustomLastwatchedProps {
    text: string;
    onAddToQueue: () => void;
    progressTime: number;
    totalTime: number;
    progress: number;
    width?: DimensionValue;
    style?: ViewStyle;
}

export default function EpisodeCard({
    text = "",
    width = '100%',
    onAddToQueue,
    progressTime = 0,
    totalTime = 0,
    progress = 0,
    style,
    }: CustomLastwatchedProps) {
        const percentage = Math.min(100, Math.max(0, progress));

        function displayTime() {
            if (percentage === 100) {
                return `${totalTime} min · Finished`;
            } else if (percentage === 0) {
                return `${totalTime} min · Not started`;
            } else {
                return `${progressTime} / ${totalTime} min`
            }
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
                    <View 
                        style={styles.progressBar}
                        accessible={true}
                        accessibilityRole="progressbar"
                        accessibilityLabel="Episode playback progress"
                        accessibilityValue={{
                            min: 0,
                            max: 100,
                            now: Math.round(percentage),
                            text: `${Math.round(percentage)}%`,
                        }}
                    >
                        <View style={[
                            styles.progressBar_pourcentage,
                            { width: `${percentage}%` },
                        ]}/>
                    </View>
                </View>
                <View style={styles.boutons_container}>
                    <CustomButtonIcon
                        width={50}
                        height={48}
                        isPlayIcon={true}
                        iconColor='#2B2D42'
                        iconHeight={20}
                        iconWidth={20}
                        onPress={() => console.log("Resume ")}
                        type='secondary'
                        accessibilityLabel={`Play ${text}`}
                        accessibilityHint="Play this episode"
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
                        accessibilityLabel={`Add ${text} to queue`}
                        accessibilityHint="Add this episode to queue"
                    />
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
    boutons_container: {
        flexDirection: 'row',
        gap: 10,
    },
});
