import React, {useEffect, useState, useContext} from "react";
import {Flex, Icon, Link, Stack, Text} from "native-base";
import * as WebBrowser from 'expo-web-browser';
import {useRoute} from "@react-navigation/native";
import "@utils/i18n";
import {useTranslation} from "react-i18next";
import ScrollViewFatherComponent from "@components/globals/ScrollViewFatherComponent";
import axios from "axios";
import {BASE_URL, SUFFIX_TICKETS_URL, SUFFIX_USER_CLIENT_URL} from "@utils/config";
import {AuthContext} from "@context/AuthContext";
import {FontAwesome} from "@expo/vector-icons";

const ViewFilesTicketScreen = (props) => {

    const [media, setMedia] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const {userInfo} = useContext(AuthContext);
    const route = useRoute();
    const {t} = useTranslation();
    const {navigation} = props;

    const openExternalLink = async (url) => {
        await WebBrowser.openBrowserAsync(url);
    }

    const getTickets = async (url) => {
        setIsLoading(true);
        await axios
            .get(url,
                {headers: {'Authorization': `Bearer ${userInfo.data.access_token}`}})
            .then(res => {
                setMedia(res.data.data.ticket.media);
                console.log('Media ', res.data.data.ticket.media);
                // console.log(res.data.data);
                setIsLoading(false);
            }).catch(err => {
                    console.log('Get tickets error', err);
                    setIsLoading(false);
                }
            );
    }

    useEffect(() => {
        return navigation.addListener('focus', () => {
            if (userInfo.data.typeU_id === 1) {
                getTickets(`${BASE_URL}/${SUFFIX_TICKETS_URL}/detail/${route.params.ticketId}`);
            } else {
                getTickets(`${BASE_URL}/${SUFFIX_USER_CLIENT_URL}/${SUFFIX_TICKETS_URL}/detail/${route.params.ticketId}`);
            }
        });
    }, [navigation]);

    return (
        <ScrollViewFatherComponent>
            {media.length === 0 ?
                <Text py={5}>
                    {t('services.noFilesAttached')}
                </Text>
                : media.map((item, index) => (
                    <Link key={index} bg='lightText' p={3} borderRadius={10} w='100%' my={3}
                          onPress={() => openExternalLink(`https://${item.original_url}`)} isExternal>
                        <Flex direction='row' align='center' w='100%'>
                            <Icon
                                as={FontAwesome}
                                name={item.mime_type === 'application/pdf' ? 'file-pdf-o' :
                                    item.mime_type === 'application/msword' || item.mime_type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ? 'file-word-o' :
                                        item.mime_type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ? 'file-excel-o' :
                                            'file-image-o'}
                                size="6"
                                color={item.mime_type === 'application/pdf' ? 'danger.400' :
                                    item.mime_type === 'application/msword' || item.mime_type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ? 'info.400' :
                                        item.mime_type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ? 'success.400' :
                                            'dc.400'}
                            />
                            <Text ml={2} w='90%'>{item.file_name.slice(0,25) + item.file_name.slice(-5)}</Text>
                        </Flex>
                    </Link>
                ))}
        </ScrollViewFatherComponent>
    );
}

export default ViewFilesTicketScreen;