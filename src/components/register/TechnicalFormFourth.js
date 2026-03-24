import React, { useState, useEffect, useContext } from 'react';
import { Text, Center, ScrollView, Image, Box, View, FormControl } from "native-base";
import "@utils/i18n";
import { useTranslation } from "react-i18next";
import AlertStatus from "@components/globals/AlertStatus";
import TechnicalFormThird from "@components/register/TechnicalFormThird";
import Logo from '@assets/LOGO-V2.png';
import { AuthContext } from "@context/AuthContext";
import ButtonCustom from "@components/globals/ButtonCustom";
import CustomFieldFilePicker from '@components/customInputs/CustomFieldFilePicker';

import { haveNumbers, haveCapitalLetter } from '@utils/validateForm';

import { useFormik } from "formik";
import * as Yup from 'yup';

const TechnicalFormFourth = (props) => {

    const [isLoading, setIsLoading] = useState();
    const { userInfo, createUserTecnical } = useContext(AuthContext);
    const [areaDocuments, setAreaDocuments] = useState([]);
    const { t } = useTranslation();


    const { navigation, data1, data2, handler, selectedObjectItemsCol, selectedObjectItemsUsa, areaTechnicalXCountries } = props

    const formik = useFormik({
        initialValues: {},
        validationSchema: Yup.object({}),
        enableReinitialize: true,
        validateOnChange: false,
        validate: (values) => {
            const errors = {}
            let validationNumber = haveNumbers(data2.password);
            let validationCapitalLetter = haveCapitalLetter(data2.password);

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
            let data = {};
            if (selectedObjectItemsCol !== undefined) {
                for (let i = 0; i < selectedObjectItemsCol.length; i++) {
                    if (selectedObjectItemsCol[i].sons.length === 0 || selectedObjectItemsCol[i].sons === undefined) {
                        data[`${selectedObjectItemsCol[i].name}`] = formik.values[`${selectedObjectItemsCol[i].name}`]
                    }
                }
            }
            if (selectedObjectItemsUsa !== undefined) {
                for (let i = 0; i < selectedObjectItemsUsa.length; i++) {
                    if (selectedObjectItemsUsa[i].sons.length === 0 || selectedObjectItemsUsa[i].sons === undefined) {
                        data[`${selectedObjectItemsUsa[i]['name']}`] = formik.values[`${selectedObjectItemsUsa[i]['name']}`]
                    }
                }
            }

            createUserTecnical(
                data1.name,
                data1.surname,
                data1.user,
                data1.email,
                data1.country_id,
                data2.type_document,
                data2.number_doc,
                data2.phone,
                data2.password,
                data2.confirmPassword,
                data2.campo_1,
                data2.campo_2,
                data2.campo_3,
                data2.campo_4,
                data2.campo_5,
                data2.campo_6,
                data2.campo_7,
                data2.campo_8,
                areaTechnicalXCountries,
                data
            );

        }
    })

    return (
        <Center>
            <View w='100%' >
                <FormControl>
                    <Text fontWeight='bold' >{t('registerUsers.selectDocuments')}</Text>
                    <Box h={500}>
                        <ScrollView showsVerticalScrollIndicator={false}>
                            {
                                selectedObjectItemsCol !== undefined ?
                                    selectedObjectItemsCol.map((item, index) => {
                                        if (item.sons === undefined || item.sons.length === 0) {
                                            return (
                                                <CustomFieldFilePicker
                                                    key={index}
                                                    required={true}
                                                    label={item.name}
                                                    name={item.name}
                                                    country={item.country_id}
                                                    formik={formik}
                                                />
                                            )
                                        }
                                    }) : null
                            }
                            {
                                selectedObjectItemsUsa !== undefined ?
                                    selectedObjectItemsUsa.map((item, index) => {
                                        if (item.sons === undefined || item.sons.length === 0) {
                                            return (
                                                <CustomFieldFilePicker
                                                    key={index}
                                                    label={item.name}
                                                    name={item.name}
                                                    value={item.value}
                                                    country={item.country_id}
                                                    formik={formik}
                                                />
                                            )
                                        }
                                    }) : null
                            }
                        </ScrollView>
                    </Box>
                    <Center>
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
                    </Center>
                </FormControl>
            </View>
        </Center>
    )
}

export default TechnicalFormFourth;