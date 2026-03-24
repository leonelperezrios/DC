import React, {useContext, useEffect, useState} from 'react';
import {Center, View, Text, Heading, Badge, Flex, Box} from 'native-base';
import "@utils/i18n";
import {useTranslation} from "react-i18next";
import defaultLang from "@utils/defaultLang";
import colorsStateCalls from "@utils/colorsStateCalls";
import IconButton from "@components/globals/IconButton";
import {AuthContext} from "@context/AuthContext";

const BadgeStatus = ({state, data}) => {

    const [color, setColor] = useState();

    useEffect(() => {
        for (let i = 0; i < colorsStateCalls.length; i++) {
            if (colorsStateCalls[i].id === state) {
                setColor(colorsStateCalls[i].color);
            }
        }
    }, [state])

    return (
        <Badge minW='70px' p={2} style={{borderRadius: 50}}
               bg={`${color}`}
               textColor='lightText'>
            <Center w='100%'>
                <Text w='100%' fontSize={13} textAlign='center' color='lightText'>
                    {data.map((item, index) => {
                        if (item.id === state) {
                            return item.name
                        }
                    })}
                </Text>
            </Center>
        </Badge>
    )
}

const MeetCardComponent = ({data, statusArray, support, join, cancel, client, edit, cancelState, someAction, joinAction, editHandler, ticketId}) => {

    const {t} = useTranslation();
    const {userInfo} = useContext(AuthContext);
    const {id, duration, start_date, finish_date, state} = data.call;

    console.log('data', someAction)

    return (
        <Center mb={5} borderRadius={20} bg={'lightText'} w='100%' >
            <View py={5} px={4} >
                <Flex direction='row' align='center' justify='space-between'>
                    <Heading size='md' mb={2}>{`${t('meets.meet')} ID ${id}`}</Heading>
                    <BadgeStatus state={state} data={statusArray}/>
                </Flex>
                <Flex direction='row' align='center' justify='space-between' mt={5}>
                    <Box w={someAction ? '70%' : '100%'}>
                        <Text
                              fontSize={14}>{`${t('meets.duration')}: ${duration} ${t('minutes')}`}</Text>
                        <Text fontSize={14}>{`${t('meets.startDate')}: ${start_date}`}</Text>
                        <Text fontSize={14}>{`${t('meets.endDate')}: ${finish_date}`}</Text>
                        <Text fontSize={14}>{`${t('meets.support')}: ${support}`}</Text>
                        <Text fontSize={14}>{`${t('client')}: ${userInfo.data.typeU_id === 1 ? client : userInfo.data.name}`}</Text>
                    </Box>
                    <Flex>
                        {(someAction || joinAction) && <IconButton
                            title={t('calls.join')}
                            iconName='videocam'
                            handler={() => join(data.call)}
                            color='dc.400'
                            size={4}
                            width={'60px'}
                            height={'60px'}
                        />}
                        {
                            (userInfo.data.typeU_id === 1 && edit) && <IconButton
                                title={t('calls.edit')}
                                iconName='pencil'
                                handler={() => editHandler(id, start_date, finish_date, ticketId)}
                                color='info.400'
                                size={4}
                                width={'60px'}
                                height={'60px'}
                            />
                        }
                        {
                            cancelState && <IconButton
                            title={t('calls.cancel')}
                            iconName='trash'
                            handler={() => cancel(data.call)}
                            color='danger.400'
                            size={4}
                            width={'60px'}
                            height={'60px'}
                        />
                        }
                    </Flex>
                </Flex>
            </View>
        </Center>
    )
}

export default MeetCardComponent;