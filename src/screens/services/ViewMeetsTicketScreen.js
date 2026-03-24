import React, {useContext, useEffect, useState} from 'react';
import {Center, ScrollView, Heading, Text, Flex, Box, useToast} from "native-base";
import {ImageBackground} from "react-native";
import axios from "axios";
import "@utils/i18n";
import {useTranslation} from "react-i18next";
import {AuthContext} from "@context/AuthContext";
import Spinner from "react-native-loading-spinner-overlay";
import IconButton from "@components/globals/IconButton";
import {useRoute} from "@react-navigation/native";
import {BASE_URL, SUFFIX_TICKETS_URL, SUFFIX_SECTION_URL, SUFFIX_USER_CLIENT_URL} from "@utils/config";
import MeetCardComponent from "@components/services/MeetCardComponent";
import ScrollViewFatherComponent from "@components/globals/ScrollViewFatherComponent";


const ViewMeetsTicketScreen = (props) => {

    const [callState, setCallState] = useState([]);
    const [callTicket, setCallTicket] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const {navigation} = props;

    const toast = useToast();

    const {userInfo} = useContext(AuthContext);

    const {t} = useTranslation();

    const route = useRoute();

    const goToCreateMeet = (id) => {
        navigation.navigate("AddMeetTicket", {ticketId: id});
    }

    const goToEditMeet = (id, startDate, endDate, ticketId) => {
        navigation.navigate("EditMeetTicket", {callId: id, startDate: startDate, endDate: endDate, ticketId: ticketId});
    }

    const joinMeet = (data) => {
        navigation.navigate("JoinCallTicket", {data: data});
    }

    const getCalls = async (url) => {
        setIsLoading(true);
        await axios
            .get(url, {
                headers: {
                    Authorization: `Bearer ${userInfo.data.access_token}`,
                },
            })
            .then((response) => {
                setCallTicket(response.data.data.calls);
                console.log('Calls ticket', response.data.data.calls);
                setIsLoading(false);
            })
            .catch((error) => {
                console.log('Call ticket', error);
                setIsLoading(false);
            });
    }

    const getCallState = async (url) => {
        setIsLoading(true);
        await axios
            .get(url,
                {headers: {Authorization: `Bearer ${userInfo.data.access_token}`}})
            .then((response) => {
                setCallState(response.data.data.statesCall);
                // console.log('States call', response.data.data.statesCall);
                setIsLoading(false);
            })
            .catch((error) => {
                console.log('State Call', error);
                setIsLoading(false);
            });
    }

    const cancelMeet = async (id) => {
        setIsLoading(true);
        await axios
            .post(`${BASE_URL}/${SUFFIX_TICKETS_URL}/cancelCall`,
                {
                    call_id: id
                }, {
                    headers: {
                        Authorization: `Bearer ${userInfo.data.access_token}`,
                    },
                })
            .then((response) => {
                console.log('Cancel meet', response.data);
                if (response.data.status) {
                    getCalls(`${BASE_URL}/${SUFFIX_TICKETS_URL}/calls?ticket_id=${route.params.ticketId}`);
                    toast.show({
                        render: () => {
                            return (
                                <Box px="2" py="1" rounded="sm" bg={`success.400`} mb={2}>
                                    <Text fontSize='md' color='white'>{t('meets.cancelSuccess')}</Text>
                                </Box>
                            )
                        }
                    })
                } else {
                    toast.show({
                        render: () => {
                            return (
                                <Box px="2" py="1" rounded="sm" bg={`danger.400`} mb={2}>
                                    <Text fontSize='md' color='white'>{t('meets.cancelError')}</Text>
                                </Box>
                            )
                        }
                    })
                }
                setIsLoading(false);
            })
            .catch((error) => {
                console.log('Cancel meet', error);
                setIsLoading(false);
            });
    }

    useEffect(() => {
        if (userInfo.data.typeU_id === 1) {
            getCallState(`${BASE_URL}/${SUFFIX_TICKETS_URL}/myCalls`);
        } else {
            getCallState(`${BASE_URL}/${SUFFIX_USER_CLIENT_URL}/${SUFFIX_TICKETS_URL}/myCalls`);
        }
    }, []);

    useEffect(() => {
        return navigation.addListener('focus', () => {
            if (userInfo.data.typeU_id === 1) {
                getCalls(`${BASE_URL}/${SUFFIX_TICKETS_URL}/calls?ticket_id=${route.params.ticketId}`);
            } else {
                getCalls(`${BASE_URL}/${SUFFIX_USER_CLIENT_URL}/${SUFFIX_TICKETS_URL}/calls?ticket_id=${route.params.ticketId}`);
            }
        });
    }, [navigation]);

    return (
        <ScrollViewFatherComponent padding={5}>
            {
                isLoading ? <Spinner visible={isLoading}/> : null
            }
            {
                callTicket.length !== 0 ?
                    callTicket.map((item, index) => (
                        <MeetCardComponent
                            key={index}
                            data={item}
                            statusArray={callState}
                            support={item.support}
                            client={item.client}
                            edit={item.edit}
                            join={joinMeet}
                            cancelState={item.cancel}
                            cancel={cancelMeet}
                            editHandler={goToEditMeet}
                            ticketId={route.params.ticketId}
                            someAction={item.some_action}
                            joinAction={item.join}
                        />
                    )) : <Heading my={5}>{t('calls.noCalls')}</Heading>
            }
        </ScrollViewFatherComponent>
    )
}

export default ViewMeetsTicketScreen;

