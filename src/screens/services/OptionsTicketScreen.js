import React, {useState, useEffect, useContext} from 'react';
import {Box, Link, Text, useToast} from 'native-base'
import ViewFatherComponent from "@components/globals/ViewFatherComponent";
import axios from "axios";
import {BASE_URL, SUFFIX_TICKETS_URL, SUFFIX_USER_CLIENT_URL} from "@utils/config";
import {useRoute} from "@react-navigation/native";
import {AuthContext} from "@context/AuthContext";
import {useTranslation} from "react-i18next";


const OptionsTicketScreen = (props) => {

    const [isLoading, setIsLoading] = useState(false);

    const toast = useToast();
    const {navigation} = props;

    const {userInfo} = useContext(AuthContext);
    const route = useRoute();
    const {t} = useTranslation();

    const closeTickets = async (id) => {
        setIsLoading(true);
        await axios
            .post(`${BASE_URL}/${SUFFIX_USER_CLIENT_URL}/${SUFFIX_TICKETS_URL}/closed`,
                {ticket_id: id},
                {headers: {'Authorization': `Bearer ${userInfo.data.access_token}`}})
            .then(res => {
                console.log('Close ticket ', res.data);
                if (res.data.status) {
                    toast.show({
                        render: () => {
                            return <Box px="2" py="1" rounded="sm" bg='success.400' mb={2}>
                                <Text fontSize='md' color='white'>{t('services.closeSuccess')}</Text>
                            </Box>
                        }
                    })
                    navigation.navigate('ViewTicket');
                } else {
                    toast.show({
                        render: () => {
                            return <Box px="2" py="1" rounded="sm" bg='danger.400' mb={2}>
                                <Text fontSize='md' color='white'>{t('services.closeError')}</Text>
                            </Box>
                        }
                    })
                }
                setIsLoading(false);
            }).catch(err => {
                    console.log('Close ticket error', err);
                    setIsLoading(false);
                }
            );
    }

    const reOpenTickets = async (id) => {
        setIsLoading(true);
        await axios
            .post(`${BASE_URL}/${SUFFIX_USER_CLIENT_URL}/${SUFFIX_TICKETS_URL}/reopening`,
                {ticket_id: id},
                {headers: {'Authorization': `Bearer ${userInfo.data.access_token}`}})
            .then(res => {
                if (res.data.status) {
                    toast.show({
                        render: () => {
                            return <Box px="2" py="1" rounded="sm" bg='success.400' mb={2}>
                                <Text fontSize='md' color='white'>{t('services.reopenSuccess')}</Text>
                            </Box>
                        }
                    })
                    navigation.navigate('ViewTicket');
                } else {
                    toast.show({
                        render: () => {
                            return <Box px="2" py="1" rounded="sm" bg='danger.400' mb={2}>
                                <Text fontSize='md' color='white'>{t('services.reopenError')}</Text>
                            </Box>
                        }
                    })
                    setIsLoading(false);
                }
                console.log('Response', res.data);
            }).catch(err => {
                console.log('Reopen ticket error', err);
                setIsLoading(false);
            });
    }

    return (
        <ViewFatherComponent>
            <Link onPress={()=> closeTickets(route.params.ticketId)}>
                <Text>Close Ticket</Text>
            </Link>
        </ViewFatherComponent>
    )
}

export default OptionsTicketScreen