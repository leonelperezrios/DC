import React, { useState, useEffect, useContext } from 'react';
import { View, Center, FormControl, Box } from "native-base";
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

const TechnicalFormFirst = (props) => {

    const { navigation, typeU } = props

    const [dataFields, setDataFields] = useState([]);
    const [dataDocuments, setDataDocuments] = useState({});
    const [dataCountry, setDataCountry] = useState([]);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState();
    const { userInfo, createUser } = useContext(AuthContext);

    const { t } = useTranslation();
    
    const goToRegisterTechnicalSecond = () => {
        navigation.navigate('RegisterTechnicalSecond', { formik });
    }
    const goToRegisterFirst = () => {
        props.navigation.goBack();
    }

    const requestFields = async () => {
        setIsLoading(true);
        await axios
            .get(`${BASE_URL}/${SUFFIX_USERS_URL}/fieldsRegisterTechnicals?language=es`)
            .then(response => {
                let field = response.data.data;
                setDataFields(field);

                AsyncStorage.setItem('field', JSON.stringify(field));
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
            //createUser(formik.values.name, formik.values.surname, formik.values.user, formik.values.email, formik.values.country_id, formik.values.type_document, formik.values.number_doc, formik.values.phone, formik.values.password, formik.values.confirmPassword, typeU);
            //requestFields();
        }
    });

    useEffect(() => {
        requestFields();
    }, [])

    return (
        <Center>
            <View w='100%'>
                <FormControl>
                    {
                        dataFields[0] !== undefined ?
                            <StackInputText
                                label={dataFields[0].label} name={dataFields[0].name}
                                type={dataFields[0].type} required={dataFields[0].required}
                                placeholder={dataFields[0].placeholder} isSelect={dataFields[0].is_select}
                                value={formik.values[dataFields[0].name] === undefined ? dataFields[0].value : formik.values[dataFields[0].name]}
                                formik={formik}
                            /> : null
                    }
                    {
                        dataFields[1] !== undefined ?
                            <StackInputText
                                label={dataFields[1].label} name={dataFields[1].name}
                                type={dataFields[1].type} required={dataFields[1].required}
                                placeholder={dataFields[1].placeholder} isSelect={dataFields[1].is_select}
                                value={formik.values[dataFields[1].name] === undefined ? dataFields[1].value : formik.values[dataFields[1].name]}
                                formik={formik}
                            /> : null
                    }
                    {
                        dataFields[2] !== undefined ?
                            <StackInputText
                                label={dataFields[2].label} name={dataFields[2].name}
                                type={dataFields[2].type} required={dataFields[2].required}
                                placeholder={dataFields[2].placeholder} isSelect={dataFields[2].is_select}
                                value={formik.values[dataFields[2].name] === undefined ? dataFields[2].value : formik.values[dataFields[2].name]}
                                formik={formik}
                            /> : null
                    }
                    {
                        dataFields[3] !== undefined ?
                            <StackInputText
                                label={dataFields[3].label} name={dataFields[3].name}
                                type={dataFields[3].type} required={dataFields[3].required}
                                placeholder={dataFields[3].placeholder} isSelect={dataFields[3].is_select}
                                value={formik.values[dataFields[3].name] === undefined ? dataFields[3].value : formik.values[dataFields[3].name]}
                                formik={formik} editable={true}
                            /> : null
                    }
                    {
                        dataFields[4] !== undefined ?
                        <StackInputSelect label={dataFields[4].label} name={dataFields[4].name}
                        required={dataFields[4].required}
                        options={dataFields[4].options}
                        value={parseInt(formik.values[dataFields[4].value])}
                        formik={formik} /> : null
                    }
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
                                handler={goToRegisterTechnicalSecond}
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

export default TechnicalFormFirst;