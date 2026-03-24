import React, { useState, useEffect, useContext, useRef, Component } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { View, Center, FormControl, Box, Text, Image, Input, ScrollView } from "native-base";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { BASE_URL, SUFFIX_USERS_URL } from "@utils/config";
import StackInputSelect from "@components/user/StackInputSelect";
import { AuthContext } from "@context/AuthContext";
import ButtonCustom from "@components/globals/ButtonCustom";
import { useFormik } from "formik";
import * as Yup from 'yup';
import "@utils/i18n";
import { useTranslation } from "react-i18next";
import COL from '@assets/icon/COL.png';
import USA from '@assets/icon/USA.png';


import CheckboxTree from 'react-native-checkbox-tree';
import { AntDesign } from '@expo/vector-icons';
import { Ionicons } from "@expo/vector-icons";


import MultiSelect from 'react-native-multiple-select';
import SectionedMultiSelect from 'react-native-sectioned-multi-select';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { AddOnResultContext } from 'twilio/lib/rest/api/v2010/account/recording/addOnResult';


const TechnicalFormThird = (props) => {

    const { navigation, typeU, data1, data2, handler } = props

    const [dataFields, setDataFields] = useState([]);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState();
    const { userInfo, createUser } = useContext(AuthContext);
    const [selectedItems, setSelectedItem] = useState([]);
    const [selectedObjectItemsCol, setSelectedObjectItemCol] = useState([])
    const [selectedObjectItemsUsa, setSelectedObjectItemUsa] = useState([])
    const [areaTechnical, setAreaTechinical] = useState([])
    const [areaTechnicalOrdenado, setAreaTechinicalOrdenado] = useState([]);
    const [areaTechnicalXCountries, setAreaTechnicalXCountries] = useState([]);

    const [filterText, setFilterText] = useState("");
    const [nodesFiltered, setNodesFiltered] = useState();

    const [checkedTree, setCheckedTree] = useState([]);
    const [expandedTree, setExpandedTree] = useState(["1"]);

    const { t } = useTranslation();

    const gotToRegisterTechnicalFourth = () => {
        navigation.navigate('RegisterTechnicalFourth', { areaTechnicalXCountries, selectedObjectItemsCol, selectedObjectItemsUsa, data1, data2 });
    }

    const onSelectedItemsChange = (selectedItems) => {
        setSelectedItem(selectedItems);
    };
    const onSelectedItemsChange2 = (selectedItems) => {
        setAreaTechnicalXCountries(selectedItems);
        console.log(selectedItems);
    };
    
    const errors = async (data) => {
        await data;
        if (data === 1) {
            setError('Error al enviar el formulario!');
        }
    }

    useEffect(() => {
        errors(userInfo.code_error);
        setError(userInfo);
    }, [userInfo])

    const requestFields = async () => {
        setIsLoading(true);
        await axios
            .get(`${BASE_URL}/${SUFFIX_USERS_URL}/fieldsRegisterTechnicals?language=es`)
            .then(response => {
                let field = response.data.data;
                setDataFields(field);

                AsyncStorage.setItem('field', JSON.stringify(field));
                setIsLoading(false);
            }).catch(error => {
                console.log(error);
                setIsLoading(false);
            });
    }

    const formik = useFormik({
        initialValues: {},
        validationSchema: Yup.object({}),
        enableReinitialize: true,
        validateOnChange: false,
        onSubmit: () => {
            createUser(data1.name, data1.surname, data1.user, data1.email, data1.country_id, data2.type_document, data2.number_doc, data2.phone, data2.password, data2.confirmPassword, typeU);
        }
    });

    //FILTRADO DE LLISTA TECNICA
    const onFilterChange = (e) => {
        if (e.nativeEvent.text.length >= 3) {
            setFilterText(e.nativeEvent.text);
            if (e.nativeEvent.text) {
                filterTree();
            }
        } else {
            setFilterText("");
        }
    };

    const filterTree = () => {
        // Reset nodes back to unfiltered state
        if (!filterText || filterText === "" || filterText.length === 0) {
            setNodesFiltered(areaTechnicalOrdenado);
            return;
        }

        const nodesFiltered = (nodes) => {
            return nodes.reduce(filterNodes, []);
        };

        setNodesFiltered(nodesFiltered);
    };

    const filterNodes = (filtered, node) => {
        const childs = (node.childs || []).reduce(filterNodes, []);
        if (
            // Node's label matches the search string
            node.name.toLocaleLowerCase().indexOf(filterText.toLocaleLowerCase()) >
            -1 ||
            // Or a children has a matching node
            childs.length
        ) {
            filtered.push({ ...node, ...(childs.length && { childs }) });
        }
        return filtered;
    };
    //FIN... FILTRADO LISTA TECNICA

    useEffect(() => {
        requestFields();
    }, []);

    useEffect(() => {
        onSelectedItemsChange([data1.country_id])
    }, [])

    return (
        <Center>
            <View w='100%'>
                <FormControl>
                    <Text pb={3} pt={3} fontWeight={'bold'}>{t('registerUsers.selectContries')}</Text>
                    <Box h={515}>
                    <View>
                        <SectionedMultiSelect
                            styles={{
                                selectToggle: {
                                    borderRadius: 30,
                                    height: 45,
                                    alignContent: 'center',
                                    borderColor: '#00b6c4',
                                    borderWidth: 1
                                },
                                selectToggleText: {
                                    padding: 10,
                                    maxWidth: 290,
                                    fontSize: 12,
                                    color: 'gray'
                                },
                                chipText: {
                                    fontSize: 10
                                },
                                chipContainer: {
                                    marginTop: 5
                                },
                                button: {
                                    backgroundColor: '#00b6c4',
                                    borderRadius: 15
                                },
                                confirmText: {
                                    fontSize: 16,
                                    color: 'black'
                                },
                                container: {
                                    padding: 20,
                                    borderRadius: 20
                                },
                                modalWrapper: {
                                    paddingVertical: 200
                                },
                                item: {
                                    margin: 8,
                                },
                                listContainer: {
                                    margin: 10,
                                    backgroundColor: 'red'
                                }
                            }}
                            items={dataFields['countries']}
                            IconRenderer={Ionicons}
                            hideSearch={true}
                            selectToggleIconComponent={<AntDesign name="down" />}
                            selectedIconComponent={<AntDesign name="check" color={'green'} size={20} />}
                            uniqueKey="id"
                            selectText={t('registerUsers.chooseCountry')}
                            showDropDowns={true}
                            readOnlyHeadings={false}
                            onSelectedItemsChange={onSelectedItemsChange}
                            selectedItems={selectedItems}
                            confirmText={t('registerUsers.confirm')}
                            searchPlaceholderText={t('registerUsers.search')}
                            modalWithSafeAreaView={true}
                        />
                    </View>
                    <ScrollView h={450} showsVerticalScrollIndicator={false}>
                        <Box >
                            {
                                selectedItems.map((item) => {
                                    return (
                                        dataFields['technical_areas'] !== undefined ?
                                            dataFields['technical_areas'].map((element, index) => {
                                                if (element.country.id === item) {
                                                    return (
                                                        <Box borderRadius={20} backgroundColor={'white'} marginVertical={5} pb={8}>
                                                            <Box flexDirection='row' alignContent='center' p={3} m={1} h={50}>
                                                                <Image mb='10' w='10' h='7' source={element.country.iso3 === 'COL' ? COL : USA} alt="DC Potential logo" />
                                                                <Text p={1} key={index}>{element.country.name}</Text>
                                                            </Box>
                                                            <SectionedMultiSelect
                                                                styles={{
                                                                    selectToggle: {
                                                                        borderRadius: 30,
                                                                        height: 45,
                                                                        alignContent: 'center',
                                                                        borderColor: '#00b6c4',
                                                                        borderWidth: 1
                                                                    },
                                                                    selectToggleText: {
                                                                        padding: 10,
                                                                        maxWidth: 290,
                                                                        fontSize: 12,
                                                                        color: 'gray'
                                                                    },
                                                                    chipText: {
                                                                        fontSize: 10
                                                                    },
                                                                    button: {
                                                                        backgroundColor: '#00b6c4',
                                                                        borderRadius: 15
                                                                    },
                                                                    confirmText: {
                                                                        fontSize: 16,
                                                                        color: 'black'
                                                                    },
                                                                    container: {
                                                                        padding: 20,
                                                                        borderRadius: 20
                                                                    },
                                                                    modalWrapper: {
                                                                        paddingVertical: 50,
                                                                        flex: 1
                                                                    },
                                                                    searchBar: {
                                                                        borderRadius: 20,
                                                                        borderWidth: 1,
                                                                        borderColor: '#00b6c4'

                                                                    }
                                                                }}
                                                                items={element.fathers}
                                                                IconRenderer={Ionicons}
                                                                selectToggleIconComponent={<AntDesign name="down" />}
                                                                selectedIconComponent={<AntDesign name="check" color={'green'} size={20} />}
                                                                uniqueKey="id"
                                                                subKey="sons"
                                                                selectText={t('registerUsers.chooseAreaTechnical')}
                                                                readOnlyHeadings={false}
                                                                selectChildren={true}
                                                                onSelectedItemsChange={onSelectedItemsChange2}
                                                                selectedItems={areaTechnicalXCountries}
                                                                confirmText={t('registerUsers.confirm')}
                                                                searchPlaceholderText={t('registerUsers.search')}
                                                                dropDownToggleIconUpComponent={<AntDesign name="up" />}
                                                                dropDownToggleIconDownComponent={<AntDesign name="down" />}
                                                                modalAnimationType={'slide'}
                                                                onSelectedItemObjectsChange={
                                                                    (selectedItems) => {
                                                                        console.log("Selecionado:: ", selectedItems[0].country_id)
                                                                        if (selectedItems[0].country_id === 47) {
                                                                            setSelectedObjectItemCol(selectedItems);
                                                                        }
                                                                        if (selectedItems[0].country_id === 66) {
                                                                            setSelectedObjectItemUsa(selectedItems);
                                                                        }
                                                                    }
                                                                }
                                                            />
                                                            {/* <Input
                                                        className="filter-text"
                                                        placeholder="Buscar..."
                                                        type="text"
                                                        onChange={onFilterChange}
                                                    />
                                                    <CheckboxTree
                                                        data={filterText.length !== 0 ? nodesFiltered : areaTechnicalOrdenado}
                                                        textField= "name"
                                                        childField="childs"
                                                        textStyle={{ color: 'black' }}
                                                        iconColor="black"
                                                        iconSize={26}
                                                        openIcon={<AntDesign name="arrowdown" size={26} />}
                                                        closeIcon={<AntDesign name="arrowright" size={26} />}
                                                        renderItem={({ item, isSelect, isOpen, onOpen, onClose, onSelect }) => (
                                                            <View style={styles.wrapItem}>
                                                                {item.childs.length !== 0 ?
                                                                    isOpen ? (
                                                                        <TouchableOpacity onPress={onClose} >
                                                                            <AntDesign size={18} name="close" />
                                                                        </TouchableOpacity>
                                                                    ) : (
                                                                        <TouchableOpacity onPress={onOpen}>
                                                                            <AntDesign size={18} name="plus" />
                                                                        </TouchableOpacity>
                                                                    ) : ""}
                                                                <TouchableOpacity onPress={onSelect}>
                                                                    <Ionicons
                                                                        size={24}
                                                                        name={isSelect ? 'checkbox-outline' : 'square-outline'}
                                                                    />
                                                                </TouchableOpacity>
                                                                <Text style={styles.name}>{item.name}</Text>
                                                            </View>
                                                        )}
                                                        onSelect={item => {
                                                            //setAreaTechnicalXCountries
                                                            console.log()
                                                            console.log("Ciudad:: ", element, `Selected ${item} item`);
                                                        }}
                                                    /> */}
                                                        </Box>
                                                    );
                                                }
                                            }) : null
                                    );
                                })
                            }
                        </Box>
                    </ScrollView>
                    </Box>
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
                                handler={gotToRegisterTechnicalFourth}
                                title={t('next')}
                                loading={isLoading}
                            />
                        </Box>
                    </Center>
                </FormControl>
            </View>
        </Center >
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'f5fcff'
    },
    multiSelectContainer: {
        height: 400,
        width: '90%'
    },
    // container: {
    //     flex: 1,
    //     padding: 10,
    // },
    wrapItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 1,
    },
    icon: {
        marginHorizontal: 8,
    },
    name: {
        fontSize: 15,
        marginLeft: 8,
    },
});

export default TechnicalFormThird;