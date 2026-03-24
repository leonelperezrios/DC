import React, {useContext} from 'react';
import {Center, Icon, View, Flex, Text, Button} from 'native-base';
import {Ionicons} from "@expo/vector-icons";
import {Platform} from "react-native";
import {AuthContext} from "@context/AuthContext";

const CustomFieldItem = ({text, id, archive, edit, reset}) => {

    const {getCustomFieldEdit} = useContext(AuthContext);

    return (
        <Center bg='lightText' p={3} borderRadius={20} mt={5} w='100%' maxW='320'>
            <View w='100%'>
                <Flex direction='row' justify='space-between' align='center'>
                    <Icon
                        as={Ionicons}
                        name={Platform.OS === 'ios' ?
                            'ios-list' :
                            'md-list'}
                        size="7"
                    />
                    <Text w='50%' minH={15}>{text}</Text>
                    <Button style={{borderRadius: 50}} w={10}
                            m={0}
                            variant='Ghost'
                            bgColor='dc.400'
                            onPress={() => {
                                edit();
                                getCustomFieldEdit(id);
                            }}>
                        <Icon
                            as={Ionicons}
                            name={Platform.OS === 'ios' ?
                                'ios-pencil' :
                                'md-pencil'}
                            size="6"
                            color={'lightText'}
                        />
                    </Button>
                    <Button style={{borderRadius: 50}} w={10}
                            m={0}
                            variant='Ghost'
                            bgColor='danger.400'
                            onPress={()=> {
                                archive(id)
                                reset();
                            }}
                    >
                        <Icon
                            as={Ionicons}
                            name={Platform.OS === 'ios' ?
                                'ios-trash' :
                                'md-trash'}
                            size="6"
                            color={'lightText'}
                        />
                    </Button>
                </Flex>
            </View>
        </Center>
    )
}

export default CustomFieldItem;