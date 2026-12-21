import { render } from '@testing-library/react-native';
import AppText from '@/components/appText';
import { useTextContext } from '@/hooks/useTextSize';

jest.mock('@/hooks/useTextSize', () => ({
    useTextContext: jest.fn(),
}));

describe('AppText component', () => {
    beforeEach(() => {
        jest.clearAllMocks();

        (useTextContext as jest.Mock).mockReturnValue({
            size: 1,
        });
    });

    it('displays the text', async () => {
        const { getByText } = await render(
            <AppText>Hello world</AppText>
        );

        expect(getByText('Hello world')).toBeTruthy();
    });

    it('uses a default font size of 16', async () => {
        const { getByText } = await render(
            <AppText>Hello world</AppText>
        );

        expect(getByText('Hello world')).toHaveStyle({
            fontSize: 16,
        });
    });

    it('adjusts the font size according to the text context', async () => {
        (useTextContext as jest.Mock).mockReturnValue({
            size: 1.5,
        });

        const { getByText } = await render(
            <AppText>Hello world</AppText>
        );

        expect(getByText('Hello world')).toHaveStyle({
            fontSize: 24,
        });
    });

    it('uses the custom font size from the style', async () => {
        const { getByText } = await render(
            <AppText style={{ fontSize: 20 }}>
                Hello world
            </AppText>
        );

        expect(getByText('Hello world')).toHaveStyle({
            fontSize: 20,
        });
    });

    it('adjusts the custom font size according to the text context', async () => {
        (useTextContext as jest.Mock).mockReturnValue({
            size: 1.5,
        });

        const { getByText } = await render(
            <AppText style={{ fontSize: 20 }}>
                Hello world
            </AppText>
        );

        expect(getByText('Hello world')).toHaveStyle({
            fontSize: 30,
        });
    });

    it('applies the custom color and font weight', async () => {
        const { getByText } = await render(
            <AppText style={{ color: 'red', fontWeight: '700' }}>
                Hello world
            </AppText>
        );

        expect(getByText('Hello world')).toHaveStyle({
            color: 'red',
            fontWeight: '700',
        });
    });

    it('forwards Text props', async () => {
        const { getByText } = await render(
            <AppText numberOfLines={2} testID="app-text">
                Hello world
            </AppText>
        );

        expect(getByText('Hello world')).toHaveProp('numberOfLines', 2);
    });
});