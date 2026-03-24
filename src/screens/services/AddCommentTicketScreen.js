import React, {useContext, useState} from 'react';
import {ScrollView, Center, Text, Heading, FormControl, Box, useToast} from "native-base";
import {ImageBackground} from "react-native";
import "@utils/i18n";
import {useTranslation} from "react-i18next";
import {useRoute} from "@react-navigation/native";
import typeComments from "@utils/typeComments";
import Spinner from "react-native-loading-spinner-overlay";
import CustomFieldSelect from "@components/customInputs/CustomFieldSelect";
import {useFormik} from "formik";
import axios from "axios";
import defaultLang from "@utils/defaultLang";
import commentTypeEs from "@utils/commentTypeEs";
import CustomFieldTextArea from "@components/customInputs/CustomFieldTextArea";
import ButtonCustom from "@components/globals/ButtonCustom";
import {BASE_URL, SUFFIX_TICKETS_URL, SUFFIX_USER_CLIENT_URL} from "@utils/config";
import {AuthContext} from "@context/AuthContext";
import ScrollViewFatherComponent from "@components/globals/ScrollViewFatherComponent";

const AddCommentTicketScreen = (props) => {

    const [isLoading, setIsLoading] = useState(false);
    const [commentSaved, setCommentSaved] = useState({});

    const {navigation} = props;
    const route = useRoute();
    const {userInfo} = useContext(AuthContext);
    const toast = useToast();

    const goToTicket = () => {
        navigation.navigate("ViewTicket", {ticketId: route.params.ticketId});
    }

    const saveComment = async (comment, type) => {
        setIsLoading(true);
        let url = userInfo.data.typeU_id === 1 ? `${BASE_URL}/${SUFFIX_TICKETS_URL}/addComment` : `${BASE_URL}/${SUFFIX_USER_CLIENT_URL}/${SUFFIX_TICKETS_URL}/addComment`;

        await axios
            .post(url,
                {
                    ticket_id: route.params.ticketId,
                    comment: comment,
                    type: type,
                },
                {
                    headers: {
                        Authorization: `Bearer ${userInfo.data.access_token}`,
                    },
                })
            .then(response => {
                setIsLoading(false);
                setCommentSaved(response.data);
                if (response.data.status) {
                    toast.show({
                        render: () => {
                            return <Box px="2" py="1" rounded="sm" bg='success.400' mb={2}>
                                <Text fontSize='md' color='white'>{t('comments.success')}</Text>
                            </Box>
                        }
                    })
                    goToTicket();
                } else {
                    toast.show({
                        render: () => {
                            return <Box px="2" py="1" rounded="sm" bg='danger.400' mb={2}>
                                <Text fontSize='md' color='white'>{t('comments.error')}</Text>
                            </Box>
                        }
                    })
                }
            }).catch(error => {
                setIsLoading(false);
                console.log(error);
            });
    }

    const formik = useFormik({
        initialValues: {},
        validateOnChange: false,
        onSubmit: () => {
            saveComment(formik.values.comment, formik.values.type);
        }
    });

    const {t} = useTranslation();

    return (
        <ScrollViewFatherComponent>
            {
                isLoading ?
                    <Spinner visible={isLoading}/> : null
            }
            <Center>
                <Heading my={5}>
                    {`${t('add')} ${t('comments.title')} ${t('services.service')} ${route.params.ticketId}`}
                </Heading>
                <FormControl>
                    <CustomFieldSelect
                        label={t('comments.commentType')}
                        name='type'
                        formik={formik}
                        value={userInfo.data.tyepU_id === 1 ? formik.values.type : formik.values.type = 2}
                        options={defaultLang === 'en' ? typeComments : commentTypeEs}
                        required={true}
                        editable={userInfo.data.typeU_id === 1 ? false : true}
                    />

                    <CustomFieldTextArea
                        label={t('comments.typeComment')}
                        placeholder={t('comments.typeComment')}
                        formik={formik}
                        name='comment'
                        required={true}
                        value={formik.values.comment}
                    />
                    <ButtonCustom
                        title={`${t('add')} ${t('comments.title')}`}
                        handler={formik.handleSubmit}
                    />

                </FormControl>
            </Center>
        </ScrollViewFatherComponent>
    )
}

export default AddCommentTicketScreen;
