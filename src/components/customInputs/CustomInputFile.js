import React, {useState, useEffect} from 'react';
import {Text, View, Flex, Button, Icon, Stack} from "native-base";
import * as DocumentPicker from 'expo-document-picker';
import "@utils/i18n";
import {useTranslation} from "react-i18next";
import {Ionicons, FontAwesome} from "@expo/vector-icons";
import * as FileSystem from 'expo-file-system';
import {Platform} from "react-native";

export default function CustomInputFile({dataFile}) {

    const [files, setFiles] = useState([]);
    const [filesBase64, setFilesBase64] = useState([]);

    const {t} = useTranslation();

    const handleChooseDocument = () => {

        DocumentPicker.getDocumentAsync({
            base64: true,
            type: [
                'application/pdf',
                'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                'image/*',
            ],
            copyToCacheDirectory: true,
            multiple: true
        }).then((data) => {
                if (data.type === 'success') {
                    let mimeType = data.mimeType;
                    FileSystem.readAsStringAsync(data.uri, {
                        encoding: FileSystem.EncodingType.Base64
                    }).then((data) => {
                        setFilesBase64(filesBase64 => [...filesBase64, `data:${mimeType};base64,${data}`]);
                    });
                    setFiles([...files, data]);
                }
            }
        );
    }

    useEffect(() => {
        dataFile(filesBase64);
        console.log('Base 64',filesBase64);
        // console.log('Files',files);
    }, [filesBase64]);

    return (
        <View>
            <Stack bg='lightText' borderRadius={10} p={files === [] ? 2 : 0} my={3}>
                {
                    files !== undefined && files.map((item, index) => {
                        return (
                            <Flex my={2} direction='row' justify='space-between' align='center' p={3} key={index}>
                                <Flex direction='row' align='center'>
                                    <Icon
                                        as={FontAwesome}
                                        name={item.mimeType === 'application/pdf' ? 'file-pdf-o' :
                                            item.mimeType === 'application/msword' || item.mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ? 'file-word-o' :
                                                item.mimeType === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ? 'file-excel-o' :
                                                    'file-image-o'}
                                        size="6"
                                        color={item.mimeType === 'application/pdf' ? 'danger.400' :
                                            item.mimeType === 'application/msword' || item.mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ? 'info.400' :
                                                item.mimeType === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ? 'success.400' :
                                                    'dc.400'}
                                    />
                                    <Text ml={2}>{item.name}</Text>
                                </Flex>
                                <Button bg='danger.400' onPress={() => {
                                    setFiles(files.filter((file, i) => i !== index));
                                }}>
                                    <Icon
                                        as={Ionicons}
                                        name={Platform.OS === 'ios' ? 'ios-trash' : 'md-trash'}
                                        size="4"
                                        color={'white'}
                                    />
                                </Button>
                            </Flex>
                        )
                    })
                }
            </Stack>

            <Button variant='outline' borderColor='dc.400' borderRadius={50} onPress={handleChooseDocument}
                    isDisabled={files.length >= 3 ? true : false}>
                <Flex direction='row' align='center' justify='center'>
                    <Icon
                        as={Ionicons}
                        name={Platform.OS === 'ios' ? 'ios-file-tray' : 'md-file-tray'}
                        size="4"
                        color={'black'}
                    />
                    <Text ml={3} >{t('services.addFiles')}</Text>
                </Flex>
            </Button>
        </View>
    );
}