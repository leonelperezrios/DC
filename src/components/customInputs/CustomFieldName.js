import React from 'react';
import { FormControl, Stack, Input, Text } from 'native-base';

const CustomFieldName = ({ label, formik, value, placeholder, name, q, editable, type, required }) => {
    return (
        <Stack>
            <FormControl>
                <FormControl.Label my={4}>
                    <Text fontWeight='bold'>
                        {`${label} `}
                        {
                            (required === true || required === 1) &&
                            <Text ml={2} color='danger.400'>(*)</Text>
                        }
                    </Text>
                </FormControl.Label>
                <Input
                    variant="rounded"
                    borderColor='dc.400'
                    selectionColor='dc.400'
                    value={value}
                    keyboardType={name === 'q_options' || type === 'numeric' ? 'numeric' : 'default'}
                    type={type}
                    placeholder={placeholder}
                    editable={editable}
                    backgroundColor={!editable ? 'dc.700' : 'transparent'}
                    onChangeText={(text) => {
                        formik.setFieldValue(name, text)
                        if (name === 'q_options') {
                            q(parseInt(text))
                        }
                    }}
                />
            </FormControl>
        </Stack>
    );
}

CustomFieldName.defaultProps = {
    editable: true,
    type: 'text'
}

export default CustomFieldName;