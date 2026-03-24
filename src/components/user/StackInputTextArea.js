import React from 'react';
import {Stack, TextArea, FormControl, Text} from 'native-base';

const StackInputTextArea = ({label, name, type, required, placeholder, isSelect, value, formik}) => {
    return (
        <Stack>
            <FormControl.Label>
                <Text color='lightText' fontWeight='bold'>
                    {label}
                    {required && <Text color='danger.400'> (*) </Text>}
                </Text>
            </FormControl.Label>
            <TextArea
                variant="outline"
                borderColor='dc.400'
                color='lightText'
                selectionColor='dc.400'
                borderRadius={20}
                name={name}
                type={type}
                required={required}
                placeholder={placeholder}
                isSelect={isSelect}
                value={value}
                onChangeText={(text) => formik.setFieldValue(name, text)}
            />
        </Stack>
    )
}

export default StackInputTextArea;