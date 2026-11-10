import { Redirect } from 'expo-router';
import AppTabs from '@/components/app-tabs';

// Handle connection later
const isAuthenticated = true;

export default function ProtectedLayout() {
    if (!isAuthenticated) {
        return <Redirect href="/pairing" />;
    }
    return <AppTabs />;
}