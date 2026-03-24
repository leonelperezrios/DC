import React, { useState } from 'react';
import { Stack, Select, FormControl, Text, } from 'native-base';
import "@utils/i18n";
import { useTranslation } from "react-i18next";
import defaultLang from "@utils/defaultLang";


const StackInputSelect = ({ label, options, value, formik, name, required, request }) => {

    console.log("Select: ",value);
   
    const [selectedValue, setSelectedValue] = useState(value);

    const { t } = useTranslation();

    return (
        <Stack>
            <FormControl.Label my={4}>
                <Text fontWeight='bold'>
                    {label}
                    {required && <Text color='danger.400'> (*) </Text>}
                </Text>
            </FormControl.Label>
            <Select
                borderRadius={50}
                borderColor='dc.400'
                selectionColor='dc.400'
                selectedValue={selectedValue}
                placeholder={t('selectOption')}
                onValueChange={
                    (itemValue, itemIndex) => {
                        formik.setFieldValue(name, itemValue)
                        setSelectedValue(itemValue);
                         if (name === 'country_id' && request !== undefined) {
                            request(itemValue);
                        }
                    }
                }
            >
                {options !== undefined ?
                    options.map((option, index) => {
                        return <Select.Item
                            key={index}
                            label={option.option === undefined ? option.text || option.name : option.option}
                            value={option.value === undefined ? option.id : option.value}
                        />
                    }) :
                    (() => {
                        <Select.Item
                            label="No hay opciones..."
                        />
                    })
                }
            </Select>
        </Stack>
    )
}

export default StackInputSelect;