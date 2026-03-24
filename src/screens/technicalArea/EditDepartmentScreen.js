import React, {useState, useEffect, useContext} from 'react';
import {Center, ScrollView, Flex, Heading, Icon, Text, Link} from 'native-base';
import {ImageBackground, Platform} from "react-native";
import {AuthContext} from "@context/AuthContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import "@utils/i18n";
import {useTranslation} from "react-i18next";
import {Ionicons} from "@expo/vector-icons";
import axios from "axios";
import {BASE_URL, SUFFIX_SECTION_URL} from "@utils/config";
import defaultLang from "@utils/defaultLang";
import CustomForm from "@components/technicalArea/CustomForm";
import AlertStatus from "@components/globals/AlertStatus";
import { useRoute } from '@react-navigation/native';

const EditDepartmentScreen = (props) => {

    const {userInfo} = useContext(AuthContext);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [editDataDepartments, setEditDataDepartments] = useState([]);
    const [submitEditDataDepartments, setSubmitEditDataDepartments] = useState([]);

    const {navigation} = props;
    const route = useRoute();
    const {t} = useTranslation();

    const getEditFields = async ( token, id ) => {
        setLoading(true);
        await axios
            .get(`${BASE_URL}/${SUFFIX_SECTION_URL}/show?language=${defaultLang}&id=${id}`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            })
            .then( res => {
                let editData = res.data.data;
                setEditDataDepartments(editData);
                AsyncStorage.setItem('editDataDepartments', JSON.stringify(editData));
                setLoading(false);
            })
            .catch( err => {
                setLoading(false);
                console.log(err);
            } )
    }

    const resetNavigator = () => {
        navigation.reset({
            index: 0,
            routes: [{name: 'Departments'}],
        });
    }

    const updateDepartment = async ( name, father ) => {
        setLoading(true);
        await axios
            .post(`${BASE_URL}/${SUFFIX_SECTION_URL}/update`, {
                id: route.params.departmentId,
                name: name,
                father: father,
            }, {
                headers: {
                    'Authorization': `Bearer ${userInfo.data.access_token}`
                }
            })
            .then( res => {
                setLoading(false);
                let updateDepartment = res.data;
                setSubmitEditDataDepartments(updateDepartment);
                AsyncStorage.setItem('submitEditDataDepartments', JSON.stringify(updateDepartment));
                console.log(updateDepartment);
            } )
            .catch( err => {
                setLoading(false);
                console.log(err);
            } )
    }

    async function dataErrors(data) {
        await data
        if (data === 1) {
            setError(t('errorUpdate'));
        } else if (data === 11) {
            setError(t('userInactive'))
        } else if (data === 12){
            setError(t("departmentNotFound"))
        } else if (data === 13){
            setError(t("departmentFather"))
        } else if (data === 14){
            setError(t("departmentHaveSons"))
        } else if (data === 0) {
            setError(t('successUpdate'));
            setTimeout(() => {
                setError('');
                resetNavigator();
            }, 3000);
        } else if (data === -1) {
            setError('');
        }
    }

    useEffect(() => {
        dataErrors(submitEditDataDepartments.code_error)
    }, [submitEditDataDepartments])

    useEffect(() => {
        const token = userInfo.data.access_token;
        const id = route.params.departmentId;
        dataErrors(-1)
        getEditFields(token, id);
    }, [])

    return (
        <Center bg='bg.400' w='100%' safeArea>
            <ImageBackground source={require('@assets/dc-bg.png')} style={{width: '100%', height: '100%'}}>
                <Center>
                    <ScrollView w='100%' maxW='320'>
                        <Center mt={8} mb={5}>
                            <Heading color='lightText'>{t('technicalArea.edit')}</Heading>
                        </Center>
                        <Flex direction='row' align='center'>
                            <Link onPress={resetNavigator}>
                                <Icon
                                    as={Ionicons}
                                    name={Platform.OS === 'ios' ? 'ios-chevron-back' : 'md-arrow-back'}
                                    size="7"
                                    color={'white'}
                                />
                                <Text color='lightText' ml={3} fontSize='16'>{t('goBack')}</Text>
                            </Link>
                        </Flex>
                        <Center>
                            {
                                error !== '' ?
                                    <AlertStatus
                                        message={error}
                                        status={submitEditDataDepartments.status ? `success` : `error`}
                                    /> : ""
                            }
                        </Center>
                        <CustomForm apiData={editDataDepartments} loading={loading} handler={updateDepartment}/>
                    </ScrollView>
                </Center>
            </ImageBackground>
        </Center>
    );
}

export default EditDepartmentScreen;