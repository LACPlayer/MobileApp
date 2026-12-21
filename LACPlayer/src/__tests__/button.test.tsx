import { render, fireEvent } from '@testing-library/react-native';
import CustomButton from '@/components/button';

jest.mock('expo-haptics', () => ({
    impactAsync: jest.fn(() => Promise.resolve()),
    ImpactFeedbackStyle: {
        Light: 'light',
        Medium: 'medium',
    },
}));

describe('CustomButton', () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('displays the button text', async () => {
        const { getByText } = await render(
            <CustomButton text="Valider" onPress={jest.fn()} />
        );

        expect(getByText('Valider')).toBeTruthy();
    });

    it('uses primary type by default', async () => {
        const { getByRole } = await render(
            <CustomButton text="Valider" onPress={jest.fn()} />
        );

        expect(getByRole('button')).toBeTruthy();
    });

    it.each(['primary', 'secondary', 'tertiary', 'darkBlue'] as const)(
        'renders correctly with %s type',
        async (type) => {
            const { getByRole } = await render(
                <CustomButton
                    text="Valider"
                    type={type}
                    onPress={jest.fn()}
                />
            );

            expect(getByRole('button')).toBeTruthy();
        }
    );

    it('calls onPress when pressed', async () => {
        const onPress = jest.fn();
        const { getByRole } = await render(
            <CustomButton text="Valider" onPress={onPress} />
        );

        fireEvent.press(getByRole('button'));
        expect(onPress).toHaveBeenCalledTimes(1);
    });

    it('does not call onPress when disabled', async () => {
        const onPress = jest.fn();
        const { getByRole } = await render(
            <CustomButton
                text="Valider"
                onPress={onPress}
                disabled
            />
        );

        fireEvent.press(getByRole('button'));
        expect(onPress).not.toHaveBeenCalled();
    });

    it('applies custom dimensions', async () => {
        const { getByRole } = await render(
            <CustomButton
                text="Valider"
                onPress={jest.fn()}
                width={200}
                height={80}
            />
        );
        const button = getByRole('button');

        expect(button.props.style).toEqual(
            expect.arrayContaining([
                expect.objectContaining({ width: 200 }),
                expect.objectContaining({ minHeight: 80 }),
            ])
        );
    });

    it('applies custom font size', async () => {
        const { getByText } = await render(
            <CustomButton
                text="Valider"
                onPress={jest.fn()}
                fontSize={24}
            />
        );
        const text = getByText('Valider');

        expect(text.props.style).toEqual(
            expect.arrayContaining([
                expect.objectContaining({
                    fontSize: 24,
                }),
            ])
        );
    });

    it('exposes its disabled accessibility state', async () => {
        const { getByRole } = await render(
            <CustomButton
                text="Valider"
                onPress={jest.fn()}
                disabled
            />
        );

        expect(getByRole('button').props.accessibilityState).toEqual({
            disabled: true,
        });
    });
});