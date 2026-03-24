import React, {useState, useEffect, useContext} from 'react';
import {Text, Center, Heading, FormControl, ScrollView, Box, useToast} from 'native-base';
import ScreenFatherComponent from "@components/services/ScreenFatherComponent";
import {useFormik} from "formik";
import axios from "axios";
import * as Yup from 'yup';
import Spinner from "react-native-loading-spinner-overlay";
import "@utils/i18n";
import {
    BASE_URL,
    SUFFIX_TICKETS_URL,
} from "@utils/config";
import {useTranslation} from "react-i18next";
import CustomFieldName from "@components/customInputs/CustomFieldName";
import CustomFieldDate from "@components/customInputs/CustomFieldDate";
import ButtonCustom from "@components/globals/ButtonCustom";
import {useRoute} from "@react-navigation/native";
import {AuthContext} from "@context/AuthContext";

const EditMeetTicketScreen = (props) => {

    const [isLoading, setIsLoading] = useState(false);

    const {t} = useTranslation();
    const {userInfo} = useContext(AuthContext);
    const route = useRoute();
    const toast = useToast();

    const {navigation}=props;

    const updateMeetTicket = async (startDate, endDate) => {
        setIsLoading(true);
        await axios
            .post(`${BASE_URL}/${SUFFIX_TICKETS_URL}/updateScheduleCall`, {
                call_id: route.params.callId,
                start_date: startDate,
                finish_date: endDate,
            },{
                headers: {
                    'Authorization': `Bearer ${userInfo.data.access_token}`,
                }
            })
            .then((response) => {
                setIsLoading(false);
                console.log('Edit data', response.data);
                if (response.data.status) {
                    goToMeetsTicket();
                    toast.show({
                        render: () => {
                            return (
                                <Box px="2" py="1" rounded="sm" bg={`success.400`} mb={2}>
                                    <Text fontSize='md' color='white'>{t('meets.updateSuccess')}</Text>
                                </Box>
                            )
                        }
                    })
                } else {
                    toast.show({
                        render: () => {
                            return (
                                <Box px="2" py="1" rounded="sm" bg={`danger.400`} mb={2}>
                                    <Text fontSize='md' color='white'>{t('meets.updateError')}</Text>
                                </Box>
                            )
                        }
                    })
                }
            })
            .catch((error) => {
                setIsLoading(false);
                console.log(error);
            });
    }

    const formik = useFormik({
        initialValues: {},
        validateOnChange: false,
        onSubmit: values => {
            // console.log(values);
            updateMeetTicket(formik.values.startDate, formik.values.endDate);

    }})

    const goToMeetsTicket = () => {
        navigation.navigate("ViewMeetsTicket", {
            ticketId: route.params.ticketId,
        });
    }

    useEffect(() => {
        formik.setFieldValue('startDate', route.params.startDate);
        formik.setFieldValue('endDate', route.params.endDate);
    }, [])

    return (
        <ScreenFatherComponent>
            <Center mt={8} mb={5}>
                <ScrollView w='100%' maxW='320' >
                    <Center>
                        <Heading color='lightText'>{`${t('meets.edit')} ${route.params.callId}`}</Heading>
                        <FormControl>
                            <CustomFieldDate
                                label={t('meets.startDate')}
                                name='startDate'
                                formik={formik}
                                value={ formik.values.startDate}
                                required={true}
                            />
                            <CustomFieldDate
                                label={t('meets.endDate')}
                                name='endDate'
                                formik={formik}
                                value={ formik.values.endDate}
                                required={true}
                            />
                            <CustomFieldName
                                label={t('meets.comments')}
                                name='comments'
                                placeholder={t('meets.comments')}
                                formik={formik}
                                value={formik.values.comments}
                            />
                            <ButtonCustom
                                title={t('meets.update')}
                                handler={formik.handleSubmit}
                            />
                        </FormControl>
                    </Center>
                </ScrollView>
            </Center>
        </ScreenFatherComponent>
    );
};

export default EditMeetTicketScreen;