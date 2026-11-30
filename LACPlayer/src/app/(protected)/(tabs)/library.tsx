import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useMediaCenter } from '@/hooks/useMediaCenter';
import { router } from 'expo-router';
import MediaDetails from '@/components/cards/media-details';
import MediaCard from '@/components/cards/media-card';
import libraryData from '@/assets/data/library-mock.json';
import CustomInputText from '@/components/inputText';
import { Media } from '@/types/media';

export default function Library() {
    const [selectedMedia, setSelectedMedia] = useState(null);
    const [searchValue, setSearchValue] = useState<string>('');
    const [filterValue, setFilterValue] = useState<string | null>(null);
    const [medias, setMedias] = useState<Media[] | null>([
        ...libraryData.movies,
        ...libraryData.series,
        ...libraryData.podcasts,
        ...libraryData.music,
    ]);
    const { center } = useMediaCenter();

    const allMedia = [
        ...libraryData.movies,
        ...libraryData.series,
        ...libraryData.podcasts,
        ...libraryData.music,
    ];

    const filterOptions = ["Music", "Movies", "Series", "Podcasts"];

    function handleFilterSelection(option: string) {
        const newFilter = filterValue === option ? null : option;

        setFilterValue(newFilter);
        handleCardDisplay(newFilter);
    }

    function handleCardDisplay(filter: string | null) {
        let allMedias = null;
        switch (filter) {
            case "Music":
                allMedias = [...libraryData.music];
                break;
            case "Movies":
                allMedias = [...libraryData.movies];
                break;
            case "Series":
                allMedias = [...libraryData.series];
                break;
            case "Podcasts":
                allMedias = [...libraryData.podcasts];
                break;
            case null:
                allMedias = [
                    ...libraryData.movies,
                    ...libraryData.series,
                    ...libraryData.podcasts,
                    ...libraryData.music,
                ];
                break;
        }
        setMedias(allMedias);
    }

    return (
        <SafeAreaView style={styles.screen}>
            <View style={styles.header}>
                <Text style={styles.title}>
                    Library
                </Text>
                <Text style={styles.light_text}>
                    {center?.name} · Connected
                </Text>
                <CustomInputText 
                    isText={false} 
                    placeholder='Search media...'
                    onChangeText={setSearchValue}
                    value={searchValue}
                    text=''
                />
                <View style={styles.filter_container}>
                    {filterOptions.map((option) => (
                        <Pressable
                            style={[
                                styles.filter_buttons,
                                filterValue === option && {backgroundColor: '#2B2D42'}
                            ]}
                            onPress={() => handleFilterSelection(option)}
                            key={option}
                        >
                            <Text 
                                style={[
                                    styles.filter_text,
                                    filterValue === option && {color: '#FFFFFF'}
                                ]}
                            >
                                {option}
                            </Text>
                        </Pressable>
                    ))}
                </View>
            </View>
            <ScrollView
                style={styles.content_container}
                contentContainerStyle={styles.cards}
            >
                {medias?.map((media) => (
                    <MediaCard
                        key={media.id}
                        media={media}
                        onPress={() => router.push({
                            pathname: '/media',
                            params: {
                                media: JSON.stringify(media),
                            },
                        })}
                    />
                ))}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 30,
    },
    header: {
        gap: 10,
        marginBottom: 20,
    },
    container: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        gap: 10
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        fontFamily: 'bebas neue',
        color: '#2B2D42'
    },
    light_text: {
        fontSize: 14,
        fontFamily: 'inter',
        color: '#5C6378'
    },
    button_text: {
        color: '#FFFFFF',
        fontSize: 24,
    },
    content_container: {
        paddingTop: 8,
        flex: 1,
        width: '100%',
        borderTopWidth: 1,
        borderTopColor: '#e9d8d8',
    },
    cards: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-evenly',
        alignContent: 'flex-start',
        gap: 10,
        paddingVertical: 10,
    },
    filter_buttons: {
        height: 44,
        backgroundColor: 'rgba(164, 165, 180, 0.29)',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 6,
        padding: 8,
    },
    filter_text: {
        fontSize: 13,
        fontFamily: 'inter',
        color: '#2B2D42',
        fontWeight: '500',
    },
    filter_container: {
        flexDirection: 'row',
        justifyContent: 'space-evenly'
    },
});
