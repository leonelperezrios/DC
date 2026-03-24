import React, { useState, useEffect } from 'react';
import { View, Center, FormControl, Box } from "native-base";
import StackInputSelect from "@components/user/StackInputSelect";
import StackInputCheckbox from "@components/user/StackInputCheckbox";
import StackInputText from "@components/user/StackInputText";
import StackInputNumber from "@components/user/StackInputNumber";
import StackInputTextArea from "@components/user/StackInputTextArea";
import StackInputDate from "@components/user/StackInputDate";
import ButtonCustom from "@components/globals/ButtonCustom";
import {useFormik} from "formik";
import * as Yup from 'yup';
import Spinner from "react-native-loading-spinner-overlay";

const CustomForm = ({ apiData, loading, handler, titleButton }) => {

    const initialValues = ( data ) => {
        let initialValues = {};
        data.forEach(item => {
            initialValues[item.name] = item.value;
        });
        return initialValues;
    }

    const formik = useFormik({
        initialValues: initialValues(apiData),
        validationSchema: Yup.object({}),
        validateOnChange: false,
        enableReinitialize: true,
        onSubmit: () => {
            handler(formik.values.name, formik.values.father);
        }
    })

    if (loading) {
        return <Spinner visible={loading}/>
    }

    return (
        <Center>
            <View w='100%' maxW='320'>
                <Box w='100%'>
                    <FormControl>
                        {apiData.map((item, index) => {
                            switch (item.type) {
                                case 'text':
                                    return <StackInputText key={index} label={item.label} name={item.name}
                                                           type={item.type} required={item.required}
                                                           placeholder={item.placeholder} isSelect={item.isSelect}
                                                           value={formik.values[item.name] === undefined ? item.value : formik.values[item.name]}
                                                           formik={formik}/>
                                case 'email':
                                    return <StackInputText key={index} label={item.label} name={item.name}
                                                           type={item.type} required={item.required}
                                                           placeholder={item.placeholder} isSelect={item.isSelect}
                                                           value={formik.values[item.name] === undefined ? item.value : formik.values[item.name]}
                                                           formik={formik}/>
                                case 'numeric':
                                    return <StackInputNumber key={index} label={item.label} name={item.name}
                                                             type={item.type} required={item.required}
                                                             placeholder={item.placeholder} isSelect={item.isSelect}
                                                             value={formik.values[item.name] === undefined ? item.value : formik.values[item.name]}
                                                             formik={formik}/>
                                case 'select':
                                    return <StackInputSelect key={index} label={item.label} name={item.name}
                                                             required={item.required}
                                                             options={item.options}
                                                             value={parseInt(formik.values[item.name] || item.value)}
                                                             formik={formik}
                                    />
                                case 'checkbox':
                                    return <StackInputCheckbox key={index} label={item.label} name={item.name}
                                                               type={item.type} required={item.required}
                                                               placeholder={item.placeholder} isSelect={item.isSelect}
                                                               value={formik.values[item.name] === undefined ? item.value : formik.values[item.name]}
                                                               formik={formik}/>
                                case 'textarea':
                                    return <StackInputTextArea key={index} label={item.label} name={item.name}
                                                               type={item.type} required={item.required}
                                                               placeholder={item.placeholder} isSelect={item.isSelect}
                                                               value={formik.values[item.name] === undefined ? item.value : formik.values[item.name]}
                                                               formik={formik}/>
                                case 'date':
                                    return <StackInputDate key={index} label={item.label} name={item.name}
                                                           type={item.type} required={item.required}
                                                           isSelect={item.isSelect}
                                                           value={formik.values[item.name] === undefined ? item.value : formik.values[item.name]}
                                                           formik={formik}/>
                            }
                        })}
                        <Box mt={5} pb={8}>
                            <ButtonCustom handler={formik.handleSubmit} title={titleButton}/>
                        </Box>
                    </FormControl>

                </Box>
            </View>
        </Center>
    )
}

export default CustomForm;
