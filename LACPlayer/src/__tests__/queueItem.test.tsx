import { render, fireEvent } from '@testing-library/react-native';
import { MediaQueue } from '@/contexts/queueContext';
import QueueItem from '@/components/queueItem';

jest.mock('@/components/appText', () => {
    const React = require('react');
    const { Text } = require('react-native');

    return function MockAppText({ children, ...props }: any) {
        return React.createElement(Text, props, children);
    };
});

jest.mock('react-native-gesture-handler', () => ({
    GestureDetector: ({ children }: any) => children,
    usePanGesture: () => ({}),
}));

jest.mock('react-native-reanimated', () => ({
    __esModule: true,
    default: {
        View: require('react-native').View,
    },
    useSharedValue: (value: any) => ({ value }),
    useAnimatedStyle: () => ({}),
}));

jest.mock('react-native-worklets', () => ({
    scheduleOnRN: jest.fn(),
}));

jest.mock('@/assets/images/cancelIcon.svg', () => () => null);
jest.mock('@/assets/images/arrowQueueDown.svg', () => () => null);
jest.mock('@/assets/images/arrowQueueUp.svg', () => () => null);

describe('QueueItem component', () => {
    const media: MediaQueue = {
        title: 'Test media',
        durationSeconds: 180,
    } as MediaQueue;

    let setMediaList: jest.Mock;
    let setCurrentIndex: jest.Mock;
    let setPreviousIndex: jest.Mock;
    let moveQueueItem: jest.Mock;

    beforeEach(() => {
        jest.clearAllMocks();

        setMediaList = jest.fn();
        setCurrentIndex = jest.fn();
        setPreviousIndex = jest.fn();
        moveQueueItem = jest.fn();
    });

    const renderQueueItem = (
        index = 1,
        listLength = 3,
    ) => render(
        <QueueItem
            media={media}
            setMediaList={setMediaList}
            index={index}
            currentIndex={null}
            setCurrentIndex={setCurrentIndex}
            previousIndex={null}
            setPreviousIndex={setPreviousIndex}
            listLength={listLength}
            moveQueueItem={moveQueueItem}
        />
    );

    it('moves the media one position up', async () => {
        const { getByLabelText } = await renderQueueItem(1, 3);

        fireEvent.press(getByLabelText('Move up'));
        expect(moveQueueItem).toHaveBeenCalledWith(1, 0);
    });

    it('does not move the media up if it is the first item', async () => {
        const { getByLabelText } = await renderQueueItem(0, 3);

        fireEvent.press(getByLabelText('Move up'));
        expect(moveQueueItem).not.toHaveBeenCalled();
    });

    it('moves the media one position down', async () => {
        const { getByLabelText } = await renderQueueItem(1, 3);

        fireEvent.press(getByLabelText('Move down'));
        expect(moveQueueItem).toHaveBeenCalledWith(1, 2);
    });

    it('does not move the media down if it is the last item', async () => {
        const { getByLabelText } = await renderQueueItem(2, 3);

        fireEvent.press(getByLabelText('Move down'));
        expect(moveQueueItem).not.toHaveBeenCalled();
    });

    it('removes the media from the queue', async () => {
        const { getByLabelText } = await renderQueueItem(1, 3);

        fireEvent.press(getByLabelText('Remove Test media from queue'));
        expect(setMediaList).toHaveBeenCalledTimes(1);

        const updateList = setMediaList.mock.calls[0][0];
        const previousList = [
            { title: 'First media', durationSeconds: 120 },
            { title: 'Test media', durationSeconds: 180 },
            { title: 'Last media', durationSeconds: 240 },
        ];

        expect(updateList(previousList)).toEqual([
            { title: 'First media', durationSeconds: 120 },
            { title: 'Last media', durationSeconds: 240 },
        ]);
    });

    it('only removes media with the same title and duration', async () => {
        const { getByLabelText } = await renderQueueItem(1, 3);

        fireEvent.press(getByLabelText('Remove Test media from queue'));
        expect(setMediaList).toHaveBeenCalledTimes(1);

        const updateList = setMediaList.mock.calls[0][0];
        const previousList = [
            { title: 'Test media', durationSeconds: 120 },
            { title: 'Test media', durationSeconds: 180 },
            { title: 'Another media', durationSeconds: 180 },
        ];

        expect(updateList(previousList)).toEqual([
            { title: 'Test media', durationSeconds: 120 },
            { title: 'Another media', durationSeconds: 180 },
        ]);
    });

    it('displays the media title and duration', async () => {
        const { getByText } = await renderQueueItem();

        expect(getByText('Test media')).toBeTruthy();
        expect(getByText('3:00')).toBeTruthy();
    });
});