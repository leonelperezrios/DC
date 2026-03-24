import React from 'react';
import {Stack, TextArea, FormControl, Text} from 'native-base';

const CustomFieldTextArea = ({label, name, required, placeholder, value, formik}) => {
    return (
        <Stack>
            <FormControl.Label my={5}>
                <Text fontWeight='bold'>
                    {`${label} `}
                    {
                        (required === true || required === 1) &&
                        <Text ml={2} color='danger.400'>(*)</Text>
                    }
                </Text>
            </FormControl.Label>
            <TextArea
                variant="outline"
                borderColor='dc.400'
                selectionColor='dc.400'
                borderRadius={20}
                name={name}
                required={required}
                placeholder={placeholder}
                value={value}
                onChangeText={(text) => formik.setFieldValue(name, text)}
            />
        </Stack>
    )
}

export default CustomFieldTextArea;