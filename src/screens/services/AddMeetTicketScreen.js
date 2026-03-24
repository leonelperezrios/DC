import React, {useState, useContext} from 'react';
import {Center, ScrollView, Heading, Text, Flex, FormControl, Box, useToast,} from "native-base";
import {ImageBackground} from "react-native";
import axios from "axios";
import {useFormik} from "formik";
import {
    BASE_URL,
    SUFFIX_TICKETS_URL,
} from "@utils/config";
import Spinner from "react-native-loading-spinner-overlay";
import "@utils/i18n";
import {useTranslation} from "react-i18next";
import {AuthContext} from "@context/AuthContext";
import {useRoute} from "@react-navigation/native";
import CustomFieldName from "@components/customInputs/CustomFieldName";
import ButtonCustom from "@components/globals/ButtonCustom";
import CustomFieldDate from "@components/customInputs/CustomFieldDate";
import ScrollViewFatherComponent from "@components/globals/ScrollViewFatherComponent";

const AddMeetTicketScreen = (props) => {

    const [isLoading, setIsLoading] = useState(false);

    const {userInfo} = useContext(AuthContext);

    const {t} = useTranslation();
    const toast = useToast();

    const route = useRoute();

    const {navigation} = props;

    const saveMeetTicket = async (session, startDate, endDate) => {
        setIsLoading(true);
        await axios
            .post(`${BASE_URL}/${SUFFIX_TICKETS_URL}/scheduleCall`, {
                ticket_id: route.params.ticketId,
                session: session,
                start_date: startDate,
                finish_date: endDate,
            }, {
                headers: {

                    Authorization: `Bearer ${userInfo.data.access_token}`,
                },
            })
            .then((response) => {
                setIsLoading(false);
                console.log(response.data);
                if (response.data.status) {
                    goToMeetsTicket();
                    toast.show({
                        render: () => {
                            return (
                                <Box px="2" py="1" rounded="sm" bg={`success.400`} mb={2}>
                                    <Text fontSize='md' color='white'>{t('meets.success')}</Text>
                                </Box>
                            )
                        }
                    })
                } else {
                    toast.show({
                        render: () => {
                            return (
                                <Box px="2" py="1" rounded="sm" bg={`danger.400`} mb={2}>
                                    <Text fontSize='md' color='white'>{t('meets.error')}</Text>
                                </Box>
                            )
                        }
                    })
                }
            })
            .catch((error) => {
                console.log(error);
                setIsLoading(false);
            });
    }

    const formik = useFormik({
        initialValues: {},
        validateOnChange: false,
        onSubmit: values => {
            // console.log(values);
            saveMeetTicket(formik.values.comments, formik.values.startDate, formik.values.endDate);
        }
    })

    const goToMeetsTicket = () => {
        navigation.navigate("ViewMeetsTicket", {
            ticketId: route.params.ticketId,
        });
    }

    return (
        <ScrollViewFatherComponent>
            {
                isLoading ? <Spinner visible={isLoading} /> : null
            }
            <Center w='100%'>
                <Heading my={5} >{`${t('meets.schedule')} ${t('services.service')} ${route.params.ticketId}`}</Heading>
                <FormControl>
                    <CustomFieldDate
                        label={t('meets.startDate')}
                        name='startDate'
                        formik={formik}
                        value={formik.values.startDate}
                        required={true}
                    />
                    <CustomFieldDate
                        label={t('meets.endDate')}
                        name='endDate'
                        formik={formik}
                        value={formik.values.endDate}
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
                        title={t('meets.save')}
                        handler={formik.handleSubmit}
                    />
                </FormControl>
            </Center>
        </ScrollViewFatherComponent>
    )
}

export default AddMeetTicketScreen;
