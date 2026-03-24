import React, { useState, useEffect, useContext } from 'react';
import { View, Center, FormControl, Box, Stack, Text, Input } from "native-base";
import AsyncStorage from "@react-native-async-storage/async-storage";
import StackInputText from "@components/user/StackInputText";
import StackInputNumber from "@components/user/StackInputNumber";
import axios from "axios";
import { BASE_URL, SUFFIX_USERS_URL, SUFFIX_FIELDS_REGISTER_URL } from "@utils/config";
import StackInputSelect from "@components/user/StackInputSelect";
import StackInputCheckbox from "@components/user/StackInputCheckbox";
import CustomFieldFilePicker from '@components/customInputs/CustomFieldFilePicker';
import StackInputTextArea from "@components/user/StackInputTextArea";
import StackInputDate from "@components/user/StackInputDate";
import { AuthContext } from "@context/AuthContext";
import ButtonCustom from "@components/globals/ButtonCustom";
import { useFormik } from "formik";
import * as Yup from 'yup';
import "@utils/i18n";
import { useTranslation } from "react-i18next";
import { haveNumbers, haveCapitalLetter } from '@utils/validateForm';

const DynamicRegisterForm = ({ data, handler }) => {

    const { t } = useTranslation();

    const [dataFields, setDataFields] = useState([]);
    const [dataDocuments, setDataDocuments] = useState({});
    const [dataCustomFields, setDataCustomFields] = useState([]);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState();
    const { userInfo, createUser } = useContext(AuthContext);

    const requestFields = async () => {
        setIsLoading(true);
        await axios
            .get(`${BASE_URL}/${SUFFIX_USERS_URL}/${SUFFIX_FIELDS_REGISTER_URL}?language=es`)
            .then(response => {
                setDataFields(response.data.data.slice(4, 8));
                setIsLoading(false);
            }).catch(error => {
                console.log(error);
                setIsLoading(false);
            });
    }

    const requestDocuments = async (country) => {
        setIsLoading(true);
        await axios
            .get(`${BASE_URL}/${SUFFIX_USERS_URL}/typeDocXCountry?country_id=${country}`,
                {},
            )
            .then(res => {
                let dataDocuments = res.data;
                setDataDocuments(dataDocuments.data);
                AsyncStorage.setItem('dataDocuments', JSON.stringify(dataDocuments.data));
                setIsLoading(false);
            }).catch(e => {
                console.log("Consulta tipos de documentos: ", e);
                setIsLoading(false);
            })
    }

    const requestCustomFields = async (country) => {
        setIsLoading(true);
        await axios
            .get(`${BASE_URL}/${SUFFIX_USERS_URL}/customFields?country_id=${country}`,
                {},
            )
            .then(res => {
                let dataCustomFields = res.data;
                setDataCustomFields(dataCustomFields.data);
                AsyncStorage.setItem('dataCustomFields', JSON.stringify(dataCustomFields.data));
                setIsLoading(false);
            }).catch(e => {
                console.log("Consulta tipos de documentos: ", e);
                setIsLoading(false);
            })
    }

    const errors = async (data) => {
        await data;
        if (data === 1) {
            setError('Error al enviar el formulario!');
        }
    }

    useEffect(() => {
        errors(userInfo.code_error);
        setError(userInfo);
        console.log(userInfo);
        console.log(error);
    }, [userInfo])

    const formik = useFormik({
        initialValues: {},
        validationSchema: Yup.object({}),
        enableReinitialize: true,
        validateOnChange: false,
        validate: (values) => {
            const errors = {}
            let validationNumber = haveNumbers(values.password);
            let validationCapitalLetter = haveCapitalLetter(values.password);

            if (validationCapitalLetter === 0 && validationNumber === 0) {
                errors.password = 'Min one number and one capital letter is required'
            } else if (validationNumber === 0) {
                errors.password = 'Min one number is required'
            } else if (validationCapitalLetter === 0) {
                errors.password = 'Min one capital letter is required'
            }
            return errors;
        },
        onSubmit: () => {
            createUser(data.name, data.surname, data.user, data.email, data.country_id, formik.values.type_document, formik.values.number_doc, formik.values.phone, formik.values.password, formik.values.confirmPassword);            
        }
    });

    useEffect(() => {
        requestCustomFields(data.country_id);
        requestDocuments(data.country_id)
        requestFields();
    }, []);

    const lengthText = async (id) => {
        let min, max;
        if (formik.values.type_document) {
            for (let i = 0; i < dataDocuments.length; i++) {
                if (dataDocuments[i].id === id) {
                    min = dataDocuments[i].min;
                    max = dataDocuments[i].max;
                }
            }
        }
        return [min, max];
    }

    return (
        <Center>
            <View w='100%' >
                <FormControl>
                    {
                        dataFields.map((item, index) => {
                            if (item.name === "country_id" && Object.entries(dataDocuments).length !== 0) {
                                item.options = dataDocuments;
                                item.name = "type_document"
                                item.label = "Tipo de Documento"
                                                                
                            }
                            switch (item.type) {
                                case 'text':
                                    return <StackInputText key={index} label={item.label} name={item.name}
                                        type={item.type} required={item.required}
                                        placeholder={item.placeholder} isSelect={item.isSelect}
                                        value={formik.values[item.name] === undefined ? item.value : formik.values[item.name]}
                                        formik={formik}
                                        maxLengthText={formik.values.type_document ? lengthText(formik.values.type_document)[1] : null}
                                        minLengthText={formik.values.type_document ? lengthText(formik.values.type_document)[0] : null}
                                    />
                                case 'email':
                                    return <StackInputText key={index} label={item.label} name={item.name}
                                        type={item.type} required={item.required}
                                        placeholder={item.placeholder} isSelect={item.isSelect}
                                        value={formik.values[item.name] === undefined ? item.value : formik.values[item.name]}
                                        formik={formik} editable={true} />
                                case 'numeric':
                                    return <StackInputNumber key={index} label={item.label} name={item.name}
                                        type={item.type} required={item.required}
                                        placeholder={item.placeholder} isSelect={item.isSelect}
                                        value={formik.values[item.name] === undefined ? item.value : formik.values[item.name]}
                                        formik={formik} />
                                case 'select':
                                    return <StackInputSelect key={index} label={item.label} name={item.name}
                                        required={item.required}
                                        options={item.options}
                                        value={parseInt(formik.values[item.name] || item.value)}
                                        formik={formik}
                                        request={requestDocuments} />
                                case 'checkbox':
                                    return <StackInputCheckbox key={index} label={item.label} name={item.name}
                                        type={item.type} required={item.required}
                                        placeholder={item.placeholder} isSelect={item.isSelect}
                                        value={formik.values[item.name] === undefined ? item.value : formik.values[item.name]}
                                        formik={formik} />
                                case 'textarea':
                                    return <StackInputTextArea key={index} label={item.label} name={item.name}
                                        type={item.type} required={item.required}
                                        placeholder={item.placeholder} isSelect={item.isSelect}
                                        value={formik.values[item.name] === undefined ? item.value : formik.values[item.name]}
                                        formik={formik} />
                                case 'date':
                                    return <StackInputDate key={index} label={item.label} name={item.name}
                                        type={item.type} required={item.required}
                                        isSelect={item.isSelect}
                                        value={formik.values[item.name] === undefined ? item.value : formik.values[item.name]}
                                        formik={formik} />
                                case 'PDF':
                                    return <CustomFieldFilePicker
                                        key={index}
                                        label={item.label}
                                        name={item.name}
                                        required={item.required}
                                        value={item.value}
                                        formik={formik} />
                            }
                        })}

                    {
                        dataCustomFields !== undefined ?
                            <Box>
                                {dataCustomFields.map((item, index) => {

                                    switch (item.type) {
                                        case 'text':
                                            return <StackInputText key={index} label={item.label} name={item.name}
                                                type={item.type} required={item.required}
                                                placeholder={item.placeholder} isSelect={item.isSelect}
                                                value={formik.values[item.name] === undefined ? item.value : formik.values[item.name]}
                                                formik={formik} />
                                        case 'email':
                                            return <StackInputText key={index} label={item.label} name={item.name}
                                                type={item.type} required={item.required}
                                                placeholder={item.placeholder} isSelect={item.isSelect}
                                                value={formik.values[item.name] === undefined ? item.value : formik.values[item.name]}
                                                formik={formik} editable={true} />
                                        case 'numeric':
                                            return <StackInputNumber key={index} label={item.label} name={item.name}
                                                type={item.type} required={item.required}
                                                placeholder={item.placeholder} isSelect={item.isSelect}
                                                value={formik.values[item.name] === undefined ? item.value : formik.values[item.name]}
                                                formik={formik} />
                                        case 'select':
                                            return <StackInputSelect key={index} label={item.label} name={item.name}
                                                required={item.required}
                                                options={item.options}
                                                value={parseInt(formik.values[item.name] || item.value)}
                                                formik={formik}
                                                request={requestDocuments} />
                                        case 'checkbox':
                                            return <StackInputCheckbox key={index} label={item.label} name={item.name}
                                                type={item.type} required={item.required}
                                                placeholder={item.placeholder} isSelect={item.isSelect}
                                                value={formik.values[item.name] === undefined ? item.value : formik.values[item.name]}
                                                formik={formik} />
                                        case 'textarea':
                                            return <StackInputTextArea key={index} label={item.label} name={item.name}
                                                type={item.type} required={item.required}
                                                placeholder={item.placeholder} isSelect={item.isSelect}
                                                value={formik.values[item.name] === undefined ? item.value : formik.values[item.name]}
                                                formik={formik} />
                                        case 'date':
                                            return <StackInputDate key={index} label={item.label} name={item.name}
                                                type={item.type} required={item.required}
                                                isSelect={item.isSelect}
                                                value={formik.values[item.name] === undefined ? item.value : formik.values[item.name]}
                                                formik={formik} />
                                        case 'PDF':
                                            return <CustomFieldFilePicker
                                                key={index}
                                                label={item.label}
                                                name={item.name}
                                                required={item.required}
                                                value={formik.values[item.name]}
                                                formik={formik} />
                                    }
                                })}
                            </Box> : ""
                    }
                    {
                        isLoading || dataFields === undefined || dataCustomFields === undefined ? "" :
                            <Box>
                                <Stack>
                                    <FormControl.Label my={5}>
                                        <Text fontWeight='bold'>
                                            {t('password')}<Text color='danger.400'> (*) </Text>
                                        </Text>
                                    </FormControl.Label>
                                    <Input
                                        variant="rounded"
                                        borderColor='dc.400'
                                        selectionColor='dc.400'
                                        mb={2}
                                        px={4}
                                        type='password'
                                        value={formik.values.password}
                                        onChangeText={(text) => formik.setFieldValue('password', text)}
                                        placeholder={t('password')}
                                    />
                                    <Text color='danger.400'>
                                        {formik.errors.password}
                                    </Text>
                                </Stack>
                                <Stack>
                                    <FormControl.Label my={2}>
                                        <Text fontWeight='bold'>
                                            {t('confirmPassword')}<Text color='danger.400'> (*) </Text>
                                        </Text>
                                    </FormControl.Label>
                                    <Input
                                        variant="rounded"
                                        borderColor='dc.400'
                                        selectionColor='dc.400'
                                        mb={0}
                                        px={4}
                                        type='password'
                                        value={formik.values.confirmPassword}
                                        onChangeText={(text) => formik.setFieldValue('confirmPassword', text)}
                                        placeholder={t('confirmPassword')}
                                    />
                                    <Text color='danger.400'>
                                        {formik.errors.confirmPassword}
                                    </Text>
                                </Stack>
                            </Box>
                    }
                    <Center flexDirection='row'>
                        <Box w={150} mt={3} p={5}>
                            <ButtonCustom
                                handler={handler}
                                title={t('back')}
                                loading={isLoading}
                            />
                        </Box>
                        <Box w={150} mt={3} p={5}>
                            <ButtonCustom
                                handler={formik.handleSubmit}
                                title={t('send')}
                                loading={isLoading}
                            />
                        </Box>
                    </Center>
                </FormControl>
            </View>
        </Center >
    )
}

export default DynamicRegisterForm;