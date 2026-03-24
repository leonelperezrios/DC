import React, {useEffect, useState, useContext} from 'react';
import {Box, Center, FormControl, useToast, Input, Link, Stack, Text} from "native-base";
import {useFormik} from "formik";
import axios from "axios";
import {
    BASE_URL,
    SUFFIX_SECTION_URL,
    SUFFIX_TICKETS_URL,
    SUFFIX_TICKETS_PRIORITIES_URL,
    SUFFIX_USERS_DESIGNATE,
    SUFFIX_CLIENTS_URL,
    SUFFIX_GET_USER_CLIENTS_URL, SUFFIX_FIELDS_URL
} from "@utils/config";
import * as Yup from 'yup';
import Spinner from "react-native-loading-spinner-overlay";
import ButtonCustom from "@components/globals/ButtonCustom";
import "@utils/i18n";
import {useTranslation} from "react-i18next";
import {AuthContext} from "@context/AuthContext";

const EditTicketForm = () => {
    return(
        <></>
    )
}

export default EditTicketForm;