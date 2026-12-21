import { render, fireEvent } from '@testing-library/react-native';
import Remote from '@/app/(protected)/(tabs)/remote';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';

jest.mock('expo-router', () => ({
    router: {
        push: jest.fn(),
    },
    usePathname: () => '/remote',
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

jest.mock('@/components/button', () => {
    const React = require('react');
    const { Pressable, Text } = require('react-native');

    return function MockCustomButton({ text, onPress }: any) {
        return React.createElement(
            Pressable,
            {
                onPress,
                accessibilityRole: 'button',
                accessibilityLabel: text,
            },
            React.createElement(Text, null, text)
        );
    };
});

jest.mock('@/components/slider', () => {
    const React = require('react');
    const { View } = require('react-native');

    return function MockCustomSlider() {
        return React.createElement(View, { testID: 'volume-slider' });
    };
});

jest.mock('@/assets/images/arrowUpIcon.svg', () => () => null);
jest.mock('@/assets/images/arrowDownIcon.svg', () => () => null);
jest.mock('@/assets/images/arrowLeftIcon.svg', () => () => null);
jest.mock('@/assets/images/arrowRightIcon.svg', () => () => null);
jest.mock('@/assets/images/cancelIcon.svg', () => () => null);
jest.mock('@/assets/images/settingsIcon.svg', () => () => null);

describe('Remote screen', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('displays the remote screen and connected media center', async () => {
        const { getByText } = await render(<Remote />);

        expect(getByText('Remote')).toBeTruthy();
        expect(getByText('Test Media Center · Connected')).toBeTruthy();
        expect(getByText('Navigate media center')).toBeTruthy();
    });

    it.each([
        ['Navigate up', 'Up'],
        ['Navigate down', 'Down'],
        ['Navigate left', 'Left'],
        ['Navigate right', 'Right'],
    ])('triggers the %s action', async (label, direction) => {
        const logSpy = jest.spyOn(console, 'log').mockImplementation();
        const { getByRole } = await render(<Remote />);

        fireEvent.press(getByRole('button', { name: label }));
        expect(logSpy).toHaveBeenCalledWith(direction);
        expect(Haptics.impactAsync).toHaveBeenCalledWith(
            Haptics.ImpactFeedbackStyle.Light
        );
        logSpy.mockRestore();
    });

    it('triggers the validate action', async () => {
        const logSpy = jest.spyOn(console, 'log').mockImplementation();
        const { getByRole } = await render(<Remote />);

        fireEvent.press(getByRole('button', { name: 'Validate' }));
        expect(logSpy).toHaveBeenCalledWith('OK');
        expect(Haptics.impactAsync).toHaveBeenCalledWith(
            Haptics.ImpactFeedbackStyle.Medium
        );
        logSpy.mockRestore();
    });

    it('navigates to text display settings', async () => {
        const { getByRole } = await render(<Remote />);

        fireEvent.press(
            getByRole('button', { name: 'Text display settings' })
        );
        expect(router.push).toHaveBeenCalledWith({
            pathname: '/(protected)/text-size-selection',
            params: { returnTo: '/remote' },
        });
    });

    it('opens the selection modal when pressing subtitles', async () => {
        const { getByRole, getByText } = await render(<Remote />);

        await fireEvent.press(getByRole('button', { name: 'Subtitles: Off' }));

        expect(getByText('Subtitles')).toBeTruthy();
        expect(getByText('Off')).toBeTruthy();
    });

    it('opens the selection modal when pressing audio', async () => {
        const { getByRole, getByText } = await render(<Remote />);

        await fireEvent.press(getByRole('button', { name: 'Audio: English' }));
        expect(getByText('Audio')).toBeTruthy();
        expect(getByText('Spanish')).toBeTruthy();
    });

    it('closes the selection modal', async () => {
        const { getByText, getByRole, queryByText } =
            await render(<Remote />);

        await fireEvent.press(getByRole('button', { name: 'Subtitles: Off' }));
        expect(getByText('Subtitles')).toBeTruthy();
        await fireEvent.press(getByRole('button', { name: 'Close' }));
        expect(queryByText('Spanish')).toBeNull();
        expect(queryByText('Subtitles')).toBeNull();
    });

    it('updates the selected subtitles', async () => {
        const { getByText, getAllByText } = await render(<Remote />);

        await fireEvent.press(getByText('Subtitles: Off'));
        await fireEvent.press(getAllByText('French')[0]);
        expect(getByText('Subtitles: French')).toBeTruthy();
    });

    it('updates the selected audio language', async () => {
        const { getByText } = await render(<Remote />);

        await fireEvent.press(getByText('Audio: English'));
        await fireEvent.press(getByText('Spanish'));
        expect(getByText('Audio: Spanish')).toBeTruthy();
    });

    it('exposes accessible labels and roles for the main buttons', async () => {
        const { getByRole } = await render(<Remote />);

        expect(
            getByRole('button', { name: 'Text display settings' })
        ).toBeTruthy();
        expect(
            getByRole('button', { name: 'Navigate up' })
        ).toBeTruthy();
        expect(
            getByRole('button', { name: 'Navigate down' })
        ).toBeTruthy();
        expect(
            getByRole('button', { name: 'Navigate left' })
        ).toBeTruthy();
        expect(
            getByRole('button', { name: 'Navigate right' })
        ).toBeTruthy();
        expect(
            getByRole('button', { name: 'Validate' })
        ).toBeTruthy();
    });
});
