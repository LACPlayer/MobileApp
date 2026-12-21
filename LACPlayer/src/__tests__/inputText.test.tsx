import { render, fireEvent } from '@testing-library/react-native';
import CustomInputText from '@/components/inputText';

describe('CustomInputText', () => {

    it('displays the label when isText is true', async () => {
        const { getByText } = await render(
            <CustomInputText
                text="Username"
                value=""
                onChangeText={jest.fn()}
                placeholder="Enter your username"
            />
        );
        expect(getByText('Username')).toBeTruthy();
    });

    it('does not display the label when isText is false', async () => {
        const { queryByText } = await render(
            <CustomInputText
                text="Username"
                isText={false}
                value=""
                onChangeText={jest.fn()}
                placeholder="Enter your username"
            />
        );

        expect(queryByText('Username')).toBeNull();
    });

    it('displays the correct placeholder', async () => {
        const { getByPlaceholderText } = await render(
            <CustomInputText
                text="Username"
                value=""
                onChangeText={jest.fn()}
                placeholder="Enter your username"
            />
        );
        expect(getByPlaceholderText('Enter your username')).toBeTruthy();
    });

    it('displays the current value', async () => {
        const { getByDisplayValue } = await render(
            <CustomInputText
                text="Username"
                value="Mark"
                onChangeText={jest.fn()}
                placeholder="Enter your username"
            />
        );
        expect(getByDisplayValue('Mark')).toBeTruthy();
    });

    it('calls onChangeText when the text changes', async () => {
        const onChangeText = jest.fn();
        const { getByPlaceholderText } = await render(
            <CustomInputText
                text="Username"
                value=""
                onChangeText={onChangeText}
                placeholder="Enter your username"
            />
        );

        fireEvent.changeText(
            getByPlaceholderText('Enter your username'),
            'Mark'
        );
        expect(onChangeText).toHaveBeenCalledWith('Mark');
    });

    it('applies the custom width', async () => {
        const { getByPlaceholderText } = await render(
            <CustomInputText
                text="Username"
                value=""
                onChangeText={jest.fn()}
                placeholder="Enter your username"
                width={250}
            />
        );
        const input = getByPlaceholderText('Enter your username');

        expect(input.props.style).toEqual(
            expect.arrayContaining([
                expect.objectContaining({ width: 250 }),
            ])
        );
    });

    it('applies the custom style', async () => {
        const { getByPlaceholderText } = await render(
            <CustomInputText
                text="Username"
                value=""
                onChangeText={jest.fn()}
                placeholder="Enter your username"
                style={{ backgroundColor: '#FFFFFF' }}
            />
        );
        const input = getByPlaceholderText('Enter your username');

        expect(input.props.style).toEqual(
            expect.arrayContaining([
                expect.objectContaining({ backgroundColor: '#FFFFFF' }),
            ])
        );
    });

    it('exposes the correct accessibility properties', async () => {
        const { getByLabelText } = await render(
            <CustomInputText
                text="Username"
                value=""
                onChangeText={jest.fn()}
                placeholder="Enter your username"
                accessibilityLabel="Username field"
                accessibilityHint="Enter your username"
            />
        );
        const input = getByLabelText('Username field');

        expect(input.props.accessibilityLabel).toBe('Username field');
        expect(input.props.accessibilityHint).toBe('Enter your username');
    });
});