import { render } from '@testing-library/react-native';
import Queue from '@/app/(protected)/(tabs)/queue';
import { useQueueContext } from '@/hooks/useQueue';
import { MediaQueue } from '@/contexts/queueContext';

jest.mock('@/hooks/useQueue');
jest.mock('@/hooks/useMediaCenter');

jest.mock('@/components/queueItem', () => {
    const React = require('react');
    const { View, Text } = require('react-native');

    return function MockQueueItem({ media }: any) {
        return React.createElement(
            View,
            { testID: `queue-item-${media.title}` },
            React.createElement(Text, null, media.title)
        );
    };
});

jest.mock('@/components/appText', () => {
    const React = require('react');
    const { Text } = require('react-native');

    return function MockAppText({ children, ...props }: any) {
        return React.createElement(Text, props, children);
    };
});

jest.mock('@/assets/images/settingsIcon.svg', () => () => null);

describe('Queue page', () => {
    const queue: MediaQueue[] = [
        { title: 'First media', durationSeconds: 120 } as MediaQueue,
        { title: 'Second media', durationSeconds: 180 } as MediaQueue,
        { title: 'Third media', durationSeconds: 240 } as MediaQueue,
    ];

    beforeEach(() => {
        jest.clearAllMocks();

        (useQueueContext as jest.Mock).mockReturnValue({
            queue,
            setQueue: jest.fn(),
        });

        const { useMediaCenter } = require('@/hooks/useMediaCenter');

        useMediaCenter.mockReturnValue({
            center: { name: 'Test center' },
        });
    });

    it('displays one QueueItem for each media', async () => {
        const { getByTestId } = await render(<Queue />);

        expect(getByTestId('queue-item-First media')).toBeTruthy();
        expect(getByTestId('queue-item-Second media')).toBeTruthy();
        expect(getByTestId('queue-item-Third media')).toBeTruthy();
    });

    it('displays no QueueItem when the queue is empty', async () => {
        (useQueueContext as jest.Mock).mockReturnValue({
            queue: [],
            setQueue: jest.fn(),
        });

        const { queryByTestId } = await render(<Queue />);

        expect(queryByTestId('queue-item-First media')).toBeNull();
        expect(queryByTestId('queue-item-Second media')).toBeNull();
        expect(queryByTestId('queue-item-Third media')).toBeNull();
    });
});
