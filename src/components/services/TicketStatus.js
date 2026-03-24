import React from 'react';
import {Center, View, Text, Flex,  Icon, } from 'native-base';
import {Ionicons} from "@expo/vector-icons";
import stateTicket from "@utils/stateTicket";
import defaultLang from "@utils/defaultLang";

const TicketStatus = ({state}) => {

    return (
        <Center>
            <View>
                <Flex
                    direction='row'
                    align='center'
                >
                    <Icon
                        as={Ionicons}
                        name={stateTicket[state]['icon']}
                        size="5"
                        color={stateTicket[state]['color']}
                    />
                    <Text ml={1}>{
                        defaultLang === 'en' ?
                        stateTicket[state]['nameEn'] :
                        stateTicket[state]['nameEs']
                    }</Text>
                </Flex>
            </View>
        </Center>
    )
}

export default TicketStatus;