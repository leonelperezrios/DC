import React, {useContext, useEffect, useState} from 'react';
import {Center, ScrollView} from "native-base";
import {ImageBackground} from "react-native";
import axios from "axios";
import {AuthContext} from "@context/AuthContext";
import {BASE_URL, SUFFIX_CLIENTS_URL} from "@utils/config";
import CardComponent from "@components/businessCustomer/CardComponent";
import Spinner from "react-native-loading-spinner-overlay";
import ScrollViewFatherComponent from "@components/globals/ScrollViewFatherComponent";

const ClientsListScreen = (props) => {

    const [clients, setClients] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const {userInfo} = useContext(AuthContext);

    const {navigation} = props;

    const getClients = async (token) => {
        setIsLoading(true);
        await axios .get(`${BASE_URL}/${SUFFIX_CLIENTS_URL}/`,
            {headers: {'Authorization': `Bearer ${token}`}})
            .then(response => {
                setClients(response.data.data.data);
                console.log('Client List',response.data.data.data);
                setIsLoading(false);
            })
            .catch(error => {
                console.log(error);
                setIsLoading(false);
            }
        );
    }

    const goToListTickets = (id, name, attendant) => {
        navigation.navigate('ListTickets', {id, name, attendant});
    }

    const ejectFunction = async (item) => {
        await item;
        await getClients(item);
    }

    useEffect(() => {
        return navigation.addListener('focus', () => {
            ejectFunction(userInfo.data.access_token);
        });
    }, [navigation]);

    return (
        <ScrollViewFatherComponent padding={5}>
            {
                clients !== undefined && clients.map((client, index) => {
                    return (
                        <CardComponent
                            key={index}
                            title={client.name}
                            address={client.address}
                            phone={client.phone}
                            email={client.email}
                            documents={client.number_doc}
                            id={client.id}
                            attendant={client.attendant}
                            navigate={goToListTickets}
                        />
                    )
                })
            }
        </ScrollViewFatherComponent>
    )
}

export default ClientsListScreen;