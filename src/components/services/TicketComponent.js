import React, {useContext} from 'react';
import {Center, View, Text, Heading, Flex, Badge, Stack, Link, Icon, Button} from 'native-base';
import {Ionicons, MaterialIcons} from "@expo/vector-icons";
import {Platform, StyleSheet} from "react-native";
import TicketStatus from "@components/services/TicketStatus";
import prioritiesTicket from "@utils/prioritiesTicket";
import defaultLang from "@utils/defaultLang";
import "@utils/i18n";
import {useTranslation} from "react-i18next";
import {AuthContext} from "@context/AuthContext";

const TicketComponent = ({
                             id,
                             priority,
                             subject,
                             name,
                             stateTicket,
                             navigate,
                             sectionName,
                             client
                         }) => {

    const {userInfo} = useContext(AuthContext);
    const {t} = useTranslation();

    return (
        <Center mb={4} style={styles} bg={'lightText'} w='100%'>
            <Link w='100%' onPress={() => navigate(id)}>
                <View py={5} px={4} w='100%'>
                    <Flex mb={2} w='100%' direction='row' align='center' justify='space-between'>
                        <Flex w='50%' direction='row' align='center' justify='space-between'>
                            <Icon
                                as={MaterialIcons}
                                name={'label'}
                                size="5"
                                color={'black'}
                                mr={2}
                            />
                            <Heading mr={2} fontSize={18}>{`#${id} - ${sectionName}`}</Heading>
                            <Badge w='13px' p={1} h='13px' style={{borderRadius: 50}}
                                   bg={prioritiesTicket[priority]['color']}/>
                        </Flex>
                        <TicketStatus state={stateTicket}/>
                    </Flex>
                    <Heading fontSize={18}>{subject}</Heading>
                    <Text>{`${name} ${client !== null ? '' : '-'} ${client}`}</Text>
                    <Text color='coolGray.400' fontSize='12px'>
                        Hace 5 minutos
                    </Text>
                </View>
            </Link>
        </Center>
    )
}
const styles = StyleSheet.create({
    borderRadius: 20,
});

export default TicketComponent;