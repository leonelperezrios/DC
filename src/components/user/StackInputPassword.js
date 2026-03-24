import React from 'react';
import {Stack, Input, FormControl, Button, Text} from 'native-base';

const StackInputPassword = ({label, name, type, required, placeholder, isSelect}) => {
    return (
        <Stack>
            <FormControl.Label my={4}>
                <Text color='lightText' fontWeight='bold'>
                    {label}
                    {required && <Text color='danger.400'> (*) </Text>}
                </Text>
            </FormControl.Label>
            <Input
                variant="rounded"
                borderColor='dc.400'
                color='coolGray.400'
                selectionColor='dc.400'
                name={name}
                type={type}
                required={required}
                placeholder={placeholder}
                isSelect={isSelect}
            />
        </Stack>
    )
}

export default StackInputPassword;