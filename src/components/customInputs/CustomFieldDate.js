import React, {useState} from 'react';
import {Stack, FormControl, Button, Input, Text} from 'native-base';
import DateTimePickerModal from 'react-native-modal-datetime-picker'

const CustomFieldDate = ({label, name, type, required, isSelect, formik, value}) => {

    const [date, setDate] = useState(new Date());
    const [time, setTime] = useState();

    const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

    const showDatePicker = () => {
        setDatePickerVisibility(true);
    };

    const hideDatePicker = () => {
        setDatePickerVisibility(false);
    };

    const handleConfirm = (date, ) => {
        let finalDate = date.toLocaleString();
        formik.setFieldValue(name, finalDate);
        hideDatePicker();
    };

    return (
        <Stack>
            <FormControl.Label>
                <Text my={4} fontWeight='bold'>
                    {label}
                    {required && <Text color='danger.400'> (*) </Text>}
                </Text>
            </FormControl.Label>
            <Input
                value={value || date.toLocaleDateString()}
                name={name}
                type={type}
                required={required}
                isSelect={isSelect}
                onFocus={showDatePicker}
                showSoftInputOnFocus={false}
                borderRadius={50}
                borderColor='dc.400'
            />
            <DateTimePickerModal
                isVisible={isDatePickerVisible}
                mode="datetime"
                onConfirm={handleConfirm}
                onCancel={hideDatePicker}
            />
        </Stack>
    )
}

export default CustomFieldDate;