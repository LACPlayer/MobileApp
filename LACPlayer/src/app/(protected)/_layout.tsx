import { Redirect, Slot } from 'expo-router';
import { QueueContextProvider } from '@/contexts/queueContext';

// Handle connection later
const isPaired = true;

export default function ProtectedLayout() {
    if (!isPaired) {
        return <Redirect href="/pairing" />;
    }
    return (
        <QueueContextProvider>
            <Slot />
        </QueueContextProvider>
    );
}