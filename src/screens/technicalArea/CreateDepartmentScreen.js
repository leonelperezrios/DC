import React, { useState, useEffect, useContext } from 'react';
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

const CreateDepartmentScreen = (props) => {

    const {userInfo} = useContext(AuthContext);

    const [field, setField] = useState([]);
    const [fieldSubmit, setFieldSubmit] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const getFields = async ( token ) => {
        setLoading(true);
        await axios
            .get(`${BASE_URL}/${SUFFIX_SECTION_URL}/create?language=${defaultLang}`,
                {headers: {'Authorization': `Bearer ${token}`}
            })
            .then( res => {
                let data = res.data;
                setField(data.data);
                AsyncStorage.setItem('field', JSON.stringify(data.data));
                setLoading(false);
            })
            .catch( err => {
                setLoading(false);
                console.log(err);
            });
    }

    const storeDepartment = async (name, father) => {
        setLoading(true);
        await axios
            .post(`${BASE_URL}/${SUFFIX_SECTION_URL}/store/`,
                {
                    name: name,
                    father: father,
                },
                {headers: {'Authorization': `Bearer ${userInfo.data.access_token}`}
            })
            .then( res => {
                let storeData = res.data;
                setLoading(false);
                setFieldSubmit(storeData);
                AsyncStorage.setItem('fieldSubmit', JSON.stringify(storeData));
            })
            .catch( err => {
                setLoading(false);
                console.log(err);
            })
    }

    const {navigation} = props;
    const {t} = useTranslation();

    const resetNavigator = () => {
        navigation.reset({
            index: 0,
            routes: [{name: 'Departments'}],
        });
    }

    async function dataErrors(data) {
        await data
        if (data === 1) {
            setError(t('errorCreateDepartment'));
        }  else if (data === 11) {
            setError(t('userInactive'))
        } else if (data === 0) {
            setError(t('departmentCreated'))
            setTimeout(() => {
                setError('');
                resetNavigator();
            }, 3000);
        } else if (data === -1) {
            setError('');
        }
    }

    useEffect(() => {
        dataErrors(fieldSubmit.code_error);
    }, [fieldSubmit]);


    useEffect(() => {
        const token = userInfo.data.access_token;
        dataErrors(-1);
        getFields(token);
    }, []);

    return (
        <Center bg='bg.400' w='100%' safeArea>
            <ImageBackground source={require('@assets/dc-bg.png')} style={{width: '100%', height: '100%'}}>
                <Center>
                    <ScrollView w='100%' maxW='320'>
                        <Center mt={8} mb={5}>
                            <Heading color='lightText'>{t('technicalArea.create')}</Heading>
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
                                        status={fieldSubmit.status ? `success` : `error`}
                                    /> : ""
                            }
                        </Center>
                        <CustomForm apiData={field} loading={loading} handler={storeDepartment} titleButton={t('technicalArea.save')} />
                    </ScrollView>
                </Center>
            </ImageBackground>
        </Center>
    );
}

export default CreateDepartmentScreen;