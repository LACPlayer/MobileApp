import { TextInput, Text, StyleSheet, ViewStyle, DimensionValue, View } from 'react-native';
import AppText from './AppText';

interface CustomInputTextProps {
    text: string;
    isText?: boolean,
    onChangeText: (text: string) => void;
    placeholder: string;
    width?: DimensionValue;
    style?: ViewStyle;
    value: string;
    accessibilityLabel?: string;
    accessibilityHint?: string;
}

export default function CustomInputText({
    text = "",
    isText = true,
    onChangeText,
    placeholder = '000 000',
    width = '100%',
    style,
    value,
    accessibilityLabel,
    accessibilityHint,
    }: CustomInputTextProps) {
        return (
            <View style={[styles.input_text, { width }]}>
                {isText && <AppText style={styles.text}>
                    {text}
                </AppText>}
                <TextInput
                    style={[styles.input, { width }, style]}
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    placeholderTextColor="#757E93"
                    keyboardType='default'
                    selectionColor="#2B2D42"
                    accessibilityLabel={accessibilityLabel || text || placeholder}
                    accessibilityHint={accessibilityHint}
                />
            </View>
    );
}

const styles = StyleSheet.create({
    input_text: {
        gap: 10,
    },
    text: {
        fontSize: 15,
        fontFamily: 'inter',
        color: '#2B2D42',
        lineHeight: 21,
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
});
