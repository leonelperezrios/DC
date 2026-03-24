import React, { useContext, useState, useEffect } from 'react';
import { Box, FormControl, Input, Link, Stack, Text, Button, Center, Container } from "native-base";
import { useFormik } from "formik";
import * as Yup from 'yup';
import "@utils/i18n";
import Spinner from "react-native-loading-spinner-overlay";
import { useTranslation } from "react-i18next";
import { AuthContext } from "@context/AuthContext";
import AlertStatus from "@components/globals/AlertStatus";
import ButtonCustom from "@components/globals/ButtonCustom";

export default function LoginForm(props) {

    const { handler, registerClient, registerTechnical } = props;

    const [error, setError] = useState("");

    const { t } = useTranslation();

    const { login, userInfo, isLoading } = useContext(AuthContext);

    const formik = useFormik({
        initialValues: initialValues(),
        validationSchema: Yup.object(validationSchema()),
        validateOnChange: false,
        onSubmit: () => {
            setError('');
            validationSubmit(formik.values.username, formik.values.password)
        }
    });

    async function dataUserLogin(data) {
        await data;
        if (data.code_error === 1 || data.code_error === 2) {
            setError(t('wrongCredentials'));
        } else if (data.code_error === 4) {
            setError(`${t('waitTimeSession')} ${data.data.time} ${data.data.time > 1 ? t('minutes') : t('minute')}`);
        }
    }

    useEffect(() => {
        dataUserLogin(userInfo);
    }, [userInfo])

    async function validationSubmit(user, pass) {
        await login(user, pass);
    }

    //   if (isLoading) {
    //       return <Spinner visible={isLoading}/>
    //   }

    return (
        <Box>
            {
                error !== '' ? <AlertStatus message={error} status={`error`} /> : ""
            }
            <FormControl>
                <Stack space={2}>
                    <Stack>
                        <FormControl.Label mb="5">
                            <Text fontWeight='bold'>
                                {t('username')}
                            </Text>
                        </FormControl.Label>
                        <Input
                            variant="rounded"
                            borderColor='dc.400'
                            selectionColor='dc.400'
                            px={4}
                            keyboardType='email-address'
                            placeholder={t('username')}
                            value={formik.values.username}
                            onChangeText={(text) => formik.setFieldValue('username', text)}
                        />
                        <Text my='1' color='danger.400'>{formik.errors.username}</Text>
                    </Stack>
                    <Stack>
                        <FormControl.Label mb="5">
                            <Text fontWeight='bold'>
                                {t('password')}
                            </Text>
                        </FormControl.Label>
                        <Input
                            variant="rounded"
                            borderColor='dc.400'
                            selectionColor='dc.400'
                            type='password'
                            px={4}
                            placeholder={t('password')}
                            value={formik.values.password}
                            onChangeText={(text) => formik.setFieldValue('password', text)}
                        />
                        <Text my='1' color='danger.400'>{formik.errors.password}</Text>
                    </Stack>
                </Stack>
                <Link _text={{ color: 'dc.400' }} onPress={handler} mt="5" mb='8' alignSelf="center">
                    {t('forgot')}
                </Link>
                <Box p={2}>
                    <ButtonCustom
                        handler={formik.handleSubmit}
                        title={t('login')}
                        loading={isLoading}
                    />
                </Box>
                <Box p={2}>
                    <ButtonCustom
                        handler={registerClient}
                        title={t('registerUsers.title')}
                    />
                </Box>
                <Link _text={{ color: 'dc.400' }} onPress={registerTechnical} mt="9" mb='8' alignSelf="center">
                    {t('registerUsers.join')}
                </Link>
            </FormControl>
        </Box>
    )
}

function initialValues() {
    return {
        username: '',
        password: ''
    }
}

function validationSchema() {

    const { t } = useTranslation();

    return {
        username: Yup.string().email(t('putValidEmail')).required(t('userIsRequired')),
        password: Yup.string().required(t('passwordIsRequired')),
    }
}