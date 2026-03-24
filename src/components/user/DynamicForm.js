import React, { useState, useEffect, useContext } from 'react';
import { View, Center, FormControl, Box } from "native-base";
import AsyncStorage from "@react-native-async-storage/async-storage";
import StackInputText from "@components/user/StackInputText";
import StackInputNumber from "@components/user/StackInputNumber";
import axios from "axios";
import { BASE_URL, SUFFIX_USERS_URL } from "@utils/config";
import StackInputSelect from "@components/user/StackInputSelect";
import StackInputCheckbox from "@components/user/StackInputCheckbox";
import Spinner from "react-native-loading-spinner-overlay";
import StackInputTextArea from "@components/user/StackInputTextArea";
import StackInputDate from "@components/user/StackInputDate";
import { AuthContext } from "@context/AuthContext";
import ButtonCustom from "@components/globals/ButtonCustom";
import { useFormik } from "formik";
import * as Yup from 'yup';
import "@utils/i18n";
import { useTranslation } from "react-i18next";
import AlertStatus from "@components/globals/AlertStatus";
import defaultLang from "@utils/defaultLang";

const DynamicForm = () => {

    const { t } = useTranslation();

    const [dataFields, setDataFields] = useState([]);
    const [dataDocuments, setDataDocuments] = useState({});
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { userInfo, updateUserInformation, removeUpdateUserInfo, updateUserInfo } = useContext(AuthContext);

    const requestFields = async () => {
        setIsLoading(true);
        await axios
            .get(`${BASE_URL}/${SUFFIX_USERS_URL}/dataUser?language=${defaultLang}`,
                { headers: { 'Authorization': `Bearer ${userInfo.data.access_token}` } }
            )
            .then(res => {
                let dataFields = res.data;
                setDataFields(dataFields.data);
                AsyncStorage.setItem('dataFields', JSON.stringify(dataFields.data));
                setIsLoading(false);
            }).catch(e => {
                console.log('error', e);
                setIsLoading(false);
            })
    }

    const requestDocuments = async (lang, country) => {
        setIsLoading(true);
        await axios
            .get(`${BASE_URL}/${SUFFIX_USERS_URL}/typeDocuments?language=${lang}&country_id=${country}`,
                {},
            )
            .then(res => {
                let dataDocuments = res.data;
                setDataDocuments(dataDocuments.data);
                AsyncStorage.setItem('dataDocuments', JSON.stringify(dataDocuments.data));
                setIsLoading(false);
            }).catch(e => {
                console.log(e);
                setIsLoading(false);
            })
    }

    function initialValues(dataFields) {
        let initialValues = {};
        dataFields.forEach(field => {
            initialValues[field.name] = field.value;
        });
        return initialValues;
    }

    const formik = useFormik({
        initialValues: initialValues(dataFields),
        validationSchema: Yup.object({}),
        enableReinitialize: true,
        validateOnChange: false,
        onSubmit: () => {
            updateUserInformation(userInfo.data.access_token, formik.values.name, formik.values.surname, formik.values.user, formik.values.email, formik.values.country_id, formik.values.type_document, formik.values.number_doc, formik.values.phone, formik.values.campo_1, formik.values.campo_2, formik.values.campo_3, formik.values.campo_4, formik.values.campo_5, formik.values.campo_6, formik.values.campo_7);
            requestFields();
        }
    });

    async function dataErrors(data) {
        await data
        if (data === 1) {
            setError(t('errorUpdate'));
        } else if (data === 10) {
            setError(t('noModifySuperAdmin'))
        } else if (data === 11) {
            setError(t('userInactive'))
        } else if (data === 0) {
            setError(t('successUpdate'));
        } else if (data === -1) {
            removeUpdateUserInfo();
            setError('');
        }
    }

    useEffect(() => {
        dataErrors(updateUserInfo.code_error);
    }, [updateUserInfo]);

    useEffect(() => {
        dataErrors(-1);
        requestFields();
    }, []);

    // if (isLoading) {
    //     return <Spinner visible={isLoading}/>
    // }

    return (
        <Center>
            <View w='100%' >
                <Box w='100%'>
                    {
                        error !== '' ?
                            <AlertStatus message={error} status={updateUserInfo.status ? `success` : `error`} /> : ""
                    }
                    <FormControl>
                        {dataFields.map((item, index) => {
                            if (item.name === "type_document" && Object.entries(dataDocuments).length !== 0) {
                                item.options = dataDocuments.options;
                            }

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
                                        formik={formik} />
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
                                        request={requestDocuments}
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
                            }
                        })}
                        <Box mt={5} pb={8}>
                            <ButtonCustom
                                handler={formik.handleSubmit}
                                title="Update"
                                loading={isLoading}
                            />
                        </Box>
                    </FormControl>

                </Box>
            </View>
        </Center>
    )
}

export default DynamicForm;