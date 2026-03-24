import React, {useState, useEffect, useContext, useRef} from 'react';
import {Stack} from "native-base";
import {AuthContext} from "@context/AuthContext";
import axios from "axios";
import {
    BASE_URL,
    SUFFIX_TECHNICAL_URL,
} from "@utils/config";
import ScrollViewFatherComponent from "@components/globals/ScrollViewFatherComponent";
import TicketComponent from "@components/services/TicketComponent";
import {FlatList} from "react-native";

const MyServicesScreen = () => {

    const [isLoading, setIsLoading] = useState(false);
    const [pageChange, setPageChange] = useState(false);
    const [myServices, setMyServices] = useState([]);
    const [refresh, setRefresh] = useState(false);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const {userInfo} = useContext(AuthContext);

    const flatListRef = React.useRef();

    useEffect(() => {
        getMyTickets();
    }, [pageChange]);

    const getMyTickets = async () => {
        setIsLoading(true);
        await axios
            .get(`${BASE_URL}/${SUFFIX_TECHNICAL_URL}/myServices`,
                {
                    headers: {
                        'Authorization': `Bearer ${userInfo.data.access_token}`
                    },
                    params: {
                        page: page,
                    }
                }
            )
            .then((response) => {
                console.log(response.data.data.data);
                setMyServices([...response.data.data.data]);
                setPage(1)
                let total = response.data.data.total_calls / 10;
                console.log(response.data.data);
                setTotalPages(Math.ceil(total));
                setIsLoading(false);
            })
            .catch((error) => {
                console.log(error);
                setIsLoading(false);
            });
    }

    useEffect(() => {
        getMyTickets();
    }, []);

    const handleLoadMore = () => {
        if (page + 1 <= totalPages) {
            setPage(page + 1);
            setPageChange(!pageChange);
        }
    };

    const handleRefresh = () => {
        if (page !== 1) {
            setPage(1);
            setMyServices([]);
            setRefresh(true);
            console.log(page);
        }
    };


    return (
        <Stack padding={8}>
            <FlatList
                w='100%'
                ref={flatListRef}
                data={myServices}
                renderItem={({item}) => {
                    return (
                        <TicketComponent
                            id={item.id}
                            subject={item.subject}
                            name={item.name_user}
                            priority={item.priority_id}
                            stateTicket={item.state_ticket}
                            sectionName={item.section.name}
                            client={item.client !== null ? item.client.name : ''}
                        />
                    )
                }}
                keyExtractor={(item) => item.id}
                refreshing={refresh}
                onRefresh={handleRefresh}
                onEndReached={handleLoadMore}
                onEndThreshold={1}
            />
        </Stack>
    )
}

export default MyServicesScreen;