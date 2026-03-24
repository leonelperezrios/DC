import React from 'react';
import {Center, View, Text, Heading, Flex, Icon, Button} from 'native-base';
import {Platform, StyleSheet} from "react-native";
import {Ionicons} from "@expo/vector-icons";
import "@utils/i18n";
import {useTranslation} from "react-i18next";

const CardComponent = ({title, email, phone, documents, address, navigate, id, attendant}) => {

    const {t} = useTranslation();

    return (
        <Center mb={5} style={styles} bg={'lightText'} w='100%'>
            <View py={5} px={4} w='90%' maxW='320'>
                <Heading>{title}</Heading>
                <Flex direction='row' align='center'>
                    <Icon
                        mr={2}
                        as={Ionicons}
                        name={Platform.OS === 'ios' ? 'ios-mail' : 'md-mail'}
                        size="4"
                        color='black'
                    />
                    <Text>{email}</Text>
                </Flex>
                <Flex direction='row' align='center'>
                    <Icon
                        mr={2}
                        as={Ionicons}
                        name={Platform.OS === 'ios' ? 'ios-call' : 'md-call'}
                        size="4"
                        color='black'
                    />
                    <Text>{phone}</Text>
                </Flex>
                <Flex direction='row' align='center'>
                    <Icon
                        mr={2}
                        as={Ionicons}
                        name={Platform.OS === 'ios' ? 'ios-location' : 'md-location'}
                        size="4"
                        color='black'
                    />
                    <Text>{address}</Text>
                </Flex>
                <Flex mt={2} direction='row' justify='space-between' align='center'>
                    <Button style={{borderRadius: 10}} m={0} p={1} variant='solid' bgColor='info.400'
                            onPress={() => navigate(id, title, attendant)}>
                        <Flex direction='row' align='center'>
                            <Icon
                                mr={1}
                                as={Ionicons}
                                name={Platform.OS === 'ios' ? 'ios-bookmarks' : 'md-bookmarks'}
                                size="4"
                                color={'white'}
                            />
                            <Text color='lightText'>{t('services.title')}</Text>
                        </Flex>
                    </Button>
                </Flex>
            </View>
        </Center>
    )
}

const styles = StyleSheet.create({
    borderRadius: 20,
});

export default CardComponent;