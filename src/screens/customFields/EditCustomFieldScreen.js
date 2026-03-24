import React, {useState, useContext, useEffect} from 'react';
import {Center, ScrollView, FormControl, Input, Stack, Heading, Select} from 'native-base';
import "@utils/i18n";
import {useTranslation} from "react-i18next";
import {ImageBackground} from "react-native";
import { useRoute } from '@react-navigation/native';
import {useFormik} from "formik";
import * as Yup from 'yup';
import Spinner from "react-native-loading-spinner-overlay";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {AuthContext} from "@context/AuthContext";
import axios from "axios";
import {BASE_URL, SUFFIX_FIELDS_URL} from "@utils/config";
import CustomFieldName from "@components/customInputs/CustomFieldName";
import EditCustomFieldForm from "@components/customFields/EditCustomFieldForm";

const EditCustomFieldScreen = (props) => {

    const [isLoading, setIsLoading] = useState(false);

    const {field} = useContext(AuthContext);

    const {navigation} = props;

    const resetScreen = () => {
        navigation.reset({
            index: 0,
            routes: [{name: 'DynamicFields'}],
        });
    }

    return(
        <Center bg='bg.400' w='100%' safeArea>
            <ImageBackground source={require('@assets/dc-bg.png')} style={{width: '100%', height: '100%'}}>
                <Center mt={8} mb={5}>
                    <ScrollView w='100%' maxW='320'>
                        <Heading color='lightText'>Edit Custom Field</Heading>
                        <EditCustomFieldForm data={field.data} loading={isLoading} reset={resetScreen}/>
                    </ScrollView>
                </Center>
            </ImageBackground>
        </Center>
    )
}

export default EditCustomFieldScreen;