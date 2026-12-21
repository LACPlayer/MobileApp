import { render, fireEvent } from '@testing-library/react-native';
import Live from '@/app/(protected)/(tabs)/live';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';

jest.mock('expo-router', () => ({
    router: {
        push: jest.fn(),
    },
    usePathname: () => '/live',
}));

jest.mock('@/hooks/useMediaCenter', () => ({
    useMediaCenter: () => ({
        center: { name: 'Test Media Center' },
    }),
}));

jest.mock('expo-haptics', () => ({
    impactAsync: jest.fn(() => Promise.resolve()),
    ImpactFeedbackStyle: {
        Light: 'light',
        Medium: 'medium',
    },
}));

jest.mock('@/components/appText', () => {
    const React = require('react');
    const { Text } = require('react-native');

    return function MockAppText({ children, ...props }: any) {
        return React.createElement(Text, props, children);
    };
});

jest.mock('@/components/slider', () => {
    const React = require('react');
    const { View } = require('react-native');

    return function MockCustomSlider(props: any) {
        return React.createElement(View, {
            testID: 'progress-slider',
            ...props,
        });
    };
});

jest.mock('@/assets/images/pauseIcon.svg', () => () => null);
jest.mock('@/assets/images/playIcon.svg', () => () => null);
jest.mock('@/assets/images/settingsIcon.svg', () => () => null);

describe('Live screen', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('displays the screen and media center name', async () => {
        const { getByText } = await render(<Live />);

        expect(getByText('Listen live')).toBeTruthy();
        expect(getByText('Test Media Center · Connected')).toBeTruthy();
        expect(getByText('Blue Hours')).toBeTruthy();
    });

    it('opens text display settings', async () => {
        const { getByLabelText } = await render(<Live />);

        await fireEvent.press(getByLabelText('Text display settings'));
        expect(router.push).toHaveBeenCalledWith({
            pathname: '/(protected)/text-size-selection',
            params: { returnTo: '/live' },
        });
    });

    it.each([
        ['Backwards 15 secondes', '-15'],
        ['Previous media', '<'],
        ['Next media', '>'],
        ['Forward de 15 secondes', '+15'],
    ])('handles the %s button', async (label, expectedLog) => {
        const consoleSpy = jest.spyOn(console, 'log').mockImplementation();
        const { getByLabelText } = await render(<Live />);

        await fireEvent.press(getByLabelText(label));
        expect(consoleSpy).toHaveBeenCalledWith(expectedLog);
        expect(Haptics.impactAsync).toHaveBeenCalledWith('light');
    });

    it('changes the playback button from Pause to Play', async () => {
        const { getByLabelText } = await render(<Live />);

        expect(getByLabelText('Pause')).toBeTruthy();
        await fireEvent.press(getByLabelText('Pause'));
        expect(getByLabelText('Play')).toBeTruthy();
        expect(Haptics.impactAsync).toHaveBeenCalledWith('light');
    });

    it('changes the playback button from Play to Pause', async () => {
        const { getByLabelText } = await render(<Live />);

        await fireEvent.press(getByLabelText('Pause'));
        await fireEvent.press(getByLabelText('Play'));
        expect(getByLabelText('Pause')).toBeTruthy();
    });

    it('displays the listening progression slider', async () => {
        const { getByTestId, getByText } = await render(<Live />);

        expect(getByTestId('progress-slider')).toBeTruthy();
        expect(getByText('2:14 + 0')).toBeTruthy();
        expect(getByText('4:32')).toBeTruthy();
    });

    it('exposes accessible playback controls', async () => {
        const { getByLabelText } = await render(<Live />);

        expect(getByLabelText('Backwards 15 secondes')).toBeTruthy();
        expect(getByLabelText('Previous media')).toBeTruthy();
        expect(getByLabelText('Pause')).toBeTruthy();
        expect(getByLabelText('Next media')).toBeTruthy();
        expect(getByLabelText('Forward de 15 secondes')).toBeTruthy();
    });
});