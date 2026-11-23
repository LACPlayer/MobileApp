import { Redirect, Slot } from 'expo-router';

// Handle connection later
const isAuthenticated = true;

export default function ProtectedLayout() {
    if (!isAuthenticated) {
        return <Redirect href="/pairing" />;
    }
    return <Slot />;
}