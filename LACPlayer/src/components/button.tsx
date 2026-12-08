import { Pressable, Text, StyleSheet, ViewStyle, DimensionValue } from 'react-native';
import * as Haptics from 'expo-haptics';
import AppText from './AppText';

type ButtonType = 'primary' | 'secondary' | 'tertiary' | 'error';

interface CustomPressableProps {
    text: string;
    type?: ButtonType;
    onPress: () => void;
    disabled?: boolean;
    style?: ViewStyle;
    width?: DimensionValue;
    height?: DimensionValue;
    fontSize?: number;
}

export default function CustomButton({
    text,
    type = 'primary',
    onPress,
    disabled = false,
    style,
    width = '100%',
    height = 60,
    fontSize = 20,
    }: CustomPressableProps) {
        return (
            <Pressable
                onPress={() => { 
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); 
                    onPress();
                }}
            disabled={disabled}
            style={({ pressed }) => [
                styles.button,
                styles[type],
                { width },
                { minHeight: height },
                pressed && styles.pressed,
                disabled && styles.disabled,
                style,
            ]}
            >
            <AppText style={[styles.text, styles[`${type}Text`], {fontSize}]}>
                {text}
            </AppText>
            </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        borderRadius: 7.5,
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 48,
        paddingVertical: 8,
        paddingHorizontal: 10,
    },

    primary: {
        backgroundColor: '#2B2D42',
    },
    secondary: {
        backgroundColor: '#8D99AE',
    },
    tertiary: {
        backgroundColor: 'rgba(164, 165, 180, 0.29)',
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
        color: '#000000',
    },
    tertiaryText: {
        color: '#000000',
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
