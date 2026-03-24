import React, {useState} from 'react';
import {Stack, FormControl, Button, Input, Text} from 'native-base';
import DateTimePickerModal from 'react-native-modal-datetime-picker'

const StackInputDate = ({label, name, type, required, isSelect, formik, value}) => {

    const [date, setDate] = useState(new Date());

    const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

    const showDatePicker = () => {
        setDatePickerVisibility(true);
    };

    const hideDatePicker = () => {
        setDatePickerVisibility(false);
    };

    const handleConfirm = (date) => {
        setDate(date);
        formik.setFieldValue(name, date.toLocaleDateString());
        hideDatePicker();
    };

    return (
        <Stack>
            <FormControl.Label>
                {label}
                {required && <Text color='danger.400'> (*) </Text>}
            </FormControl.Label>
            <Input
                value={value || date.toLocaleDateString()}
                name={name}
                type={type}
                required={required}
                isSelect={isSelect}
                onFocus={showDatePicker}
                showSoftInputOnFocus={false}
            />
            <DateTimePickerModal
                isVisible={isDatePickerVisible}
                mode="date"
                onConfirm={handleConfirm}
                onCancel={hideDatePicker}
            />
        </Stack>
    )
}

export default StackInputDate;