import React, {useContext} from 'react';
import {Icon} from "native-base";
import {Ionicons, MaterialIcons} from '@expo/vector-icons';
import {Platform} from "react-native";
import {AuthContext} from "@context/AuthContext";
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import {useTranslation} from "react-i18next";
import "@utils/i18n";

import {
    MainStackNavigator,
    MyServicesStackNavigator,
    MyCallsStackNavigator
} from "@navigation/NavigationStack";

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {

    const {t} = useTranslation();
    const {userInfo} = useContext(AuthContext);

    return (
        <Tab.Navigator

            screenOptions={{
                tabBarStyle: {
                    paddingBottom: 15,
                    backgroundColor: '#00b6c4',
                    borderRadius: 50,
                    width: '70%',
                    height: 75,
                    alignSelf: 'center',
                    bottom: 10,
                },
                backgroundColor: '#08204e',
            }}>
            <Tab.Screen
                name="HomeTabNav"
                options={{
                    headerShown: false,
                    tabBarLabel: t('home'),
                    tabBarActiveTintColor: '#FFFFFF',
                    tabBarInactiveTintColor: '#d1d5db',
                    tabBarIcon: ({focused}) => (
                        <Icon
                            as={Ionicons}
                            name={Platform.OS === 'ios' ? 'ios-home' : 'md-home'}
                            size="7"
                            color={focused ? 'lightText' : 'coolGray.300'}
                            mt={5}
                        />
                    )
                }}
                component={MainStackNavigator}
            />

            {userInfo.data.typeU_id === 3 && <Tab.Screen
                name="ManageTabNav"
                options={{
                    headerShown: false,
                    tabBarLabel: t('services.mine'),
                    tabBarInactiveTintColor: '#d1d5db',
                    tabBarActiveTintColor: '#FFFFFF',
                    tabBarIcon: ({focused}) => (
                        <Icon
                            as={Ionicons}
                            name={Platform.OS === 'ios' ? 'ios-bookmarks' : 'md-bookmarks'}
                            size="7"
                            color={focused ? 'lightText' : 'coolGray.300'}
                            mt={5}
                        />
                    )
                }}
                component={MyServicesStackNavigator}
            />}

            <Tab.Screen
                name='CallsTabView'
                options={{
                    headerShown: false,
                    tabBarLabel: t('calls.mine'),
                    tabBarInactiveTintColor: '#d1d5db',
                    tabBarActiveTintColor: '#FFFFFF',
                    tabBarIcon: ({focused}) => (
                        <Icon
                            as={Ionicons}
                            name={Platform.OS === 'ios' ? 'ios-call' : 'md-call'}
                            size="7"
                            color={focused ? 'lightText' : 'coolGray.300'}
                            mt={5}
                        />
                    )
                }}
                component={MyCallsStackNavigator}
            />
        </Tab.Navigator>
    )
}

export default BottomTabNavigator;