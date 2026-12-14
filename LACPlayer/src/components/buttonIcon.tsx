import { Pressable, Text, StyleSheet, ViewStyle, DimensionValue } from 'react-native';
import PlayIcon from '@/assets/images/playIcon.svg';
import AddQueueIcon from '@/assets/images/addQueue.svg';

type ButtonType = 'primary' | 'secondary' | 'tertiary' | 'error';

interface CustomPressableIconProps {
    type?: ButtonType;
    onPress: () => void;
    disabled?: boolean;
    style?: ViewStyle;
    width?: DimensionValue;
    height?: DimensionValue;
    iconHeight: number;
    iconWidth: number;
    iconColor: string;
    isAddQueueIcon?: boolean;
    isPlayIcon?: boolean;
    accessibilityLabel: string;
    accessibilityHint?: string;
}

export default function CustomButtonIcon({
    type = 'primary',
    onPress,
    disabled = false,
    style,
    width = '100%',
    height = 60,
    iconHeight,
    iconWidth,
    iconColor,
    isPlayIcon = false,
    isAddQueueIcon = false,
    accessibilityLabel,
    accessibilityHint,
    }: CustomPressableIconProps) {
        return (
            <Pressable
            onPress={onPress}
            disabled={disabled}
            style={({ pressed }) => [
                styles.button,
                styles[type],
                { width },
                { height },
                pressed && styles.pressed,
                disabled && styles.disabled,
                style,
            ]}
            accessible
            accessibilityRole="button"
            accessibilityLabel={accessibilityLabel}
            accessibilityHint={accessibilityHint}
            accessibilityState={{ disabled }}
            >
            {isPlayIcon && (
                <PlayIcon width={iconWidth} height={iconHeight} color={iconColor}/>
            )}
            {isAddQueueIcon && (
                <AddQueueIcon width={iconWidth} height={iconHeight} color={iconColor}/>
            )}
            </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        borderRadius: 7.5,
        alignItems: 'center',
        justifyContent: 'center',
    },

    primary: {
        backgroundColor: '#2B2D42',
    },
    secondary: {
        backgroundColor: '#FFFFFF',
    },
    tertiary: {
        backgroundColor: '#DCE5F2',
    },
    text: {
        backgroundColor: 'transparent',
        fontSize: 20,
        fontWeight: '400',
    },

    primaryText: {
        color: '#FFFFFF',
    },
    secondaryText: {
        color: '#2B2D42',
    },
    tertiaryText: {
        color: '#2B2D42',
    },
    errorText: {
        color: '#F3F3F3',
    },

    pressed: {
        opacity: 0.7,
    },
    disabled: {
        opacity: 0.4,
    },
});
