import React, {useState, useContext, useEffect} from 'react';
import {Center, View, FormControl, Heading, Flex} from 'native-base';
import "@utils/i18n";
import {useTranslation} from "react-i18next";
import ButtonCustom from "@components/globals/ButtonCustom";
import {useFormik} from "formik";
import * as Yup from 'yup';
import Spinner from "react-native-loading-spinner-overlay";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {AuthContext} from "@context/AuthContext";
import axios from "axios";
import {BASE_URL, SUFFIX_FIELDS_URL} from "@utils/config";
import CustomFieldSelect from "@components/customInputs/CustomFieldSelect";
import CustomFieldName from "@components/customInputs/CustomFieldName";
import PopoverInfo from "@components/globals/PopoverInfo";

const CreateCustomField = ({reset}) => {

    const {userInfo} = useContext(AuthContext);

    const [ticketsData, setTicketsData] = useState({});
    const [fieldsSaved, setFieldsSaved] = useState({});
    const [customOptions, setCustomOptions] = useState([]);
    const [qOptions, setQOptions] = useState(0);
    const [isLoading, setIsLoading] = useState(false);


    const {t} = useTranslation();

    const tickets = async () => {
        setIsLoading(true);
        await axios
            .get(`${BASE_URL}/${SUFFIX_FIELDS_URL}/tickets/`,
                {headers: {'Authorization': `Bearer ${userInfo.data.access_token}`}},)
            .then(res => {
                let dataTickets = res.data;
                setTicketsData(dataTickets.data);
                AsyncStorage.setItem('ticketsData', JSON.stringify(dataTickets));
                setIsLoading(false);
            })
            .catch(err => {
                console.log(err);
                setIsLoading(false);
            });
    }

    const saveField = async (data) => {
        setIsLoading(true);
        await axios
            .post(`${BASE_URL}/${SUFFIX_FIELDS_URL}/store/`,
                data,
                {headers: {'Authorization': `Bearer ${userInfo.data.access_token}`}},)
            .then(res => {
                let fieldsSaved = res.data;
                setFieldsSaved(fieldsSaved);
                AsyncStorage.setItem('fieldsSaved', JSON.stringify(fieldsSaved));
                setIsLoading(false);
            })
            .catch(err => {
                console.log(err);
                setIsLoading(false);
            });
    }

    const formik = useFormik({
        initialValues: {},
        onSubmit: () => {
            saveField(dataForm());
        }

    })

    const dataForm = () => {
        let data = {
            name: formik.values.name,
            type: formik.values.type,
            country_id: parseInt(formik.values.country),
            fieldRequired: formik.values.fieldRequired,
            q_options: parseInt(formik.values.q_options),
            module: 2
        }
        for (let i = 0; i < parseInt(formik.values.q_options); i++) {
            data[`option_${i + 1}`] = formik.values[`option_${i + 1}`];
        }
        return data;
    }

    const createOptions = () => {
        let options = [];
        for (let i = 0; i < qOptions; i++) {
            setIsLoading(true);
            options.push({
                    name: `option_${i + 1}`,
                    label: t('option') + ` ${i + 1}`,
                }
            )
        }
        setIsLoading(false);
        return options;
    }

    const isRequired = [
        {name: t('required'), id: 1},
        {name: t('notRequired'), id: 0}
    ]

    const submitForm = () => {
        formik.handleSubmit();
        reset();
        formik.resetForm()
    }

    useEffect(() => {
        tickets();
    }, []);

    useEffect(() => {
        setQOptions(parseInt(formik.values.q_options));
        setCustomOptions(createOptions());
    }, [formik.values.q_options]);

    if (isLoading) {
        return (
            <Spinner
                visible={isLoading}
            />
        )
    }
    return (
        <Center w='100%' maxW='320'>
            <View w='100%'>
                <Center>
                    <Flex mt={3} direction='row' align='center' justify='flex-end'>
                        <Heading mr={5} fontSize={18} color='lightText'>{t('createCustomField')}</Heading>
                        <PopoverInfo/>
                    </Flex>
                    <FormControl>
                        <CustomFieldSelect
                            label={t('country')}
                            value={parseInt(formik.values.country)}
                            options={ticketsData['countries'] || []}
                            country={true}
                            name='country'
                            formik={formik}
                        />
                        <CustomFieldSelect
                            name={'type'}
                            value={parseInt(formik.values.type)}
                            options={ticketsData['typesCustomF'] || []}
                            label={t('typeCustomField')}
                            formik={formik}/>
                        {
                            formik.values.type === 5 ?
                                <CustomFieldName
                                    name={'q_options'}
                                    label={t('qOptions')}
                                    value={formik.values.q_options}
                                    placeholder={t('enterNameField')}
                                    q={setQOptions}
                                    formik={formik}/> : null
                        }
                        {
                            formik.values.type === 5 && customOptions.map((item, index) => {
                                return <CustomFieldName
                                    name={item.name}
                                    label={item.label}
                                    value={formik.values[item.name]}
                                    placeholder={t('enterNameField')}
                                    formik={formik}
                                    key={index}/>
                            })
                        }
                        <CustomFieldName
                            name={'name'}
                            label={t('fieldName')}
                            value={formik.values.name}
                            placeholder={t('enterNameField')}
                            formik={formik}/>
                        <CustomFieldSelect
                            value={parseInt(formik.values.fieldRequired)}
                            name={'fieldRequired'}
                            label={t('isRequired')}
                            options={isRequired}
                            formik={formik}
                        />
                        <ButtonCustom handler={submitForm} title={t('createCustomField')}/>
                    </FormControl>
                </Center>
            </View>
        </Center>
    );
};

export default CreateCustomField;