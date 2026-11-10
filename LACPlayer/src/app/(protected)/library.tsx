import { View, Text, StyleSheet, Switch } from 'react-native';

export default function Profile() {
    return (
        <View style={styles.container}>
        <Text style={styles.title}>
            C'est votre page de profil !
        </Text>
        <Text>
            Vous souhaitez activer le contrôle parental ?
        </Text>
        <Switch></Switch>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 12,
    },
});
