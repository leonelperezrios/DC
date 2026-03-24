import React from 'react';
import {Stack, Checkbox, Text, FormControl} from 'native-base';

const StackInputCheckbox = ({label, name, type, required, placeholder, isSelect, value, formik}) =>  {

    const handleChecked =  (check) => {
        console.log(`Initial Value = ${value}`);
        if (check) {
            console.log('checked');
            value = "1"
             formik.setFieldValue(name, value)
        } else {
            console.log('unchecked');
             value = "0"
             formik.setFieldValue(name, value)
        }
        console.log(`Final Value = ${value}`);
    }

    return(
        <Stack>
            <Checkbox
                my={3}
                name={name}
                type={type}
                required={required}
                placeholder={placeholder}
                isSelect={isSelect}
                value={value}
                onChange={(isChecked) => handleChecked(isChecked)}
                colorScheme="primary"
                defaultIsChecked={value === "1" ? true : false}
            >
                <FormControl.Label>
                    {label}
                    {required && <Text color='danger.400'> (*) </Text>}
                </FormControl.Label>

            </Checkbox>
        </Stack>
    )
}

export default StackInputCheckbox;