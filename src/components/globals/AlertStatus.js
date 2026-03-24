import React from 'react';
import {Alert, Center, HStack, Text, VStack} from 'native-base';


const AlertStatus = ({message, status,}) => {

    return (
        <Center>
            <Alert w="100%" status={status} px='2'>
                <VStack space={2} flexShrink={1} w="100%">
                    <HStack flexShrink={1} space={2} justifyContent="space-between">
                        <Alert.Icon mt="1"/>
                        <Text w='90%' fontSize="md" color="coolGray.800">
                            {message}
                        </Text>
                    </HStack>
                </VStack>
            </Alert>
        </Center>
    )
}

export default AlertStatus;