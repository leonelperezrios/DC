import React, {useContext, useState, useEffect} from 'react';
import {Center, FormControl, Stack, Input, Text} from "native-base";
import {AuthContext} from "@context/AuthContext";
import {useFormik} from "formik";
import * as Yup from 'yup';
import "@utils/i18n";
import {useTranslation} from "react-i18next";
import ButtonCustom from "@components/globals/ButtonCustom";
import AlertStatus from "@components/globals/AlertStatus";
import Spinner from "react-native-loading-spinner-overlay";

const RecoverPasswordForm = ({handle}) => {

    const {requestCodeRecover, dataExpiration, isLoading, removeDataRecover} = useContext(AuthContext);

    const [error, setError] = useState('');
    const [email, setEmail] = useState();

    const {t} = useTranslation();

    const formik = useFormik({
        initialValues: initialValues(),
        validationSchema: Yup.object(validationSchema()),
        validateOnChange: false,
        onSubmit: () => {
            setEmail(formik.values.email)
            requestCodeToken(formik.values.email)
        }
    });

    const dataErrors = async (data) => {
        await data;

        if (data === 1) {
            setError(t('putValidEmail'))
        } else if (data === 6) {
            setError(`${t('waitRenewToken')} ${dataExpiration.data} ${dataExpiration.data > 1 ? t('minutes') : t('minute')}`)
        } else if (data === 0) {
            setError('');
            handle();
        } else if (data === -1) {
            setError('');
            removeDataRecover();
        }
    }

    useEffect(() => {
        dataErrors(dataExpiration.code_error)
    }, [dataExpiration])

    useEffect(() => {
        dataErrors(-1);
    }, [])

    const requestCodeToken = async (email) => {
        await requestCodeRecover(email);
    }

    // if (isLoading) {
    //     return <Spinner visible={isLoading}/>
    // }

    return (
        <Center>
            {
                error !== '' ? <AlertStatus message={error} status={`error`}/> : ""
            }
            <FormControl my={5}>
                <Stack space={0}>
                    <Stack mb={20}>
                        <FormControl.Label mb={8} alignSelf='center'>
                            <Text fontWeight='bold' fontSize='22px'>
                                {t('mailUserRecoverPassword')}
                            </Text>
                        </FormControl.Label>
                        <Input
                            variant="rounded"
                            borderColor='dc.400'
                            selectionColor='dc.400'
                            mb={2}
                            px={4}
                            keyboardType='email-address'
                            value={formik.values.email}
                            onChangeText={(text) => formik.setFieldValue('email', text)}
                            placeholder={t('email')}
                        />
                        <Text my={1} color='danger.400'>
                            {formik.errors.email}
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
        email: '',
    }
}

const validationSchema = () => {
    const {t} = useTranslation();

    return {
        email: Yup.string().email(t('putValidEmail')).required(t('emailIsRequired')),
    }
}

export default RecoverPasswordForm;
