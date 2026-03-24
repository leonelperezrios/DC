import React, {useState, useContext, useEffect} from 'react';
import {FormControl, Input, Center, Text, Stack} from "native-base";
import {useTranslation} from "react-i18next";
import {useFormik} from "formik";
import * as Yup from 'yup';
import "@utils/i18n";
import {haveNumbers, haveCapitalLetter} from '@utils/validateForm';
import ButtonCustom from "@components/globals/ButtonCustom";
import {AuthContext} from "@context/AuthContext";
import AlertStatus from "@components/globals/AlertStatus";

const ChangePasswordForm = () => {

    const {restorePassword, dataConfirmation, userInfo, isLoading} = useContext(AuthContext);

    const [error, setError] = useState('');

    const {t} = useTranslation();

    const formik = useFormik({
        initialValues: initialValues(),
        validationSchema: Yup.object(validationSchema()),
        validate: (values) => {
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
        },
        onSubmit: () => {
            changePasswordVerification(dataConfirmation.email, dataConfirmation.code, formik.values.newPassword, formik.values.confirmPassword)
        }
    });

    const changePasswordVerification = async (email, code, password, passwordC) => {
        await restorePassword(email, code, password, passwordC);
    }

    const errors = async (data) => {
        await data;
        if (data === 7) {
            setError(t('inactiveToken'));
        } else if (data === 8) {
            setError(t('usedToken'));
        } else if (data === 9) {
            setError(t('expiredToken'));
        }
    }

    useEffect(() => {
        errors(userInfo.code_error)
    }, [userInfo.code_error])

    return (
        <Center>
            {
                error !== '' ? <AlertStatus message={error} status={`error`}/> : ''
            }
            <FormControl my={5}>
                <Stack space={0}>
                    <Stack>
                        <FormControl.Label my={5}>
                            <Text fontWeight='bold'>
                                {t('newPassword')}
                            </Text>
                        </FormControl.Label>
                        <Input
                            variant="rounded"
                            borderColor='dc.400'
                            selectionColor='dc.400'
                            mb={2}
                            px={4}
                            type='password'
                            value={formik.values.newPassword}
                            onChangeText={(text) => formik.setFieldValue('newPassword', text)}
                            placeholder={t('newPassword')}
                        />
                        <Text my={1} color='danger.400'>
                            {formik.errors.newPassword}
                        </Text>
                    </Stack>
                    <Stack>
                        <FormControl.Label my={5}>
                            <Text fontWeight='bold'>
                                {t('confirmPassword')}
                            </Text>
                        </FormControl.Label>
                        <Input
                            variant="rounded"
                            borderColor='dc.400'
                            selectionColor='dc.400'
                            mb={2}
                            px={4}
                            type='password'
                            value={formik.values.confirmPassword}
                            onChangeText={(text) => formik.setFieldValue('confirmPassword', text)}
                            placeholder={t('confirmPassword')}
                        />
                        <Text mb={5} color='danger.400'>
                            {formik.errors.confirmPassword}
                        </Text>
                    </Stack>
                    <ButtonCustom
                    handler={formik.handleSubmit}
                    title={t('send')}
                    loading={isLoading}
                    
                    />
                </Stack>
            </FormControl>
        </Center>
    )
}

const initialValues = () => {
    return {
        newPassword: '',
        confirmPassword: ''
    }
}

const validationSchema = () => {
    const {t} = useTranslation();

    return {
        newPassword: Yup.string()
            .min(8, t('minEightCharactersPassword'))
            .max(30, t('maxCharacters'))
            .required(t('putNewPassword')),
        confirmPassword: Yup.string()
            .oneOf([Yup.ref('newPassword'), null], t('noCoincide'))
            .required(t('confirmNewPassword')),
    }
}

export default ChangePasswordForm;