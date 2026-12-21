import { render, fireEvent } from '@testing-library/react-native';
import CustomButtonIcon from '@/components/buttonIcon';

jest.mock('@/assets/images/playIcon.svg', () => {
    const React = require('react');
    const { View } = require('react-native');

    return function MockPlayIcon(props: any) {
        return React.createElement(View, {
            testID: 'play-icon',
            ...props,
        });
    };
});

jest.mock('@/assets/images/addQueue.svg', () => {
    const React = require('react');
    const { View } = require('react-native');

    return function MockAddQueueIcon(props: any) {
        return React.createElement(View, {
            testID: 'add-queue-icon',
            ...props,
        });
    };
});

describe('CustomButtonIcon', () => {

    it('calls onPress when pressed', async () => {
        const onPress = jest.fn();
        const { getByRole } = await render(
            <CustomButtonIcon
                onPress={onPress}
                iconHeight={24}
                iconWidth={24}
                iconColor="#FFFFFF"
                accessibilityLabel="Play"
            />
        );

        fireEvent.press(getByRole('button'));
        expect(onPress).toHaveBeenCalledTimes(1);
    });

    it('does not call onPress when disabled', async () => {
        const onPress = jest.fn();
        const { getByRole } = await render(
            <CustomButtonIcon
                onPress={onPress}
                disabled
                iconHeight={24}
                iconWidth={24}
                iconColor="#FFFFFF"
                accessibilityLabel="Play"
            />
        );

        fireEvent.press(getByRole('button'));
        expect(onPress).not.toHaveBeenCalled();
    });

    it.each([
        ['primary', 100, 50],
        ['secondary', 150, 60],
        ['tertiary', 200, 70],
    ] as const)(
        'applies %s type with width %i and height %i',
        async (type, width, height) => {
            const { getByRole } = await render(
                <CustomButtonIcon
                    onPress={jest.fn()}
                    type={type}
                    width={width}
                    height={height}
                    iconHeight={24}
                    iconWidth={24}
                    iconColor="#FFFFFF"
                    accessibilityLabel="Play"
                />
            );
            const button = getByRole('button');

            expect(button.props.style).toEqual(
                expect.arrayContaining([
                    expect.objectContaining({ width }),
                    expect.objectContaining({ height }),
                ])
            );
        }
    );

    it('applies the correct icon dimensions and color', async () => {
        const { getByTestId } = await render(
            <CustomButtonIcon
                onPress={jest.fn()}
                iconHeight={32}
                iconWidth={32}
                iconColor="#FF0000"
                isPlayIcon
                accessibilityLabel="Play"
            />
        );

        const icon = getByTestId('play-icon');

        expect(icon.props.width).toBe(32);
        expect(icon.props.height).toBe(32);
        expect(icon.props.color).toBe('#FF0000');
    });

    it('displays the add to queue icon when isAddQueueIcon is true', async () => {
        const { getByTestId } = await render(
            <CustomButtonIcon
                onPress={jest.fn()}
                iconHeight={24}
                iconWidth={24}
                iconColor="#FFFFFF"
                isAddQueueIcon
                accessibilityLabel="Add to queue"
            />
        );

        expect(getByTestId('add-queue-icon')).toBeTruthy();
    });

    it('displays the play icon when isPlayIcon is true', async () => {
        const { getByTestId } = await render(
            <CustomButtonIcon
                onPress={jest.fn()}
                iconHeight={24}
                iconWidth={24}
                iconColor="#FFFFFF"
                isPlayIcon
                accessibilityLabel="Play"
            />
        );

        expect(getByTestId('play-icon')).toBeTruthy();
    });

    it('exposes the correct accessibility properties', async () => {
        const { getByRole } = await render(
            <CustomButtonIcon
                onPress={jest.fn()}
                iconHeight={24}
                iconWidth={24}
                iconColor="#FFFFFF"
                accessibilityLabel="Play media"
                accessibilityHint="Starts playing the selected media"
            />
        );
        const button = getByRole('button');

        expect(button.props.accessibilityLabel).toBe('Play media');
        expect(button.props.accessibilityHint).toBe(
            'Starts playing the selected media'
        );
        expect(button.props.accessibilityRole).toBe('button');
    });

    it('exposes its disabled accessibility state', async () => {
        const { getByRole } = await render(
            <CustomButtonIcon
                onPress={jest.fn()}
                disabled
                iconHeight={24}
                iconWidth={24}
                iconColor="#FFFFFF"
                accessibilityLabel="Play"
            />
        );

        expect(getByRole('button').props.accessibilityState).toEqual({
            disabled: true,
        });
    });
});