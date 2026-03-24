import React, {useContext, useEffect, useRef, useState} from 'react';
import {Center, Flex, FormControl, Input, Stack, Text, Box, Button, Spinner} from 'native-base';
import {useTranslation} from "react-i18next";
import {useFormik} from "formik";
import * as Yup from 'yup';
import "@utils/i18n";
import ButtonCustom from "@components/globals/ButtonCustom";
import Timer from "@components/recoverPassword/Timer";
import {AuthContext} from "@context/AuthContext";
import {isANumber} from "@utils/validateNumber";
import AlertStatus from "@components/globals/AlertStatus";

const VerificationCodeForm = ({handle}) => {

    const ref_input = useRef();
    const ref_input2 = useRef();
    const ref_input3 = useRef();
    const ref_input4 = useRef();
    const ref_input5 = useRef();
    const ref_input6 = useRef();

    const lastPosition = 6;

    const {
        dataExpiration,
        dataRecover,
        requestPassword,
        dataVerification,
    } = useContext(AuthContext);

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [code, setCode] = useState([]);
    const [email, setEmail] = useState({});
    const [codeValue, setCodeValue] = useState('');

    const {t} = useTranslation();

    const formik = useFormik({
        initialValues: initialValues(),
        validationSchema: Yup.object(validationSchema()),
        validateOnChange: false,
        onSubmit: () => {
            dataExpiration.code_error = -1;
            errors(-1);
            newCodeVerificationMessage(dataExpiration.code_error);
            sendCodeVerification(dataRecover, codeValue);
            setCode([])
            setEmail({dataRecover});
        }
    })

    const keyPressed = ({nativeEvent: {key: keyValue}}) => {
        return keyValue
    }

    const setValueInput = (field, value) => {
        formik.setFieldValue(field, value.replace(/[- #*;,.<>\{\}\[\]\\\/]/gi, ''));
    }

    const changeInput = (key, position, actualRef, value, field, refPrev = null, refNext = null) => {

        if (!isANumber(value) && value !== '') {
            setValueInput(field, value);
            return;
        }

        if (key === 'Backspace') {
            refPrev.current.focus();
            return true;
        }

        if (position < lastPosition) {
            refNext.current.focus();
        }
    }

    const goToPage = async (data) => {
        await data;
        if (data) {
            handle();
        }
    }

    const newCodeVerificationMessage = async (data) => {
        await data;
        if (data === 6) {
            setSuccess(`${t('waitRenewToken')} ${dataExpiration.data[0]} ${dataExpiration.data[0] > 1 ? t('minutes') : t('minute')}`);
        } else if (data === 0) {
            setSuccess(t('verificationCodeSuccess'));
        } else if (data === -1) {
            setSuccess('');
        }
    }

    const clearInputs = () => {
        formik.setFieldValue('first', '');
        formik.setFieldValue('second', '');
        formik.setFieldValue('third', '');
        formik.setFieldValue('fourth', '');
        formik.setFieldValue('fifth', '');
        formik.setFieldValue('sixth', '');
        ref_input.current.focus();
    }

    const resetErrors = async(data) => {
        await data;
        errors(data);
    }

    const errors = async (data) => {
        await data;
        if (data === 7) {
            setError(t('inactiveToken'));
        } else if (data === 8) {
            setError(t('usedToken'));
        } else if (data === 9) {
            setError(t('expiredToken'));
        } else if (data === 0) {
            setError('');
            goToPage(dataVerification.status);
        } else if (data === -1) {
            setError('');
        }
        clearInputs();
    }

    useEffect(() => {
        newCodeVerificationMessage(dataExpiration.code_error);
    }, [dataExpiration.code_error]);

    useEffect(() => {
        errors(dataVerification.code_error);
    }, [dataVerification.status])

    useEffect(() => {
        errors(-1)
    }, []);

    useEffect(() => {
        setCode(code.push(formik.values.first));
        setCode(code.push(formik.values.second));
        setCode(code.push(formik.values.third));
        setCode(code.push(formik.values.fourth));
        setCode(code.push(formik.values.fifth));
        setCode(code.push(formik.values.sixth));
        let newCode = code.toString();
        let finalCode = newCode.split(',').join('');
        let codeValue = parseInt(finalCode);
        console.log(codeValue);
        setCodeValue(codeValue);
    }, [formik.values]);

    const sendCodeVerification = async (email, code) => {
        await requestPassword(email, code);
    }

    return (
        <Center>
            <Box w='100%'>
                {
                    error !== '' ?
                        <AlertStatus message={error} status={dataVerification.status ? `success` : `error`}/> : ""
                }
                <FormControl my={5}>
                    <Stack space={2}>
                        <Flex direction='row' justifyContent='space-between'>
                            <Input
                                variant="rounded"
                                borderColor='dc.400'
                                selectionColor='dc.400'
                                mb={2}
                                px={4}
                                fontWeight={700}
                                fontSize={18}
                                w='15%'
                                keyboardType='number-pad'
                                maxLength={1}
                                autoFocus={true}
                                returnKeyType='next'
                                onKeyPress={(event) => changeInput(keyPressed(event), 1, ref_input, formik.values.first, 'first', ref_input, ref_input2)}
                                ref={ref_input}
                                value={formik.values.first}
                                onFocus={() => formik.setFieldValue('first', '')}
                                onChangeText={(text) => setValueInput('first', text)}
                            />
                            <Input
                                variant="rounded"
                                borderColor='dc.400'
                                selectionColor='dc.400'
                                mb={2}
                                px={4}
                                fontWeight={700}
                                fontSize={18}
                                w='15%'
                                keyboardType='number-pad'
                                maxLength={1}
                                returnKeyType='next'
                                onKeyPress={(event) => changeInput(keyPressed(event), 2, ref_input2, formik.values.second, 'second', ref_input, ref_input3)}
                                ref={ref_input2}
                                onFocus={() => formik.setFieldValue('second', '')}
                                value={formik.values.second}
                                onChangeText={(text) => setValueInput('second', text)}
                                blurOnSubmit={false}
                            />
                            <Input
                                variant="rounded"
                                borderColor='dc.400'
                                selectionColor='dc.400'
                                mb={2}
                                px={4}
                                fontWeight={700}
                                fontSize={18}
                                w='15%'
                                keyboardType='number-pad'
                                maxLength={1}
                                returnKeyType='next'
                                onFocus={() => formik.setFieldValue('third', '')}
                                onKeyPress={(event) => changeInput(keyPressed(event), 3, ref_input3, formik.values.third, 'third', ref_input2, ref_input4)}
                                value={formik.values.third}
                                onChangeText={(text) => setValueInput('third', text)}
                                ref={ref_input3}
                                blurOnSubmit={false}
                            />
                            <Input
                                variant="rounded"
                                borderColor='dc.400'
                                selectionColor='dc.400'
                                mb={2}
                                px={4}
                                fontWeight={700}
                                fontSize={18}
                                w='15%'
                                keyboardType='number-pad'
                                maxLength={1}
                                onKeyPress={(event) => changeInput(keyPressed(event), 4, ref_input4, formik.values.fourth, 'fourth', ref_input3, ref_input5)}
                                returnKeyType='next'
                                onFocus={() => formik.setFieldValue('fourth', '')}
                                value={formik.values.fourth}
                                onChangeText={(text) => setValueInput('fourth', text)}
                                ref={ref_input4}
                                blurOnSubmit={false}
                            />
                            <Input
                                variant="rounded"
                                borderColor='dc.400'
                                selectionColor='dc.400'
                                mb={2}
                                px={4}
                                fontWeight={700}
                                fontSize={18}
                                w='15%'
                                keyboardType='number-pad'
                                maxLength={1}
                                returnKeyType='next'
                                onKeyPress={(event) => changeInput(keyPressed(event), 5, ref_input5, formik.values.fifth, 'fifth', ref_input4, ref_input6)}
                                onFocus={() => formik.setFieldValue('fifth', '')}
                                value={formik.values.fifth}
                                onChangeText={(text) => setValueInput('fifth', text)}
                                ref={ref_input5}
                                blurOnSubmit={false}
                            />
                            <Input
                                variant="rounded"
                                borderColor='dc.400'
                                selectionColor='dc.400'
                                mb={2}
                                px={4}
                                fontWeight={700}
                                fontSize={18}
                                w='15%'
                                onKeyPress={(event) => changeInput(keyPressed(event), 6, ref_input6, formik.values.sixth, 'sixth', ref_input5, null)}
                                keyboardType='number-pad'
                                onFocus={() => formik.setFieldValue('sixth', '')}
                                value={formik.values.sixth}
                                onChangeText={(text) => setValueInput('sixth', text)}
                                maxLength={1}
                                ref={ref_input6}
                            />
                        </Flex>
                    </Stack>
                    <Text my='1' color='danger.400'>
                        {
                            formik.errors.first ? formik.errors.first : formik.errors.second ? formik.errors.second : formik.errors.third ? formik.errors.third : formik.errors.fourth ? formik.errors.fourth : formik.errors.fifth ? formik.errors.fifth : formik.errors.sixth ? formik.errors.sixth : ''
                        }
                    </Text>
                    <Flex my={5} direction='row'>
                        <Text>{t('codeExpirationMSG')}</Text>
                        <Timer requestApi={dataRecover} helper={resetErrors}/>
                    </Flex>
                    <Text mb='5' color={dataExpiration.status ? 'success.400' : 'danger.400'}>
                        {
                            success
                        }
                    </Text>
                    <ButtonCustom handler={formik.handleSubmit} title={t('send')}/>
                </FormControl>
            </Box>
        </Center>
    )
}

function initialValues() {
    return {
        first: '',
        second: '',
        third: '',
        fourth: '',
        fifth: '',
        sixth: ''
    }
}

function validationSchema() {

    const {t} = useTranslation();

    return {
        first: Yup.string().required(t('allFieldsRequired')).matches(/[0-9]{1}/, "Must be only digits"),
        second: Yup.string().required(t('allFieldsRequired')).matches(/[0-9]{1}/, "Must be only digits"),
        third: Yup.string().required(t('allFieldsRequired')).matches(/[0-9]{1}/, "Must be only digits"),
        fourth: Yup.string().required(t('allFieldsRequired')).matches(/[0-9]{1}/, "Must be only digits"),
        fifth: Yup.string().required(t('allFieldsRequired')).matches(/[0-9]{1}/, "Must be only digits"),
        sixth: Yup.string().required(t('allFieldsRequired')).matches(/[0-9]{1}/, "Must be only digits"),
    }
}

export default VerificationCodeForm;