import React, {useContext} from 'react';
import {Flex, Button, Text} from "native-base";
import {ImageBackground} from "react-native";
import {AuthContext} from "@context/AuthContext";
import {useRoute} from "@react-navigation/native";
import ButtonCustom from "@components/globals/ButtonCustom";
import ScrollTicket from '@components/services/ScrollTickets';
import ViewFatherComponent from "@components/globals/ViewFatherComponent";
import { useTranslation } from 'react-i18next';
import '@utils/i18n';


const ListTicketsScreen = (props) => {

    const {userInfo} = useContext(AuthContext);

    const {navigation} = props;

    const route = useRoute();

    const { t } = useTranslation();

    /**
     * If the user is not a client, then navigate to the CreateTicket screen and pass the client_id and
     * attendant as parameters. If the user is a client, then navigate to the CreateTicket screen
     * without passing any parameters.
     */
    const goCreateTicket = () => {
        if (userInfo.data.typeU_id === 1){
            navigation.navigate("CreateTicket", {client_id: route.params.id, attendant: route.params.attendant})
        } else {
            navigation.navigate("CreateTicket");
        }
    }

	/**
     * If the user is an admin, navigate to the ViewTicket screen and pass the ticketId, client_id,
     * client_name, and user as parameters. Otherwise, just navigate to the ViewTicket screen and pass the
     * ticketId as a parameter.
     * @param ticketId - the id of the ticket
     * @param user - is the user that is logged in
     */
    const viewTicket = (ticketId, user) => {
		if (userInfo.data.typeU_id === 1) {
			navigation.navigate('ViewTicket', {
				ticketId,
				client_id: route.params.id,
				client_name: route.params.name,
				user,
			});
		} else {
			navigation.navigate('ViewTicket', {
				ticketId,
			});
		}
	};

	/**
     * When the user clicks on the edit button, navigate to the EditTicket screen and pass the ticketId as
     * a parameter.
     * @param ticketId - The id of the ticket that you want to edit.
     */
    const goToEditTicket = (ticketId) => {
		navigation.navigate('EditTicket', { ticketId });
	};

	/**
     * When the user clicks on the button, the user will be navigated to the AddFilesTicket screen, and
     * the ticketId will be passed as a parameter.
     * @param ticketId - The id of the ticket that was created.
     */
    const goToUploadFiles = (ticketId) => {
		navigation.navigate('AddFilesTicket', { ticketId });
	};

    return (
        <ViewFatherComponent padding={0}>
            <Flex alignContent={'center'} position={'absolute'} right={25} bottom={20}>
                <Button
                    style={{ borderRadius: 50 }}
                    onPress={goCreateTicket}
                    mt='2'
                    bgColor={'dc.400'}
                    height='70'
                    width='70'
                    zIndex={100}>
                    <Text fontSize={30} color={'light.100'}>
                        +
                    </Text>
                </Button>
            </Flex>
            <ScrollTicket
                navigate={viewTicket}
                edit={goToEditTicket}
                upload={goToUploadFiles}
                navigation={navigation}
            />
        </ViewFatherComponent>
    )
}

export default ListTicketsScreen;