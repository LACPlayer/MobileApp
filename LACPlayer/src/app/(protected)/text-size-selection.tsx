import { Pressable, Text, View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useTextContext } from '@/hooks/useTextSize';
import CustomButton from '@/components/button';
import { router, useLocalSearchParams, Href } from 'expo-router';
import AppText from '@/components/AppText';

export default function TextSizeSelection() {
    const textSizes = [
        {
            label: "100%",
            scale: 1,
        },
        {
            label: "125%",
            scale: 1.25,
        },
        {
            label: "150%",
            scale: 1.5,
        },
    ];
    const { size, setSize } = useTextContext();
    const { returnTo } = useLocalSearchParams<{ returnTo?: string }>();

    function getFirstSize() {
        if (size === 1)
            return textSizes[0];
        else if (size === 1.25)
            return textSizes[1];
        else
            return textSizes[2];
    }

    const [sizeSelected, setSizeSelected] = useState(getFirstSize);

    const titleScreen = "Customize your app's readability";

    return (
        <SafeAreaView style={styles.container}>
            <View style={{gap: 20,}}>
                <View style={{gap: 10,}}>
                    <AppText style={styles.title}>Display</AppText>
                    <AppText style={styles.light_text}>{titleScreen}</AppText>
                </View>
                <View style={styles.border}></View>
                <View style={{gap: 10,}}>
                    <AppText style={styles.size_title}>Text size</AppText>
                    <AppText style={styles.light_text}>Choose the size you want</AppText>
                </View>
                <View style={{flexDirection: 'row', justifyContent: 'space-between', gap: 10,}}>
                    {textSizes.map((size) => (
                        <Pressable 
                            style={[
                                styles.filter_buttons,
                                sizeSelected.label === size.label && {backgroundColor: '#2B2D42'}
                            ]}
                            onPress={() => setSizeSelected(size)}
                            key={size.scale}
                            accessible={true}
                            accessibilityRole="button"
                            accessibilityLabel={`${size.label} text size`}
                            accessibilityHint={`Select ${size.label} text size`}
                            accessibilityState={{ selected: sizeSelected.label === size.label }}
                        >
                            <AppText
                                style={[
                                    styles.filter_text,
                                    sizeSelected.label === size.label && {color: '#FFFFFF'}
                                ]}
                            >
                                {size.label}
                            </AppText>
                        </Pressable>
                    ))}
                </View>
                <View style={styles.preview_container}>
                    <AppText style={[styles.light_text, {color: '#E2E8F0'}]}>PREVIEW</AppText>
                    <Text style={[styles.size_title, {fontSize: 20 * sizeSelected.scale, color: '#FFFFFF'}]}>Your Media</Text>
                    <Text style={[styles.size_title, {fontSize: 16 * sizeSelected.scale, fontWeight: '400', color: '#FFFFFF'}]}>Your Media</Text>
                </View>
                <CustomButton
                    text='Save'
                    onPress={() => {
                        setSize(sizeSelected.scale);
                        if (returnTo) {
                            router.replace(returnTo as Href);
                        } else {
                            router.back();
                        }
                    }}
                    height={48}
                />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 30,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        fontFamily: 'bebas neue',
        color: '#2B2D42',
    },
    light_text: {
        fontSize: 14,
        fontFamily: 'inter',
        color: '#5C6378',
    },
    border: {
        height: 1,
        backgroundColor: 'rgba(164, 165, 180, 0.29)',
    },
    size_title: {
        fontSize: 20,
        fontFamily: 'inter',
        color: '#2B2D42',
        fontWeight: '700',
    },
    preview_container: {
        backgroundColor: '#606594',
        borderRadius: 8,
        padding: 10,
        gap: 10,
    },
    filter_buttons: {
        flex: 1,
        height: 48,
        backgroundColor: '#606594',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 6,
        padding: 8,
    },
    filter_text: {
        fontSize: 13,
        fontFamily: 'inter',
        color: '#FFFFFF',
        fontWeight: '500',
    },
});