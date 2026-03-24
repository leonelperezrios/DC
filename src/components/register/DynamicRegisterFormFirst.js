import React, { useState, useEffect, useContext } from 'react';
import { StyleSheet } from "react-native";
import { View, Center, FormControl, Box, Button, Stack, Text, Icon, Flex } from "native-base";
import AsyncStorage from "@react-native-async-storage/async-storage";
import StackInputText from "@components/user/StackInputText";
import StackInputNumber from "@components/user/StackInputNumber";
import axios from "axios";
import { BASE_URL, SUFFIX_USERS_URL, SUFFIX_FIELDS_REGISTER_URL } from "@utils/config";
import StackInputSelect from "@components/user/StackInputSelect";
import StackInputCheckbox from "@components/user/StackInputCheckbox";
import CustomFieldFilePicker from '@components/customInputs/CustomFieldFilePicker';
import Spinner from "react-native-loading-spinner-overlay";
import StackInputTextArea from "@components/user/StackInputTextArea";
import StackInputDate from "@components/user/StackInputDate";
import { AuthContext } from "@context/AuthContext";
import ButtonCustom from "@components/globals/ButtonCustom";
import { useFormik } from "formik";
import * as Yup from 'yup';
import "@utils/i18n";
import { useTranslation } from "react-i18next";
import { IconButton } from "@components/globals/IconButton";
import AlertStatus from "@components/globals/AlertStatus";
import defaultLang from "@utils/defaultLang";
import { haveNumbers, haveCapitalLetter } from '@utils/validateForm';

import { Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const DynamicRegisterFormFirst = (props) => {

    const { t } = useTranslation();
    const { navigation, typeU } = props

    const [dataFields, setDataFields] = useState([]);
    const [dataDocuments, setDataDocuments] = useState({});
    const [dataCountry, setDataCountry] = useState([]);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState();
    const { userInfo, createUser } = useContext(AuthContext);

    const goToRegisterNext = () => {
        navigation.navigate('RegisterClientNext', { formik, typeU });
    }
    const goToRegisterFirst = () => {        
        props.navigation.goBack();
    }

    const requestFields = async () => {
        setIsLoading(true);
        await axios
            .get(`${BASE_URL}/${SUFFIX_USERS_URL}/${SUFFIX_FIELDS_REGISTER_URL}?language=es`)
            .then(response => {
                setDataFields(response.data.data.slice(0, 5));
                setIsLoading(false);
            }).catch(error => {
                console.log(error);
                setIsLoading(false);
            });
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
        onSubmit: () => {
            createUser(formik.values.name, formik.values.surname, formik.values.user, formik.values.email, formik.values.country_id, formik.values.type_document, formik.values.number_doc, formik.values.phone, formik.values.password, formik.values.confirmPassword, typeU);
            requestFields();
        }
    });

    useEffect(() => {
        requestFields();
    }, []);

    return (
        <Center>
            <View w='100%'>
                <FormControl>
                    {dataFields.map((item, index) => {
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
                                    typeU={typeU}
                                    />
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
                    <Center flexDirection='row'>
                        <Box w={150} mt={3} p={5}>
                            <ButtonCustom
                                handler={goToRegisterFirst}
                                title={t('back')}
                                loading={isLoading}
                            />
                        </Box>
                        <Box w={150} mt={3} p={5}>
                            <ButtonCustom
                                handler={goToRegisterNext}
                                title={t('next')}
                                loading={isLoading}
                            />
                        </Box>
                    </Center>
                </FormControl>
            </View>
        </Center >
    )
}

export default DynamicRegisterFormFirst;