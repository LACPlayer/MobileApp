import { View, Pressable, StyleSheet, ViewStyle } from 'react-native';
import { useState, useRef } from 'react';

interface AccessibleSliderProps {
    value: number;
    minimumValue?: number;
    maximumValue?: number;
    onValueChange: (value: number) => void;
    style?: ViewStyle;
    bckColor?: string;
    label?: string;
}

export default function CustomSlider({
    value,
    minimumValue = 0,
    maximumValue = 100,
    onValueChange,
    style,
    bckColor,
    label = "Listening progression",
}: AccessibleSliderProps) {
    const [sliderWidth, setSliderWidth] = useState(0);
    const [sliderX, setSliderX] = useState(0);
    const sliderRef = useRef<React.ElementRef<typeof View>>(null);

    const handleIncrement = () => {
        onValueChange(Math.min(value + 1, maximumValue));
    };

    const handleDecrement = () => {
        onValueChange(Math.max(value - 1, minimumValue));
    };

    const handleTouch = (pageX: number) => {
        if (sliderWidth === 0) return;

        const positionDansSlider = pageX - sliderX;
        const percentage = Math.max(0, Math.min(1, positionDansSlider / sliderWidth));
        const newValue = minimumValue + percentage * (maximumValue - minimumValue);

        onValueChange(newValue);
    };

    return (
        <Pressable
            style={[styles.container, style]}
            accessible
            accessibilityRole="adjustable"
            accessibilityLabel={label}
            accessibilityValue={{
                min: minimumValue,
                max: maximumValue,
                now: value,
            }}
            accessibilityActions={[
                { name: 'increment', label: 'Augmenter' },
                { name: 'decrement', label: 'Diminuer' },
            ]}
            onAccessibilityAction={(event) => {
                switch (event.nativeEvent.actionName) {
                    case 'increment':
                        handleIncrement();
                        break;
                    case 'decrement':
                        handleDecrement();
                        break;
                }
            }}
        >
            <View
                ref={sliderRef}
                style={[styles.slider_bar, {backgroundColor: bckColor,}]}
                onLayout={(event) => {
                    setSliderWidth(event.nativeEvent.layout.width);
                    sliderRef.current?.measureInWindow((x) => {
                        setSliderX(x);
                    });
                }}
                onTouchStart={(event) => {
                    handleTouch(event.nativeEvent.pageX);
                }}
                onTouchMove={(event) => {
                    handleTouch(event.nativeEvent.pageX);
                }}
            >
                <View
                    style={[
                        styles.progress,
                        { width: `${((value - minimumValue) / (maximumValue - minimumValue)) * 100}%` },
                    ]}
                />
                <View
                    style={[
                        styles.button,
                        { left: `${((value - minimumValue) / (maximumValue - minimumValue)) * 100}%` },
                    ]}
                />
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    slider_bar: {
        height: 6,
        backgroundColor: '#DCE5F2',
        borderRadius: 3,
        justifyContent: 'center',
        position: 'relative',
        width: '100%',
    },
    progress: {
        height: 6,
        backgroundColor: '#2B2D42',
        borderWidth: 1,
        borderColor: '#ffffff',
        borderRadius: 3,
    },
    button: {
        position: 'absolute',
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: '#2B2D42',
        marginLeft: -10,
    },
    container: {
        flexGrow: 1,
        flexShrink: 1,
        minWidth: 0,
    },
});