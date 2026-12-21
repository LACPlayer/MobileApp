import { render, fireEvent } from '@testing-library/react-native';
import { router } from 'expo-router';
import { useMediaCenter } from '@/hooks/useMediaCenter';
import Library from '@/app/(protected)/(tabs)/library';
import libraryData from '@/assets/data/library-mock.json';

jest.mock('@/hooks/useMediaCenter', () => ({
    useMediaCenter: jest.fn(),
}));

jest.mock('expo-router', () => ({
    router: {
        push: jest.fn(),
    },
    usePathname: jest.fn(() => '/library'),
}));

jest.mock('@/components/cards/media-card', () => {
    const React = require('react');
    const { Pressable, Text } = require('react-native');

    return function MockMediaCard({ media, onPress }: any) {
        return React.createElement(
            Pressable,
            {
                testID: `media-card-${media.id}`,
                onPress,
            },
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

jest.mock('@/components/inputText', () => () => null);
jest.mock('@/components/button', () => () => null);
jest.mock('@/assets/images/shareIcon.svg', () => () => null);
jest.mock('@/assets/images/cancelIcon.svg', () => () => null);
jest.mock('@/assets/images/settingsIcon.svg', () => () => null);

describe('Library page', () => {
    const allMedias = [
        ...libraryData.movies,
        ...libraryData.series,
        ...libraryData.podcasts,
        ...libraryData.music,
    ];

    beforeEach(() => {
        jest.clearAllMocks();

        (useMediaCenter as jest.Mock).mockReturnValue({
            center: { name: 'Test center' },
        });
    });

    it.each([
        ['Music', libraryData.music.length],
        ['Movies', libraryData.movies.length],
        ['Series', libraryData.series.length],
        ['Podcasts', libraryData.podcasts.length],
    ])('filters the media by %s', async (filter, expectedCount) => {
        const { getByLabelText, getAllByTestId } = await render(<Library />);

        await fireEvent.press(getByLabelText(filter));
        expect(getAllByTestId(/^media-card-/)).toHaveLength(expectedCount);
    });

    it('displays all media when pressing the selected filter again', async () => {
        const { getByLabelText, getAllByTestId } = await render(<Library />);

        await fireEvent.press(getByLabelText('Music'));
        await fireEvent.press(getByLabelText('Music'));
        expect(getAllByTestId(/^media-card-/)).toHaveLength(allMedias.length);
    });

    it('navigates to the media page when pressing a MediaCard', async () => {
        const { getByTestId } = await render(<Library />);
        const media = libraryData.movies[0];

        await fireEvent.press(getByTestId(`media-card-${media.id}`));
        expect(router.push).toHaveBeenCalledWith({
            pathname: '/media',
            params: {
                media: JSON.stringify(media),
            },
        });
    });
});
