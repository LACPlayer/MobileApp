import { render, fireEvent } from '@testing-library/react-native';
import { router } from 'expo-router';
import { useMediaCenter } from '@/hooks/useMediaCenter';
import Pairing from '@/app/(public)/pairing';

jest.mock('expo-router', () => ({
    router: {
        push: jest.fn(),
    },
}));

jest.mock('@/hooks/useMediaCenter', () => ({
    useMediaCenter: jest.fn(),
}));

jest.mock('@/hooks/useTextSize', () => ({
    useTextContext: () => ({ size: 1 }),
}));

jest.mock('@/services/zeroConf', () => ({
    onDeviceFound: jest.fn(() => jest.fn()),
    scanForDevices: jest.fn(),
    stopScan: jest.fn(),
}));

jest.mock('@/components/appText', () => {
    const React = require('react');
    const { Text } = require('react-native');

    return function MockAppText({ children, ...props }: any) {
        return React.createElement(Text, props, children);
    };
});

jest.mock('@/components/button', () => () => null);
jest.mock('@/assets/images/serieIcon.svg', () => () => null);
jest.mock('@/assets/images/arrowRightIcon.svg', () => () => null);

describe('Pairing page', () => {
    let setCenter: jest.Mock;

    beforeEach(() => {
        jest.clearAllMocks();
        setCenter = jest.fn();
        (useMediaCenter as jest.Mock).mockReturnValue({
            setCenter,
        });
    });

    it('selects the Living Room media center', async () => {
        const { getByLabelText } = await render(<Pairing />);
        const center = {
            name: 'Living Room',
            ip: '192.168.1.24',
            port: 8081,
        };

        fireEvent.press(
            getByLabelText('Living Room, 192.168.1.24')
        );
        expect(setCenter).toHaveBeenCalledWith(center);
    });

    it('navigates to the pairing code page when selecting a media center', async () => {
        const { getByLabelText } = await render(<Pairing />);
        const center = {
            name: 'Living Room',
            ip: '192.168.1.24',
            port: 8081,
        };

        fireEvent.press(
            getByLabelText('Living Room, 192.168.1.24')
        );
        expect(router.push).toHaveBeenCalledWith({
            pathname: '/pairing-code',
            params: {
                center: JSON.stringify(center),
            },
        });
    });
});