import React, {useContext, useEffect, useState} from 'react';
import {createDrawerNavigator} from "@react-navigation/drawer";
import {Icon, Button, Flex} from "native-base";
import {Ionicons} from "@expo/vector-icons";
import {Platform} from "react-native";
import {AuthContext} from "@context/AuthContext";
import {
    UserStackNavigator,
    TestStackNavigator,
    DepartmentsStackNavigator,
    DynamicFieldsStackNavigator,
    TicketsClientStackNavigator
} from "@navigation/NavigationStack";
import MainStackNavigator from "@navigation/NavigationTab";
import {useTranslation} from "react-i18next";
import "@utils/i18n";
import CustomDrawer from "@components/navigation/CustomDrawer";

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {


    const {userInfo, logoutUser} = useContext(AuthContext);

    const [typeUserId, setTypeUserId] = useState(null);

    const {t} = useTranslation();

    const userId = () => {
        try {
            setTypeUserId(userInfo.data.typeU_id);
        } catch (e) {
            console.log(e);
            logoutUser();
        }
    }

    useEffect(() => {
        userId();
    }, [userInfo]);

    return (
        <Drawer.Navigator
            screenOptions={({navigation}) => ({
                headerShadowVisible: true,
                drawerStyle: {
                    backgroundColor: '#00b6c4',
                    borderTopRightRadius: 45,
                },
                drawerActiveBackgroundColor: 'rgba(5, 65, 102, 0.3)',
                drawerActiveTintColor: '#fff',
                drawerInactiveTintColor: '#f0f0f0',
                headerRight: () => (
                    <Button bgColor='transparent' onPress={() => navigation.navigate('UserDrawer')}>
                        <Icon
                            as={Ionicons}
                            name={Platform.OS === 'ios' ? 'ios-person-circle' : 'md-person-circle'}
                            size="7"
                            color={'gray.700'}
                            mr={4}
                        />
                    </Button>

                )
            })}
            drawerContent={props => <CustomDrawer {...props}/>}
        >
            <Drawer.Screen
                name={'HomeDrawer'}
                component={MainStackNavigator}
                options={() => ({
                    title: t('home'),
                    headerTitle: '',
                    drawerIcon: ({color, size}) => (
                        <Ionicons name={Platform.OS === 'ios' ? 'ios-home' : 'md-home'} size={size}
                                  color={color}/>
                    ),
                })}
            />
            <Drawer.Screen
                name={'UserDrawer'}
                component={UserStackNavigator}
                options={({navigation}) => ({
                    title: `${t('user')}`,
                    headerTitle: t('user'),
                    headerTitleAlign: 'center',
                    drawerIcon: ({color, size}) => (
                        <Ionicons name={Platform.OS === 'ios' ? 'ios-person' : 'md-person'} size={size} color={color}/>
                    ),
                    headerRight: () => (
                        <Button bgColor='transparent' onPress={() => navigation.navigate('UserView')}>
                            <Icon
                                as={Ionicons}
                                name={Platform.OS === 'ios' ? 'ios-person-circle' : 'md-person-circle'}
                                size="7"
                                color={'gray.700'}
                                mr={4}
                            />
                        </Button>
                    )
                })}
            />

            {/*{*/}
            {/*    typeUserId === 1 && (*/}
            {/*        <Drawer.Screen*/}
            {/*            name={'TicketsDrawer'}*/}
            {/*            component={DepartmentsStackNavigator}*/}
            {/*            options={() => ({*/}
            {/*                title: `${t('technicalArea.title')}`,*/}
            {/*                headerTitle: t('technicalArea.title'),*/}
            {/*                headerTitleAlign: 'center',*/}
            {/*                drawerIcon: ({color, size}) => (*/}
            {/*                    <Ionicons name={Platform.OS === 'ios' ? 'ios-layers' : 'md-layers'} size={size}*/}
            {/*                              color={color}/>*/}
            {/*                ),*/}
            {/*            })}*/}
            {/*        />*/}
            {/*    )*/}
            {/*}*/}
            {/*{*/}
            {/*    typeUserId === 1 && <Drawer.Screen*/}
            {/*        name={'DynamicFieldDrawer'}*/}
            {/*        component={DynamicFieldsStackNavigator}*/}
            {/*        options={() => ({*/}
            {/*            title: `${t('dynamicForm')}`,*/}
            {/*            headerTitle: t('dynamicForm'),*/}
            {/*            headerTitleAlign: 'center',*/}
            {/*            drawerIcon: ({color, size}) => (*/}
            {/*                <Ionicons name={Platform.OS === 'ios' ? 'ios-documents' : 'md-documents'} size={size}*/}
            {/*                          color={color}/>*/}
            {/*            ),*/}
            {/*        })}*/}
            {/*    />*/}
            {/*}*/}
            <Drawer.Screen
                name={'ClientListDrawer'}
                component={TicketsClientStackNavigator}
                options={() => ({
                    title: `${t('services.title')}`,
                    headerTitle: t('services.title'),
                    headerShown: false,
                    headerTitleAlign: 'center',
                    drawerIcon: ({color, size}) => (
                        <Ionicons name={Platform.OS === 'ios' ? 'ios-business' : 'md-business'} size={size}
                                  color={color}/>
                    ),
                })}
            />
        </Drawer.Navigator>
    )
}

export default DrawerNavigator;