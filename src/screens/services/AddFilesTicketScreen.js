import React, {useEffect, useState, useContext} from 'react';
import {ScrollView, Center, Text, Heading, useToast, Box} from 'native-base';
import {ImageBackground} from "react-native";
import axios from "axios";
import CustomInputFile from "@components/customInputs/CustomInputFile";
import {BASE_URL, SUFFIX_TICKETS_URL} from "@utils/config";
import {AuthContext} from "@context/AuthContext";
import {useRoute} from "@react-navigation/native";
import "@utils/i18n";
import {useTranslation} from "react-i18next";
import ButtonCustom from "@components/globals/ButtonCustom";
import Spinner from "react-native-loading-spinner-overlay";
import ScrollViewFatherComponent from "@components/globals/ScrollViewFatherComponent";

const AddFilesTicketScreen = (props) => {

    const [files, setFiles] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const {userInfo} = useContext(AuthContext);
    const route = useRoute();

    const {navigation} = props;
    const toast = useToast();

    const {t} = useTranslation();

    const saveFiles = async (data) => {
        setIsLoading(true);
        await axios
            .post(`${BASE_URL}/${SUFFIX_TICKETS_URL}/uploadFiles/`,
                data,
                {headers: {'Authorization': `Bearer ${userInfo.data.access_token}`}})
            .then(response => {
                setIsLoading(false)
                console.log('Upload Files', response.data);
                if (response.data.status) {
                    toast.show({
                        render: () => {
                            return <Box px="2" py="1" rounded="sm" bg='success.400' mb={2}>
                                <Text fontSize='md' color='white'>{t('services.successFiles')}</Text>
                            </Box>
                        }
                    })
                    goToTickets();
                } else {
                    toast.show({
                        render: () => {
                            return <Box px="2" py="1" rounded="sm" bg='danger.400' mb={2}>
                                <Text fontSize='md' color='white'>{t('services.errorFiles')}</Text>
                            </Box>
                        }
                    })
                }
            }).catch(error => {
                setIsLoading(false);
                console.log(error);
            });
    }

    const goToTickets = () => {
        navigation.navigate('ViewFilesTicket', {ticketId: route.params.ticketId});
    }

    const dataFiles = () => {
        let data = {
            ticket_id: route.params.ticketId,
        };

        for (let i = 0; i < files.length; i++) {
            data[`file_${i + 1}`] = files[i];
        }

        return data;
    }

    if (isLoading) {
        return (
            <Spinner
                visible={isLoading}
            />
        );
    }

    console.log('Ticket id', route.params.ticketId);

    return (
        <ScrollViewFatherComponent>
            <Heading textAlign='center' my={5}> {`${t('services.addFiles')} ${t('services.service')} ${route.params.ticketId}`}</Heading>
            <CustomInputFile dataFile={setFiles}/>
            <ButtonCustom
                title={t('services.saveFiles')}
                handler={() => saveFiles(dataFiles())}
            />
        </ScrollViewFatherComponent>
    )
}

export default AddFilesTicketScreen;