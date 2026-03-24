import React from "react";
import {Stack, Input, FormControl, Button, Text} from "native-base";

const StackInputNumber = ({label, name, type, required, placeholder, isSelect, value, formik}) => {
    return (
        <Stack>
            <FormControl.Label>{label}</FormControl.Label>
            <Input
                name={name}
                type={type}
                required={required}
                placeholder={placeholder}
                isSelect={isSelect}
                value={value}
                onChangeText={(text) => formik.setFieldValue(name, text)}
                keyboardType="numeric"
            />
        </Stack>
    )
}

export default StackInputNumber;