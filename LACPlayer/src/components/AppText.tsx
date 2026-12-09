import { Text, TextProps, StyleProp, TextStyle, StyleSheet } from "react-native";
import { useTextContext } from "@/hooks/useTextSize";

interface AppTextProps extends TextProps {
    weight?: TextStyle["fontWeight"];
    color?: string;
    style?: StyleProp<TextStyle>;
}
export default function AppText({
    weight = '400',
    color = '#2B2D42',
    style,
    children,
    ...props
    }: AppTextProps) {
        const { size } = useTextContext();
        const styles = StyleSheet.flatten(style);

        return (
            <Text
                {...props}
                style={[style, {fontSize: (styles?.fontSize  ?? 16) * size},]}
            >
                {children}
            </Text>
        );
}