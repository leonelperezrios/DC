import React, { useState, useEffect, useContext } from 'react';
import { View, Text, Icon, Flex, Button, Modal, Center, Select } from 'native-base';
import { Ionicons } from "@expo/vector-icons";
import TreeView from "react-native-final-tree-view";
import { AuthContext } from "@context/AuthContext";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { BASE_URL, SUFFIX_SECTION_URL } from "@utils/config";
import { Platform } from "react-native";
import "@utils/i18n";
import { useTranslation } from "react-i18next";
import Spinner from "react-native-loading-spinner-overlay";

const TreeList = ({ handler, reset }) => {

    const { t } = useTranslation();

    const { userInfo } = useContext(AuthContext);

    const [treeData, setTreeData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [idDepartment, setIdDepartment] = useState(null);
    const [nameDepartment, setNameDepartment] = useState(null);
    const [archiveData, setArchiveData] = useState([]);
    const [error, setError] = useState('');
    const [state, setState] = useState(2);

    const getApiDepartments = async (data) => {
        setIsLoading(true);
        await axios
            .get(`${BASE_URL}/${SUFFIX_SECTION_URL}/${state}`,
                {
                    headers: {
                        Authorization: `Bearer ${data}`,
                    },
                })
            .then(res => {
                let dataTree = res.data;
                setTreeData(dataTree.data);
                dataTree.data.forEach((item, index) => {
                    item.id = index;
                });
                AsyncStorage.setItem("treeData", JSON.stringify(dataTree.data));
                setIsLoading(false);
            })
            .catch(err => {
                console.log(err);
                setIsLoading(false);
            });
    }

    const archiveDepartment = async (id) => {
        setIsLoading(true);
        await axios
            .post(`${BASE_URL}/${SUFFIX_SECTION_URL}/archive/`,
                {
                    id: id
                },
                { headers: { Authorization: `Bearer ${userInfo.data.access_token}` } }
            )
            .then(res => {
                let archiveData = res.data;
                setArchiveData(archiveData);
                AsyncStorage.setItem("archiveData", JSON.stringify(archiveData));
                setIsLoading(false);
            })
            .catch(err => {
                console.log(err);
                setIsLoading(false);
            })
    }

    const navigateToEdit = (id) => {
        handler(id);
    }

    const getIndicator = (isExpanded, hasChildrenNodes, level) => {
        if (!hasChildrenNodes) {
            return <Icon
                as={Ionicons}
                name={Platform.OS === 'ios' ? 'ios-ellipse' : 'md-ellipse'}
                size="5"
                color={'dc.400'}
                mr={4}
            />
        } else if (isExpanded) {
            return <Icon
                as={Ionicons}
                name={Platform.OS === 'ios' ? 'ios-chevron-down-circle' : 'md-chevron-down-circle'}
                size="5"
                color={'dc.400'}
                mr={4}
            />
        } else if (level > 2) {
            return '>'
        } else {
            return <Icon
                as={Ionicons}
                name={Platform.OS === 'ios' ? 'ios-chevron-forward-circle' : 'md-chevron-forward-circle'}
                size="5"
                color={'dc.400'}
                mr={4}
            />
        }
    }

    async function dataErrors(data) {
        await data
        if (data === 1) {
            setError(t('errorCreateDepartment'));
        } else if (data === 11) {
            setError(t('userInactive'))
        } else if (data === 0) {
            setError(t('departmentArchived'));
        } else if (data === -1) {
            setError('');
        }
    }

    useEffect(() => {
        dataErrors(archiveData.code_error)
    }, [archiveData])

    useEffect(() => {
        getApiDepartments(userInfo.data.access_token);
    }, [state])

    if (isLoading) {
        return <Spinner visible={isLoading} />
    }

    const options = [
        { value: '0', label: 'Inactivos' },
        { value: '1', label: 'Activos' },
        { value: '2', label: 'Todos' }
    ]


    return (
        <View my={8}>
            <Modal isOpen={error !== '' || showModal} onClose={() => setShowModal(false)} _backdrop={{
                _dark: {
                    bg: "dc.700"
                },
                bg: "dc.700"
            }}>
                <Modal.Content maxWidth="350" maxH="212">
                    <Modal.CloseButton />
                    <Modal.Header>{t('archiveDepartment')}</Modal.Header>
                    <Modal.Body>
                        {
                            error === '' ?
                                `${t('wantToArchiveDepartment')}${nameDepartment} - Id: ${idDepartment}?` :
                                error
                        }
                    </Modal.Body>
                    <Modal.Footer>
                        {error === '' ? <Button.Group space={2}>
                            <Button variant="ghost" colorScheme="blueGray" onPress={() => {
                                setShowModal(false);
                            }}>
                                Cancel
                            </Button>
                            <Button bgColor='danger.400' onPress={() => {
                                archiveDepartment(idDepartment);
                            }}>
                                Archive
                            </Button>
                        </Button.Group> :
                            <Button.Group>
                                <Center>
                                    <Button bgColor='bg.400' onPress={() => {
                                        setShowModal(false);
                                        reset();
                                    }}>
                                        Close
                                    </Button>
                                </Center>
                            </Button.Group>
                        }
                    </Modal.Footer>
                </Modal.Content>
            </Modal>

            <Select
                borderRadius={50}
                borderColor='dc.400'
                color='lightText'
                selectionColor='dc.400'
                selectedValue={state}
                placeholder={t('filterOption')}
                onValueChange={
                    (itemValue) => {
                        setState(itemValue);
                        console.log("STATE: ", state);

                        console.log(itemValue);
                    }
                }
            >
                {
                    options.map((item, index) => {
                        return (<Select.Item
                            key={index}
                            label={item.label}
                            value={item.value} />)
                    })
                }
            </Select>

            <Flex direction={'row'} align='center' justify='space-between'>
                <Text w='50%' color='white' fontSize={14} fontWeight='700'>{t('name')}</Text>
                <Text color='white' fontSize={14} fontWeight='700'>{t('status')}</Text>
                <Text color='white' fontSize={14} fontWeight='700'>{t('edit')}</Text>
                <Text color='white' fontSize={14} fontWeight='700'>{t('archived')}</Text>
            </Flex>
            <TreeView
                data={treeData}
                childrenKey={'sons'}
                renderNode={({ node, level, isExpanded, hasChildrenNodes }) => {
                    return (
                        <View flex={1}>
                            <Flex w='100%' direction='row' align='center' justify='space-between'>
                                <Text py={3} w='50%' pl={node['name'] !== undefined ? 3 : 0} color='white'>
                                    {getIndicator(isExpanded, hasChildrenNodes, node['level'])}
                                    {node['level'] > 2 ? '>' : ''}
                                    {node['name'] === undefined ? node['father']['name'] : node['name']}
                                    {node['id'] === undefined ? node['father']['id'] : node['id']}
                                </Text>
                                <Icon
                                    as={Ionicons}
                                    name={node['state'] || node['father']['state'] ?
                                        'checkmark-circle-sharp' :
                                        'close-circle-sharp'}
                                    size="7"
                                    color={node['state'] || node['father']['state'] ? 'success.400' : 'danger.400'}
                                />
                                <Button style={{ borderRadius: 50 }} m={0} p={1} variant='solid' bgColor='dc.400'
                                    onPress={() => navigateToEdit(node['id'] === undefined ? node['father']['id'] : node['id'])}>
                                    <Icon
                                        as={Ionicons}
                                        name={Platform.OS === 'ios' ? 'ios-pencil' : 'md-pencil'}
                                        size="4"
                                        color={'white'}
                                    />
                                </Button>
                                <Button style={{ borderRadius: 50 }} m={0} p={1} variant='solid' bgColor='danger.400'
                                    onPress={() => {
                                        setShowModal(true);
                                        setIdDepartment(node['id'] === undefined ? node['father']['id'] : node['id']);
                                        setNameDepartment(node['name'] === undefined ? node['father']['name'] : node['name']);
                                    }}>
                                    <Icon
                                        as={Ionicons}
                                        name={Platform.OS === 'ios' ? 'ios-trash' : 'md-trash'}
                                        size="4"
                                        color={'white'}
                                    />
                                </Button>
                            </Flex>
                        </View>
                    )
                }
                }
            />
            <Text color='white' mt={5}>{t('status')}</Text>
            <Flex mt={3} w='100%' direction='row' align='center'>
                <Icon
                    as={Ionicons}
                    name={'checkmark-circle-sharp'}
                    size="5"
                    color={'success.400'}
                />
                <Text ml={3} color='white'>
                    {t('active')}
                </Text>
            </Flex>
            <Flex mt={5} w='100%' direction='row' align='center'>
                <Icon
                    as={Ionicons}
                    name={'close-circle-sharp'}
                    size="5"
                    color={'danger.400'}
                />
                <Text ml={3} color='white'>
                    {t('inactive')}
                </Text>
            </Flex>
        </View>
    )
}

export default TreeList;