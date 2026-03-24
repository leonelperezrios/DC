import React, {useState, useContext, useEffect} from 'react';
import {Center, View, FormControl, Input, Stack, Heading, Select} from 'native-base';
import "@utils/i18n";
import {useTranslation} from "react-i18next";
import {ImageBackground} from "react-native";
import {useRoute} from '@react-navigation/native';
import {useFormik} from "formik";
import * as Yup from 'yup';
import Spinner from "react-native-loading-spinner-overlay";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {AuthContext} from "@context/AuthContext";
import axios from "axios";
import {BASE_URL, SUFFIX_FIELDS_URL} from "@utils/config";
import CustomFieldName from "@components/customInputs/CustomFieldName";
import CustomFieldSelect from "@components/customInputs/CustomFieldSelect";
import ButtonCustom from "@components/globals/ButtonCustom";

const EditCustomFieldForm = ({data, loading, reset}) => {

    const [name, setName] = useState();
    const [country, setCountry] = useState(0);
    const [countries, setCountries] = useState([]);
    const [qOptions, setQOptions] = useState(0);
    const [customOptions, setCustomOptions] = useState([]);
    const [fieldId, setFieldId] = useState(0);
    const [required, setRequired] = useState();
    const [fieldsUpdated, setFieldsUpdated] = useState({});
    const [option, setOption] = useState();

    const {t} = useTranslation();
    const {userInfo} = useContext(AuthContext);

    const formik = useFormik({
        initialValues: {},
        onSubmit: () => {
            updateField(dataForm());
        }
    })

    const updateField = async (data) => {
        await axios
            .post(`${BASE_URL}/${SUFFIX_FIELDS_URL}/update/`,
                data,
                {headers: {'Authorization': `Bearer ${userInfo.data.access_token}`}},)
            .then(res => {
                let fieldsSaved = res.data;
                setFieldsUpdated(fieldsSaved);
                AsyncStorage.setItem('fieldsSaved', JSON.stringify(fieldsSaved));
                console.log(fieldsSaved);
            })
            .catch(err => {
                console.log(err);
            });
    }

    const submitForm = () => {
        formik.handleSubmit();
        reset();
        formik.resetForm()
    }

    const dataForm = () => {
        let dataField = {
            id: fieldId,
            name: formik.values.name,
            type: formik.values.type,
            country_id: parseInt(formik.values.country),
            fieldRequired: formik.values.fieldRequired,
            q_options: parseInt(formik.values.q_options),
            module: 2
        }
        for (let i = 0; i < parseInt(formik.values.q_options); i++) {
            dataField[`option_${i + 1}`] = formik.values[`option_${i + 1}`];
        }
        return dataField;
    }

    const createOptions = () => {
        let options = [];
        for (let i = 0; i < qOptions; i++) {
            options.push({
                    name: `option_${i + 1}`,
                    label: t('option') + ` ${i + 1}`,
                    option: data.customField.options[i].option
                }
            )
        }
        console.log(options);
        return options;
    }

    const setData = async (apiData) => {
        await apiData;
        setName(apiData.customField.field.name);
        setCountry(apiData.customField.field.country_id);
        setFieldId(apiData.customField.field.id);
        setRequired(apiData.customField.field.required);
        setCountries(apiData.countries);
        if (apiData.customField.options.length !== null) {
            setQOptions(apiData.customField.options.length);
            setCustomOptions(apiData.customField.options)
        }

    }

    const isRequired = [
        {name: t('required'), id: 1},
        {name: t('notRequired'), id: 0}
    ]

    useEffect(() => {
        setQOptions(parseInt(formik.values.q_options) || parseInt(qOptions));
        setCustomOptions(createOptions());
    }, [formik.values.q_options, qOptions]);

    useEffect(() => {
        setData(data);
    }, [data]);


    if (loading) {
        return (
            <Spinner
                visible={loading}
            />
        )
    }

    return (
        <Center w='100%' maxW='320'>
            <FormControl>
                <CustomFieldName
                    name={'name'}
                    label={'name'}
                    value={formik.values.name === undefined ? formik.values.name = name : formik.values.name}
                    formik={formik}
                />
                <CustomFieldSelect
                    label={'country'}
                    value={parseInt(formik.values.country) === undefined ? formik.values.country = country : parseInt(formik.values.country)}
                    options={countries || []}
                    country={true}
                    name='country'
                    formik={formik}
                />
                <CustomFieldSelect
                    value={parseInt(formik.values.fieldRequired) === undefined ? parseInt(formik.values.fieldRequired = required) : parseInt(formik.values.fieldRequired)}
                    name={'fieldRequired'}
                    label={t('isRequired')}
                    options={isRequired}
                    formik={formik}
                />
                {
                    qOptions !== 0 ?
                        <CustomFieldName
                            name={'q_options'}
                            label={t('qOptions')}
                            value={formik.values.q_options === undefined ? `${qOptions}` : formik.values.q_options}
                            placeholder={t('enterNameField')}
                            q={setQOptions}
                            formik={formik}/> : null
                }
                {
                    qOptions !== 0 && customOptions.map((item, index) => {
                        return <CustomFieldName
                            name={item.name}
                            label={item.label}
                            value={formik.values[item.name] === undefined ? formik.values[item.name] = item.option : formik.values[item.name]}
                            placeholder={t('enterNameField')}
                            formik={formik}
                            key={index}/>
                    })
                }
                <ButtonCustom handler={submitForm} title={t('save')}/>
            </FormControl>
        </Center>
    )
}

export default EditCustomFieldForm;