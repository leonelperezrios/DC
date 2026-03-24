import React, { createContext, useState, useEffect } from "react";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { timeSession } from "@utils/timeSession";
import { BASE_URL, TIME_REFRESH_TOKEN, SUFFIX_USERS_URL, SUFFIX_FIELDS_URL } from "@utils/config";

export default function AuthProvider({ children }) {

    /**
     * Global state for application
     */

    const [userInfo, setUserInfo] = useState({});
    const [permissions, setPermissions] = useState([]);
    const [validToken, setValidToken] = useState({});
    const [token, setToken] = useState(null);
    const [typeUserId, setTypeUserId] = useState(null);
    const [infoData, setInfoData] = useState({});
    const [updateUserInfo, setUpdateUserInfo] = useState({});
    const [createUserInfo, setCreateUserInfo] = useState({});
    const [createUserTechnicalInfo, setCreateUserTechnicalInfo] = useState({});
    const [dataExpiration, setDataExpiration] = useState({});
    const [dataVerification, setDataVerification] = useState({});
    const [dataRecover, setDataRecover] = useState({});
    const [dataConfirmation, setDataConfirmation] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [field, setField] = useState({});
    const [timeSessionData, setTimeSessionData] = useState();


    /**
     * Login and logout methods
     * @param username,
     * @param password
     */

    const login = async (username, password) => {
        setIsLoading(true);
        await axios
            .post(`${BASE_URL}/${SUFFIX_USERS_URL}/login`, {
                email: username,
                password: password
            })
            .then(res => {
                let userInfo = res.data;
                let permissions = res.data.data.permissions;
                let typeUserId = res.data.data.typeU_id;
                setUserInfo(userInfo);
                setToken(token);
                setPermissions(permissions);
                setTypeUserId(typeUserId);
                console.log(permissions);
                console.log(userInfo);
                console.log(typeUserId)
                AsyncStorage.setItem('userInfo', JSON.stringify(userInfo));
                setIsLoading(false);
            })
            .catch(e => {
                console.log(`Error al iniciar sesión ${e}`);
                setIsLoading(false);
            })
    }

    const validateToken = async () => {
        setIsLoading(true);
        await axios
            .post(`${BASE_URL}/validateToken`,
                {},
                { headers: { Authorization: `Bearer ${userInfo.data.access_token}` } })
            .then(res => {
                let validToken = res.data;
                setIsLoading(false);
                setValidToken(validToken);
            }).catch(e => {
                console.log(`Error al validar el token ${e}`);
                setIsLoading(false);
            })
    }

    const getCustomFieldEdit = async (id) => {
        setIsLoading(true);
        await axios.get(`${BASE_URL}/${SUFFIX_FIELDS_URL}/show/${id}`,
            { headers: { 'Authorization': `Bearer ${userInfo.data.access_token}` } })
            .then(response => {
                setIsLoading(false);
                let data = response.data;
                setField(data);
                AsyncStorage.setItem('field', JSON.stringify(data));
            }).catch(error => {
                setIsLoading(false);
                console.log(error);
            })
    }

    const requestCodeRecover = async (email) => {
        setIsLoading(true);
        await axios
            .post(`${BASE_URL}/${SUFFIX_USERS_URL}/requestToken`, {
                email: email,
            })
            .then(res => {
                let dataExpiration = res.data;
                setDataExpiration(dataExpiration);
                setDataRecover(email)
                AsyncStorage.setItem('dataExpiration', JSON.stringify(dataExpiration));
                console.log(dataExpiration);
                setIsLoading(false);
            })
            .catch(e => {
                console.log(e);
                setIsLoading(false);
            })
    }

    const removeDataRecover = async () => {
        try {
            await AsyncStorage.removeItem('dataExpiration');
            setDataExpiration({});
        } catch (e) {
            console.log(e);
        }
    }

    const updatePassword = async (email, password, currentPassword, confirmPassword, data) => {
        setIsLoading(true);
        await axios
            .post(`${BASE_URL}/${SUFFIX_USERS_URL}/updateUserPassword`, {
                email: email,
                password: password,
                current_password: currentPassword,
                passwordC: confirmPassword
            },
                {
                    headers: { Authorization: `Bearer ${data}` }
                })
            .then(res => {
                let infoData = res.data;
                setInfoData(infoData);
                AsyncStorage.setItem('infoData', JSON.stringify(infoData));
                setIsLoading(false);
            })
            .catch(e => {
                console.log(e);
                setIsLoading(false);
            })
    }

    const removeInfoData = () => {
        try {
            AsyncStorage.removeItem('infoData');
            setInfoData({});
        } catch (e) {
            console.log(e);
        }
    }

    const updateUserInformation = async (data, name, surname, user, email, countryId, typeDocument, numberDoc, phone, campo1 = undefined, campo2 = undefined, campo3 = undefined, campo4 = undefined, campo5 = undefined, campo6, campo7 = undefined) => {
        setIsLoading(true);
        await axios
            .post(`${BASE_URL}/${SUFFIX_USERS_URL}/updateUserProfileInformation`, {
                name: name,
                surname: surname,
                user: user,
                email: email,
                country_id: countryId,
                type_document: typeDocument,
                number_doc: numberDoc,
                phone: phone,
                campo_1: campo1,
                campo_2: campo2,
                campo_3: campo3,
                campo_4: campo4,
                campo_5: campo5,
                campo_6: campo6,
                campo_7: campo7
            }, {
                headers: { Authorization: `Bearer ${data}` }
            })
            .then(res => {
                let updateUserInfo = res.data;
                setUpdateUserInfo(updateUserInfo);
                AsyncStorage.setItem('updateUserInfo', JSON.stringify(updateUserInfo));
                setIsLoading(false);
            })
            .catch(e => {
                console.log(e);
                setIsLoading(false);
            })
    }

    const removeUpdateUserInfo = () => {
        try {
            AsyncStorage.removeItem('updateUserInfo');
            setUpdateUserInfo({});
        } catch (e) {
            console.log(e);
        }
    }


    const requestPassword = async (email, code) => {
        setIsLoading(true);
        await axios
            .post(`${BASE_URL}/${SUFFIX_USERS_URL}/requestPassword`, {
                email: email,
                code: code
            })
            .then(res => {
                let dataVerification = res.data;
                setDataVerification(dataVerification);
                setDataConfirmation({ email, code });
                AsyncStorage.setItem('dataVerification', JSON.stringify(dataVerification));
                setIsLoading(false);
            })
            .catch(e => {
                console.log(e);
                setIsLoading(false);
            })
    }

    const removeDataVerification = async () => {
        try {
            await AsyncStorage.removeItem('dataVerification');
            setDataVerification({});
            setDataConfirmation({});
        } catch (e) {
            console.log(e);
        }
    }

    const restorePassword = async (email, code, password, passwordC) => {
        await axios
            .post(`${BASE_URL}/${SUFFIX_USERS_URL}/restorePassword`, {
                email: email,
                code: code,
                password: password,
                passwordC: passwordC
            })
            .then(res => {
                let userInfo = res.data;
                setUserInfo(userInfo);
                AsyncStorage.setItem('userInfo', JSON.stringify(userInfo));
                setToken(userInfo.data.access_token);
                AsyncStorage.removeItem('dataExpiration');
                AsyncStorage.removeItem('dataVerification');
                setDataConfirmation({});
            })
            .catch(e => {
                console.log(e);
            })
    }

    const dataReload = async () => {
        await AsyncStorage.removeItem('dataVerification');
        setDataConfirmation({});
    }

    const removeDataRecoverPassword = async () => {
        try {
            await AsyncStorage.removeItem('dataVerification');
            await AsyncStorage.removeItem('dataExpiration');
            setDataExpiration({});
            setDataConfirmation({});
            setDataVerification({});
            setDataRecover({});
        } catch (e) {
            console.log(e);
        }
    }

    const logout = async () => {
        setIsLoading(true);
        await axios
            .post(
                `${BASE_URL}/${SUFFIX_USERS_URL}/logout`,
                {},
                {
                    headers: { Authorization: `Bearer ${userInfo.data.access_token}` },
                },
            )
            .then(res => {
                console.log(res.data);
                AsyncStorage.removeItem('userInfo');
                AsyncStorage.removeItem('dataExpiration');
                AsyncStorage.removeItem('dataVerification');
                setUserInfo({});
                setDataRecover({});
                setDataConfirmation({});
                setIsLoading(false);
                removeDataRecoverPassword();
            }).catch(e => {
                console.log(`logout error ${e}`);
                setIsLoading(false);
            });
    }

    const refreshToken = async () => {
        setIsLoading(true);
        await axios
            .get(`${BASE_URL}/${SUFFIX_USERS_URL}/refreshSession`,
                { headers: { Authorization: `Bearer ${userInfo.data.access_token}` } })
            .then(res => {
                setIsLoading(false);
                let userInfo = res.data;
                let token = res.data.data.access_token;
                setUserInfo(userInfo);
                setToken(token);
                AsyncStorage.setItem('userInfo', JSON.stringify(userInfo));
            })
            .catch(e => {
                setIsLoading(false);
                console.log(`Refresh token error ${e}`);
            });
    }

    const logoutUser = async () => {
        try {
            let userInfo = await AsyncStorage.getItem('userInfo');
            userInfo = JSON.parse(userInfo);

            await removeDataRecoverPassword();

            setToken(userInfo.data.access_token);

            await AsyncStorage.removeItem('userInfo');
            await AsyncStorage.removeItem('dataExpiration');
            await AsyncStorage.removeItem('dataVerification');
            setUserInfo({});
        } catch (e) {
            console.log(`logout error ${e}`);
        }
    }

    const isValidToken = async (validToken, time) => {
        try {
            await validToken;
            if (validToken === 5 || time < 0) {
                await logoutUser();
            }
        } catch (e) {
            console.log(e)
        }
    }

    const refreshSession = async (time) => {
        try {
            if (time <= TIME_REFRESH_TOKEN) {
                await refreshToken();
            }
        } catch (e) {
            console.log('Refresh', e)
        }
    }

    const isLoggedIn = async () => {
        try {
            let userInfo = await AsyncStorage.getItem('userInfo');
            userInfo = JSON.parse(userInfo);

            if (userInfo) {
                setUserInfo(userInfo);
                const EXPIRATION_DATE = userInfo.data.expiration_date;
                let date = EXPIRATION_DATE.replace(' ', 'T');

                let finalDate = new Date(date);
                let time = timeSession(finalDate);
                setTimeSessionData(time);

            }

        } catch (e) {
            console.log(`No se ha iniciado sesión ${e}`);
        }
    }

    const createUser = async (name, surname, user, email, countryId, typeDocument, numberDoc, phone, password, passwordC, campo_1, campo_2, campo_3, campo_4, campo_5, campo_6, campo_7, campo_8) => {
        console.log("DATA a API: ", name, surname, user, email, countryId, typeDocument, numberDoc, phone, password, passwordC, campo_1, campo_2, campo_3, campo_4, campo_5, campo_6, campo_7, campo_8);
        setIsLoading(true);
        await axios
            .post(`${BASE_URL}/${SUFFIX_USERS_URL}/store`, {
                name: name,
                surname: surname,
                user: user,
                type_document: typeDocument,
                email: email,
                country_id: countryId,
                number_doc: numberDoc,
                phone: phone,
                password: password,
                passwordC: passwordC,
                campo_1: campo_1,
                campo_2: campo_2,
                campo_3: campo_3,
                campo_4: campo_4,
                campo_5: campo_5,
                campo_6: campo_6,
                campo_7: campo_7,
                campo_8: campo_8
            })
            .then(res => {
                let createUserInfo = res.data;
                setCreateUserInfo(createUserInfo);
                AsyncStorage.setItem('createUserInfo', JSON.stringify(createUserInfo));
                console.log(createUserInfo.code_error);
                if (createUserInfo.code_error === 0) {
                    setUserInfo(createUserInfo);
                    setToken(token);
                    setPermissions(createUserInfo.data.permissions);
                    setTypeUserId(createUserInfo.data.typeU_id);
                }
                setIsLoading(false);
            })
            .catch(e => {
                console.log("Registrar Usuario: ", e);
                setIsLoading(false);
            })
    }

    const createUserTecnical = async (name, surname, user, email, countryId, typeDocument, numberDoc, phone, password, passwordC, campo_1, campo_2, campo_3, campo_4, campo_5, campo_6, campo_7, campo_8, areaTechnicalXCountries, areaDocuments) => {
        console.log("TECHNICAL DATA:: ", areaDocuments, name, surname, user, email, countryId, typeDocument, numberDoc, phone, password, passwordC, campo_1, campo_2, campo_3, campo_4, campo_5, campo_6, campo_7, campo_8, areaTechnicalXCountries);
        setIsLoading(true);
        await axios
            .post(`${BASE_URL}/${SUFFIX_USERS_URL}/registerTechnical`, {
                name: name,
                surname: surname,
                user: user,
                typeD_id: typeDocument,
                email: email,
                country_id: countryId,
                number_doc: numberDoc,
                phone: phone,
                password: password,
                passwordC: passwordC,
                campo_1: campo_1,
                campo_2: campo_2,
                campo_3: campo_3,
                campo_4: campo_4,
                campo_5: campo_5,
                campo_6: campo_6,
                campo_7: campo_7,
                campo_8: campo_8,
                areaTechnical: areaTechnicalXCountries,
                technical_certifications: areaDocuments
            })
            .then(res => {
                let createUserInfo = res.data;
                setCreateUserTechnicalInfo(createUserInfo);
                AsyncStorage.setItem('createUserInfo', JSON.stringify(createUserInfo));
                console.log("TECNICO:: ", createUserInfo);
                if (createUserInfo.code_error === 0) {
                    setUserInfo(createUserInfo);
                    setToken(token);
                    setPermissions(createUserInfo.data.permissions);
                    setTypeUserId(createUserInfo.data.typeU_id);
                }
                setIsLoading(false);
            })
            .catch(e => {
                console.log("Registrar Usuario: ", e);
                setIsLoading(false);
            })
    }

    const removeCreateUserInfo = async () => {
        try {
            await AsyncStorage.removeItem('createUserInfo');
            setCreateUserInfo({});
        } catch (e) {
            console.log(e);
        }
    }

    useEffect(() => {
        isLoggedIn();
    }, []);

    useEffect(() => {
        if (timeSessionData !== undefined) {
            isValidToken(validToken.code_error, timeSessionData);
            refreshSession(timeSessionData);
        }
    }, [timeSessionData, validToken]);

    return (
        <AuthContext.Provider value={{
            isLoading,
            userInfo,
            permissions,
            dataExpiration,
            dataVerification,
            dataRecover,
            dataConfirmation,
            token,
            infoData,
            updateUserInfo,
            createUserInfo,
            createUserTechnicalInfo,
            field,
            typeUserId,
            getCustomFieldEdit,
            removeDataRecoverPassword,
            removeDataRecover,
            removeDataVerification,
            removeInfoData,
            removeUpdateUserInfo,
            removeCreateUserInfo,
            updateUserInformation,
            updatePassword,
            dataReload,
            login,
            logoutUser,
            requestCodeRecover,
            requestPassword,
            restorePassword,
            logout,
            validateToken,
            createUser,
            createUserTecnical
        }}>
            {children}
        </AuthContext.Provider>
    )
}

export const AuthContext = createContext();
