import { View, Text, StyleSheet, ScrollView, Pressable, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useMediaCenter } from '@/hooks/useMediaCenter';
import { router, usePathname } from 'expo-router';
import { Media } from '@/types/media';
import MediaCard from '@/components/cards/media-card';
import libraryData from '@/assets/data/library-mock.json';
import CustomInputText from '@/components/inputText';
import ShareIcon from '@/assets/images/shareIcon.svg';
import CancelIcon from "@/assets/images/cancelIcon.svg";
import SettingsIcon from "@/assets/images/settingsIcon.svg";
import CustomButton from '@/components/button';
import * as DocumentPicker from 'expo-document-picker';
import AppText from '@/components/AppText';

export default function Library() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchValue, setSearchValue] = useState<string>('');
    const [videoLink, setVideoLink] = useState<string>('');
    const [filterValue, setFilterValue] = useState<string | null>(null);
    const [medias, setMedias] = useState<Media[] | null>([
        ...libraryData.movies,
        ...libraryData.series,
        ...libraryData.podcasts,
        ...libraryData.music,
    ]);
    const { center } = useMediaCenter();
    const filterOptions = ["Music", "Movies", "Series", "Podcasts"];
    const pathname = usePathname();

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

    async function handleUploadMusic() {
        const result = await DocumentPicker.getDocumentAsync({
            type: ["audio/mpeg", "audio/wav", "audio/aac", "audio/mp4", "audio/flac"],
        })
        console.log("Result from picker: ", result);
    }

    return (
        <SafeAreaView style={styles.screen}>
            <View style={styles.header}>
                <View style={{flexDirection: 'row', justifyContent: 'space-between',}}>
                    <View>
                        <AppText style={styles.title}>
                            Library
                        </AppText>
                        <AppText style={styles.light_text}>
                            {center?.name} · Connected
                        </AppText>
                    </View>
                    <View style={{flexDirection: 'row'}}>
                        <Pressable
                            onPress={() => setIsModalOpen(true)}
                            accessible
                            accessibilityRole="button"
                            accessibilityLabel="Share media"
                            style={({ pressed }) => [
                                styles.icon_button,
                                { opacity: pressed ? 0.5 : 1 },
                            ]}
                        >
                            <ShareIcon
                                width={32}
                                height={32}
                                color={'#2B2D42'}
                            />
                        </Pressable>
                        <Pressable
                            onPress={() => router.push({
                                pathname: "/(protected)/text-size-selection",
                                params: { returnTo: pathname },
                            })}
                            accessible
                            accessibilityRole="button"
                            accessibilityLabel="Text display settings"
                            style={({ pressed }) => [
                                styles.icon_button,
                                { opacity: pressed ? 0.5 : 1 },
                            ]}
                        >
                            <SettingsIcon
                                width={32}
                                height={32}
                                color={'#2B2D42'}
                            />
                        </Pressable>
                    </View>
                </View>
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
                            accessible
                            accessibilityRole="button"
                            accessibilityState={{
                                selected: filterValue === option,
                            }}
                            accessibilityLabel={option}
                            key={option}
                        >
                            <AppText 
                                style={[
                                    styles.filter_text,
                                    filterValue === option && {color: '#FFFFFF'}
                                ]}
                            >
                                {option}
                            </AppText>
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
            <Modal
                visible={isModalOpen}
                transparent
                animationType="fade"
                onRequestClose={() => setIsModalOpen(false)}
            >
                <View style={styles.overlay}>
                    <Pressable
                        style={StyleSheet.absoluteFill}
                        accessible={false}
                        onPress={() => setIsModalOpen(false)}
                    />
                    <View style={styles.modal_container}>
                        <View style={styles.modal_header}>
                            <Pressable
                                onPress={() => setIsModalOpen(false)}
                                accessible={true}
                                accessibilityRole="button"
                                accessibilityLabel="Close"
                                accessibilityHint="Closes the modal"
                                style={styles.close_button}
                            >
                                <CancelIcon width={24} height={24} />
                            </Pressable>
                        </View>
                        <View style={{gap: 20}}>
                            <AppText style={[styles.title, {textAlign: 'center',}]}>
                                Past link to video or choose music from device
                            </AppText>
                            <CustomInputText
                                isText={true} 
                                placeholder='Past link to video...'
                                onChangeText={setVideoLink}
                                value={videoLink}
                                text="Past link: "
                                accessibilityLabel="Lien de la vidéo"
                                accessibilityHint="Saisissez ou collez le lien de la vidéo à envoyer au centre multimédia"
                            />
                            <CustomButton
                                text='Send link to center'
                                height={50}
                                fontSize={18}
                                onPress={() => console.log("Send link to center")}
                                type='primary'
                            />
                            <View style={styles.modal_or}>
                                <View style={styles.modal_line}/>
                                <AppText style={[styles.light_text, {textAlign: 'center',}]}>Or</AppText>
                                <View style={styles.modal_line}/>
                            </View>
                            <CustomButton
                                text='Upload music from file'
                                height={50}
                                fontSize={18}
                                onPress={handleUploadMusic}
                                type='darkBlue'
                            />
                        </View>
                    </View>
                </View>
            </Modal>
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
        height: 48,
        backgroundColor: '#606594',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 6,
        padding: 8,
    },
    filter_text: {
        fontSize: 13,
        fontFamily: 'inter',
        color: '#FFFFFF',
        fontWeight: '500',
    },
    filter_container: {
        flexDirection: 'row',
        justifyContent: 'space-evenly'
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 15,
    },
    modal_container: {
        backgroundColor: '#f3f3f3',
        borderRadius: 8,
        padding: 25,
    },
    modal_text: {
        color: '#2B2D42',
        fontSize: 14,
        fontWeight: '600',
        textAlign: 'center',
    },
    modal_line: {
        flex: 1,
        height: 1,
        backgroundColor: 'rgba(164, 165, 180, 0.29)',
    },
    modal_or: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 10,
        alignItems: 'center',
    },
    icon_button: {
        width: 48,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
    },
    close_button: {
        width: 48,
        height: 48,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modal_header: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        width: '100%',
        marginBottom: 10,
    },
});
