import React, {useContext, useEffect, useState} from 'react';
import {Box, Center, FormControl, Heading, ScrollView, Text, useToast} from 'native-base';
import {ImageBackground} from "react-native";
import axios from "axios";
import {
    BASE_URL, SUFFIX_FIELDS_URL,
    SUFFIX_SECTION_URL,
    SUFFIX_TICKETS_PRIORITIES_URL,
    SUFFIX_TICKETS_URL,
    SUFFIX_USERS_DESIGNATE
} from "@utils/config";
import Spinner from "react-native-loading-spinner-overlay";
import {useFormik} from "formik";
import "@utils/i18n";
import {useTranslation} from "react-i18next";
import {useRoute} from "@react-navigation/native";
import {AuthContext} from "@context/AuthContext";
import CustomFieldSelect from "@components/customInputs/CustomFieldSelect";
import ButtonCustom from "@components/globals/ButtonCustom";
import CustomFieldName from "@components/customInputs/CustomFieldName";
import CustomFieldTextArea from "@components/customInputs/CustomFieldTextArea";
import defaultLang from "@utils/defaultLang";
import stateTicketListEn from "@utils/stateTicketListEn";
import stateTicketList from "@utils/stateTicketList";

const EditTicketScreen = (props) => {

    const [editTicket, setEditTicket] = useState({});
    const [updateTicket, setUpdateTicket] = useState({});
    const [sonsClientList, setSonsClientList] = useState([]);
    const [prioritiesList, setPrioritiesList] = useState([]);
    const [userDesignated, setUserDesignated] = useState([]);
    const [fatherClient, setFatherClient] = useState([]);
    const [priorityId, setPriorityId] = useState(0);
    const [idFatherClient, setIdFatherClient] = useState(null);
    const [sonsClient, setSonsClient] = useState([]);
    const [selectedValues, setSelectedValues] = useState([]);
    const [lastSonClient, setLastSonClient] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [levelDepartment, setLevelDepartment] = useState(1);
    const [customFields, setCustomFields] = useState([]);

    const {userInfo} = useContext(AuthContext);

    const {navigation} = props;
    const route = useRoute();
    const {t} = useTranslation();
    const toast = useToast();

    const requestFieldsEditTicket = async () => {
        setIsLoading(true);
        await axios.get(`${BASE_URL}/${SUFFIX_TICKETS_URL}/edit/${route.params.ticketId}/`,
            {headers: {Authorization: `Bearer ${userInfo.data.access_token}`}})
            .then(response => {
                console.log('Edit', response.data);
                setEditTicket(response.data);
                setIsLoading(false);
            }).catch(error => {
                console.log('Edit tickets',error);
                setIsLoading(false);
            })
    }

    const updateTicketApi = async (data) => {
        setIsLoading(true);
        await axios
            .post(`${BASE_URL}/${SUFFIX_TICKETS_URL}/update`, data,
                {headers: {Authorization: `Bearer ${userInfo.data.access_token}`}})
            .then(response => {
                console.log('Update', response.data);
                setUpdateTicket(response.data);
                setIsLoading(false);
                if (response.data.status) {
                    toast.show({
                        render: () => {
                            return <Box px="2" py="1" rounded="sm" bg='success.400' mb={2}>
                                <Text fontSize='md' color='white'>{t('services.updateSuccess')}</Text>
                            </Box>
                        }
                    })
                    goToTickets();
                } else {
                    toast.show({
                        render: () => {
                            return <Box px="2" py="1" rounded="sm" bg='danger.400' mb={2}>
                                <Text fontSize='md' color='white'>{t('services.updateError')}</Text>
                            </Box>
                        }
                    })
                }
            }).catch(error => {
                setIsLoading(false);
                console.log('update',error);
            })
    }

    const dataForm = () => {
        let data = {
            designate_id: formik.values.userDesignate,
            id: route.params.ticketId,
            level_section: levelDepartment,
            priority_id: formik.values.priorityID,
            state: formik.values.status,
        }

        if (customFields !== undefined){
            for (let i = 0; i < customFields.length; i++) {
                data[`campo_${customFields[i]['field']['id']}`] = formik.values[`campo_${customFields[i]['field']['id']}`];
            }
        }

        data[`section_id_${levelDepartment}`] = idFatherClient;

        return data;
    }

    const getPriorities = async () => {
        setIsLoading(true);
        await axios
            .get(`${BASE_URL}/${SUFFIX_TICKETS_URL}/${SUFFIX_TICKETS_PRIORITIES_URL}/list`,
                {headers: {'Authorization': `Bearer ${userInfo.data.access_token}`}})
            .then(response => {
                setIsLoading(false)
                setPrioritiesList(response.data.data);
            }).catch(error => {
                setIsLoading(false)
                console.log('priorities',error);
            });
    }

    const getFatherSection = async () => {
        setIsLoading(true);
        await axios
            .get(`${BASE_URL}/${SUFFIX_SECTION_URL}/1`,
                {headers: {'Authorization': `Bearer ${userInfo.data.access_token}`}})
            .then(response => {
                let fathers = [];
                let sons = [];
                for (let i = 0; i < response.data.data.length; i++) {
                    fathers.push(response.data.data[i]['father']);
                    sons.push(response.data.data[i]['sons']);
                }
                setFatherClient(fathers);
                setSonsClientList(sons);
                setIsLoading(false)
            }).catch(error => {
                setIsLoading(false);
                console.log('Father',error);
            });
    }

    const getUserDesignate = async (id) => {
        setIsLoading(true);
        await axios
            .get(`${BASE_URL}/${SUFFIX_TICKETS_URL}/${SUFFIX_USERS_DESIGNATE}?section_id=${id}`,
                {headers: {'Authorization': `Bearer ${userInfo.data.access_token}`}})
            .then(response => {
                setUserDesignated(response.data.data);
                console.log('userDesignate',response.data.data);
                setIsLoading(false)
            }).catch(error => {
                setIsLoading(false);
                console.log(' UserDesignate', error);
            });
    }

    const getSonsSection = async (id) => {
        setIsLoading(true);
        await axios
            .get(`${BASE_URL}/${SUFFIX_TICKETS_URL}/getSons/${id}`,
                {headers: {'Authorization': `Bearer ${userInfo.data.access_token}`}})
            .then(response => {
                if (response.data.data.length > 0) {
                    setSonsClient(response.data.data);
                    setLastSonClient(false);
                } else {
                    setSelectedValues(response.data.data);
                    setLastSonClient(true);
                }
                setIsLoading(false)
            }).catch(error => {
                setIsLoading(false);
                console.log('SonsSection',error);
            });
    }

    const getLevel = async (id) => {
        await id;
        let levelSons = sonsClientList[1]
        let levelFather = fatherClient
        for (let i = 0; i < levelSons.length; i++) {
            if (id === levelSons[i].id) {
                setLevelDepartment(levelSons[i].level);
            }
            for (let j = 0; j < levelFather.length; j++) {
                if (id === levelFather[j].id) {
                    setLevelDepartment(1);
                }
            }
        }
    }

    const getCustomFields = async () => {
        setIsLoading(true);
        await axios
            .get(`${BASE_URL}/${SUFFIX_FIELDS_URL}/tickets/`,
                {headers: {'Authorization': `Bearer ${userInfo.data.access_token}`}},)
            .then(res => {
                let dataTickets = res.data;
                setCustomFields(dataTickets.data.customFields)
                // console.log(dataTickets.data.customFields)
                setIsLoading(false);
            })
            .catch(err => {
                console.log('Custom Fields',err);
                setIsLoading(false);
            });
    }

    const formik = useFormik({
        initialValues: {},
        validateOnChange: false,
        onSubmit: () => {
            // console.log(formik.values);
            // console.log(dataForm())
            updateTicketApi(dataForm());
        }
    });

    const getFatherID = (id) => {
        setIdFatherClient(id);
    }

    const goToTickets = () => {
        navigation.navigate('ListTickets', {ticketId: route.params.ticketId});
    }

    const getSonsData = async (id) => {
        await id;
        getSonsSection(id);
    }

    useEffect(() => {
        requestFieldsEditTicket();
        getFatherSection();
        getPriorities();
        getCustomFields();
    }, []);

    useEffect(() => {
        if (idFatherClient) {
            getSonsData(idFatherClient);
            getLevel(idFatherClient)
            getUserDesignate(idFatherClient);
        }
    }, [idFatherClient]);

    useEffect(() => {
        setSonsClient([]);
    }, [formik.values.department]);

    return (
        <Center bg='bg.400' w='100%' safeArea>
            <ImageBackground source={require('@assets/dc-bg.png')} style={{width: '100%', height: '100%'}}>
                {
                    isLoading ? <Spinner visible={isLoading}/> : null
                }
                <Center mt={8} mb={5}>
                    <Heading color='lightText'>{t('services.edit')}</Heading>
                    <ScrollView w='100%' maxW='320'>
                        <FormControl>
                            <CustomFieldSelect
                                label={t('technicalArea.title')}
                                name='department'
                                formik={formik}
                                value={formik.values.department === undefined ? editTicket.data.ticket.section_id : formik.values.department}
                                options={fatherClient}
                                id={getFatherID}
                                required={true}
                            />

                            {sonsClient.length !== 0 ? <CustomFieldSelect
                                label={t('technicalArea.subarea')}
                                name='subDepartment'
                                formik={formik}
                                value={formik.values.subDepartment}
                                options={sonsClient}
                                id={getFatherID}
                                required={true}
                            /> : lastSonClient && sonsClient.length !== 0 ? <CustomFieldSelect
                                label={t('technicalArea.subarea')}
                                name='subDepartment'
                                formik={formik}
                                value={formik.values.subDepartment = idFatherClient}
                                options={selectedValues}
                                id={getFatherID}
                                required={true}
                            /> : null}
                            <CustomFieldSelect
                                label={t('priority')}
                                name='priorityID'
                                formik={formik}
                                value={formik.values.priorityID}
                                options={prioritiesList}
                                required={true}
                            />

                            <CustomFieldSelect
                                label={t('status')}
                                name='status'
                                formik={formik}
                                value={formik.values.status}
                                options={defaultLang === 'en' ? stateTicketListEn : stateTicketList}
                                required={true}
                            />

                            <CustomFieldSelect
                                label={t('designate')}
                                name='userDesignate'
                                formik={formik}
                                value={formik.values.userDesignate}
                                options={userDesignated}
                                required={true}
                            />

                            {customFields !== undefined && customFields.map((item, index) => {
                                switch (item['field']['type']) {
                                    case 1:
                                        return <CustomFieldName
                                            key={index}
                                            label={item['field']['name']}
                                            name={`campo_${item['field']['id']}`}
                                            formik={formik}
                                            value={formik.values[`campo_${item['field']['id']}`]}
                                            placeholder={t('enterValue')}
                                            required={item['field']['required']}
                                        />
                                    case 2:
                                        return <CustomFieldName
                                            key={index}
                                            label={item['field']['name']}
                                            name={`campo_${item['field']['id']}`}
                                            formik={formik}
                                            value={formik.values[`campo_${item['field']['id']}`]}
                                            placeholder={t('enterValue')}
                                            type={'numeric'}
                                            required={item['field']['required']}
                                        />
                                    case 3:
                                        return <CustomFieldTextArea
                                            key={index}
                                            label={item['field']['name']}
                                            name={`campo_${item['field']['id']}`}
                                            formik={formik}
                                            value={formik.values[`campo_${item['field']['id']}`]}
                                            placeholder={t('enterValue')}
                                            required={item['field']['required']}
                                        />
                                    case 5:
                                        return <CustomFieldSelect
                                            key={index}
                                            label={item['field']['name']}
                                            name={`campo_${item['field']['id']}`}
                                            formik={formik}
                                            value={formik.values[`campo_${item['field']['id']}`]}
                                            options={item['options']}
                                            required={item['field']['required']}
                                        />
                                }
                            })}
                            <ButtonCustom handler={formik.handleSubmit} title={t('services.update')}/>
                        </FormControl>
                    </ScrollView>
                </Center>
            </ImageBackground>
        </Center>
    );
}

export default EditTicketScreen;
