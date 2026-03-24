import React, {useContext, useEffect, useState} from "react";
import {FormControl, Stack, Input, Box, Text} from "native-base";
import Spinner from "react-native-loading-spinner-overlay";
import ButtonCustom from "@components/globals/ButtonCustom";
import {AuthContext} from "@context/AuthContext";
import {useTranslation} from "react-i18next";
import * as Yup from "yup";
import {useFormik} from "formik";
import {haveCapitalLetter, haveNumbers} from "@utils/validateForm";
import AlertStatus from "@components/globals/AlertStatus";

const UpdatePasswordForm = ({title, redirect}) => {

    const [error, setError] = useState('');

    const {userInfo, updatePassword, infoData, isLoading, removeInfoData} = useContext(AuthContext);

    const {t} = useTranslation();

    const formik = useFormik({
        initialValues: initialValues(), validationSchema: Yup.object(validationSchema()), validate: (values) => {
            const errors = {}
            let validationNumber = haveNumbers(values.newPassword);
            let validationCapitalLetter = haveCapitalLetter(values.newPassword);

            if (validationCapitalLetter === 0 && validationNumber === 0) {
                errors.newPassword = 'Min one number and one capital letter is required'
            } else if (validationNumber === 0) {
                errors.newPassword = 'Min one number is required'
            } else if (validationCapitalLetter === 0) {
                errors.newPassword = 'Min one capital letter is required'
            }
            return errors;
        }, onSubmit: () => {
            setError('');
            updatePasswordUser(userInfo.data.email, formik.values.newPassword, formik.values.currentPassword, formik.values.confirmPassword, userInfo.data.access_token);
        }
    });

    async function dataErrors(data) {
        await data
        if (data === 1) {
            setError(t('wrongCurrentPassword'))
        } else if (data === 0) {
            setError(t('successUpdate'));
            setTimeout(() => {
                removeInfoData();
                setError('');
                redirect();
            }, 1000);
        } else if (data === -1) {
            removeInfoData();
            setError('');
        }
    }

    useEffect(() => {
        dataErrors(infoData.code_error);
    }, [infoData]);

    const updatePasswordUser = async (email, password, currentPassword, confirmPassword, data) => {
        await updatePassword(email, password, currentPassword, confirmPassword, data);
    }

    useEffect(() => {
        dataErrors(-1)
    }, []);

    // if (isLoading) {
    //     return (
    //         <Spinner visible={isLoading}/>
    //     )
    // }


    return (
        <Box w='100%'>
            {
                error !== '' ? <AlertStatus message={error} status={infoData.status ? `success` : `error`}/> : ""
            }
            <FormControl>
                <Stack>
                    <FormControl.Label my={4}>
                        <Text fontWeight='bold'>
                            {t('email')}
                        </Text>
                    </FormControl.Label>
                    <Input variant="rounded"
                           borderColor='dc.400'
                           color='coolGray.200'
                           selectionColor='dc.400'
                           backgroundColor={'coolGray.400'}
                           name="email"
                           type="email"
                           value={userInfo.data.email}
                           editable={false}
                    />
                </Stack>
                <Stack>
                    <FormControl.Label my={4}>
                        <Text fontWeight='bold'>
                            {t('currentPassword')}
                        </Text>
                    </FormControl.Label>
                    <Input variant="rounded"
                           borderColor='dc.400'
                           selectionColor='dc.400'
                           name="current_password"
                           value={formik.values.currentPassword}
                           onChangeText={(text) => formik.setFieldValue('currentPassword', text)}
                           type="password"
                           placeholder="Current Password"
                    />
                </Stack>
                <Stack>
                    <FormControl.Label my={4}>
                        <Text fontWeight='bold'>
                            {t('newPassword')}
                        </Text>
                    </FormControl.Label>
                    <Input variant="rounded"
                           borderColor='dc.400'
                           selectionColor='dc.400'
                           name="new_password"
                           value={formik.values.newPassword}
                           onChangeText={(text) => formik.setFieldValue('newPassword', text)}
                           type="password"
                           placeholder="New Password"
                    />
                    <Text my={1} color='danger.400'>
                        {formik.errors.newPassword}
                    </Text>
                </Stack>
                <Stack>
                    <FormControl.Label my={4}>
                        <Text fontWeight='bold'>
                            {t('confirmPassword')}
                        </Text>
                    </FormControl.Label>
                    <Input variant="rounded"
                           borderColor='dc.400'
                           selectionColor='dc.400'
                           name="confirm_password"
                           value={formik.values.confirmPassword}
                           onChangeText={(text) => formik.setFieldValue('confirmPassword', text)}
                           type="password"
                           placeholder="Confirm Password"
                    />
                    <Text mt={1} mb={5} color='danger.400'>
                        {formik.errors.confirmPassword}
                    </Text>
                </Stack>
                <ButtonCustom
                title={title}
                handler={formik.handleSubmit}
                loading={isLoading}
                />
            </FormControl>
        </Box>);
}

const initialValues = () => {
    return {
        oldPassword: '', currentPassword: '', newPassword: '', confirmPassword: ''
    }
}

const validationSchema = () => {
    const {t} = useTranslation();

    return {
        newPassword: Yup.string()
            .min(8, t('minEightCharactersPassword'))
            .max(30, t('maxCharacters'))
            .required(t('putNewPassword')), confirmPassword: Yup.string()
            .oneOf([Yup.ref('newPassword'), null], t('noCoincide'))
            .required(t('confirmNewPassword')),
    }
}

export default UpdatePasswordForm;