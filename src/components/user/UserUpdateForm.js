import React, {useContext} from "react";
import { Stack, FormControl, Select, Input } from "native-base";
import ButtonCustom from "@components/globals/ButtonCustom";
import { AuthContext } from "@context/AuthContext";
import { useTranslation } from "react-i18next";
import * as Yup from "yup";
import { useFormik } from "formik";

const UserUpdateForm = ({ redirect }) => {
    const { isLoading } = useContext(AuthContext);
    return (
        <Stack>
            <FormControl>
                <FormControl.Label>Name</FormControl.Label>
                <Input
                    variant="rounded"
                    borderColor='dc.400'
                    color='lightText'
                    selectionColor='dc.400'
                    name="name"
                    type="text"
                    placeholder="Name"
                />
                <FormControl.Label>Surname</FormControl.Label>
                <Input name="surname" type="text" placeholder="Surname" />
                <FormControl.Label>User</FormControl.Label>
                <Input name="email" type="email" placeholder="Email" />
                <FormControl.Label>Phone</FormControl.Label>
                <Input name="phone" type="text" placeholder="Phone" />
                <FormControl.Label>Address</FormControl.Label>
                <Input name="address" type="text" placeholder="Address" />
                <FormControl.Label>City</FormControl.Label>
                <Input name="city" type="text" placeholder="City" />
                <FormControl.Label>State</FormControl.Label>
                <Input name="state" type="text" placeholder="State" />
                <FormControl.Label>Zip</FormControl.Label>
                <ButtonCustom
                title="Update"
                onPress={redirect}
                loading={isLoading}
                />
            </FormControl>
        </Stack>
    )
}

export default UserUpdateForm;