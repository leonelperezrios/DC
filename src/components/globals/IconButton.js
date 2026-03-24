import React from 'react';
import {Button, Flex, Icon, Text} from "native-base";
import {Ionicons} from "@expo/vector-icons";
import {Platform} from "react-native";


const IconButton = ({iconName, title, handler, color, size, width, height}) => {
    return (
        <Button  w={width} h={height} mb={3} style={{borderRadius: 30}} m={0} p={3} variant='solid' bgColor={color}
                onPress={handler}>
            <Flex align='center' justify='center'>
                <Icon
                    as={Ionicons}
                    name={Platform.OS === 'ios' ? `ios-${iconName}` : `md-${iconName}`}
                    size={size}
                    color={'white'}
                />
                <Text color={color === 'warning.400' ? 'bg.400' : 'lightText'} fontSize={9}>{title}</Text>
            </Flex>
        </Button>
    )
}

export default IconButton;

IconButton.defaultProps = {
    size: '7',
    width: '70px',
    height: '70px',
}