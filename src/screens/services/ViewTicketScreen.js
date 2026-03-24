import React, {useContext} from 'react';
import {ScrollView, Center, Text, Heading} from "native-base";
import {ImageBackground} from "react-native";
import {useRoute} from "@react-navigation/native";
import ViewTicketDetails from "@components/services/ViewTicketDetails";
import {AuthContext} from "@context/AuthContext";
import ScrollViewFatherComponent from "@components/globals/ScrollViewFatherComponent";

const ViewTicketScreen = (props) => {
    const {navigation} = props;
    const route = useRoute();
    const {userInfo} = useContext(AuthContext);

    const goToComments = (ticketId) => {
        if (userInfo.data.typeU_id === 1) {
            navigation.navigate("AddCommentsTicket", {ticketId});
        } else {
            navigation.navigate("AddCommentsTicket", {ticketId});
        }
    }

    return (
        <ScrollViewFatherComponent>
            <ViewTicketDetails
                idTicket={ route.params.ticketId}
                idClient={userInfo.data.typeU_id === 1 ? route.params.client_id: null}
                nameClient={userInfo.data.typeU_id === 1 ? route.params.client_name: null}
                createComment={goToComments}
                navigation={navigation}
            />
        </ScrollViewFatherComponent>
    )
}

export default ViewTicketScreen;