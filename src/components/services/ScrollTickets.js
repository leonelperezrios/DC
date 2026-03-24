import React, {useContext, useEffect, useState} from 'react';
import {Center} from "native-base";
import {ActivityIndicator, FlatList, StyleSheet, Text, View} from "react-native";
import axios from "axios";
import {
    BASE_URL,
    SUFFIX_CLIENTS_URL,
    SUFFIX_TICKETS_CLIENT_URL,
    SUFFIX_TICKETS_URL,
    SUFFIX_USER_CLIENT_URL
} from "@utils/config";
import {AuthContext} from "@context/AuthContext";
import {useRoute} from "@react-navigation/native";
import "@utils/i18n";
import {useTranslation} from "react-i18next";
import TicketComponent from "@components/services/TicketComponent";
import defaultLang from "@utils/defaultLang";

const ScrollTickets = ({navigate, edit, upload, navigation}) => {
    const [tickets, setTickets] = useState([]);
    const [nextUrl, setNextUrl] = useState();
    const [to, setTo] = useState();
    const [total, setTotal] = useState();
    const [currentPage, setCurrentPage] = useState(1);
    const [isLoading, setIsLoading] = useState(false);

    const {userInfo} = useContext(AuthContext);
    const {t} = useTranslation();

    const route = useRoute();

    const getTicketsClient = async (url) => {
        setIsLoading(true);
        await axios.get(url,
            {headers: {Authorization: `Bearer ${userInfo.data.access_token}`}})
            .then(response => {
                // setTickets(response.data.data.data);
                setTickets([...tickets, ...response.data.data.data]);
                // console.log('Tickets',response.data.data.data)
                console.log('current Page',currentPage);
                setNextUrl(response.data.data.next_page_url);
                setTo(response.data.data.to);
                setTotal(response.data.data.total);
                setIsLoading(false);
            }).catch(error => {
                console.log('Get tickets',error);
                setIsLoading(false);
            })
    };

    const obtainData = async (token, id) => {
        await token;
        await id;
        getTicketsClient(token, id);
    };

    useEffect(() => {
        return navigation.addListener('focus', () => {
            if (userInfo.data.typeU_id === 3) {
                obtainData(`${BASE_URL}/${SUFFIX_CLIENTS_URL}/${SUFFIX_TICKETS_CLIENT_URL}?page=${currentPage}&client_id=${route.params.id}`);
            } else {
                getTicketsClient(`${BASE_URL}/${SUFFIX_USER_CLIENT_URL}/${SUFFIX_TICKETS_URL}?page=${currentPage}&&language=${defaultLang}`);
            }
        })
    }, [currentPage, navigation]);

    const renderItem = ({item}) => {

        return (
            <Center my={3} borderRadius={20} bg={'lightText'}>
                <TicketComponent
                    id={item.id}
                    subject={item.subject}
                    name={item.name_user}
                    priority={item.priority_id}
                    sectionName={item.section.name}
                    stateTicket={item.state_ticket}
                    navigate={navigate}
                    client={item.client !== null ? item.client.name : ''}
                />
            </Center>
        )
    };

    const renderLoader = () => {
        return (

            <View style={styles.containerIndicatorStyle}>
                {
                    isLoading ?
                        <ActivityIndicator size='large' color='#afafaf'/> :
                        <Center mb={5} w='100%' bg={'success.400'} borderRadius={20} h={10}>
                            <View>
                                <Text>{t('services.noMoreServices')}</Text>
                            </View>
                        </Center>
                }
            </View>
        )
    };

    const loadMoreItem = () => {
        setCurrentPage(currentPage + 1)
    };

    return (
        < FlatList
            data={tickets}
            showsVerticalScrollIndicator={false}
            renderItem={renderItem}
            keyExtractor={(item => `${item.subject}-${item.created_at}-${Math.random().toFixed(4) * 100}`)}
            removeClippedSubviews={false}
            updateCellsBatchingPeriod={50}
            ListFooterComponent={renderLoader}
            onEndReached={nextUrl && loadMoreItem}
            onEndReachedThreshold={5}
            initialNumToRender={10}
            style={{
                paddingHorizontal: 20
            }}
        />
    );


}

const styles = StyleSheet.create({
    containerIndicatorStyle: {
        paddingBottom: 70,
        flexDirection: "row",
        justifyContent: "space-around",
    },
    loaderViewStyle: {
        marginBottom: 70,
        backgroundColor: '#33FFD4',
        borderRadius: 10,
        height: 40,
    },
    loaderTextStyle: {},
});

export default ScrollTickets;
