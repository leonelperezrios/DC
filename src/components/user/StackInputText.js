import React from 'react';
import { Stack, Input, FormControl, Text } from 'native-base';

const StackInputText = ({ label, name, type, required, placeholder, isSelect, value, formik, editable, maxLengthText, minLengthText }) => {
   
    return (
        <Stack>
            <FormControl.Label my={5}>
                <Text fontWeight='bold'>
                    {label}
                    {required && <Text color='danger.400'> (*) </Text>}
                </Text>
            </FormControl.Label>
            <Input
                variant="rounded"
                borderColor='dc.400'
                selectionColor='dc.400'
                backgroundColor={editable === true ? 'transparent' : name === 'email' || type === 'hidden' ? 'coolGray.400' : 'transparent'}
                color={editable === true ? 'black' : name === 'email' || type === 'hidden' ? 'lightText' : 'default'}
                value={value}
                name={name}
                type={type === 'hidden' ? 'text' : type}
                required={required}
                placeholder={placeholder || label}
                isSelect={isSelect}
                onChangeText={(text) => formik.setFieldValue(name, text)}
                editable={editable === true ? true : name === 'email' || type === 'hidden' ? false : true}
                keyboardType={name === 'phone' ? 'numeric' : 'default'}
                maxLength={name === "number_doc" ? maxLengthText : undefined}
                minValue={name === "number_doc" ? minLengthText : undefined}                
            />
        </Stack>
    )
}

export default StackInputText;
