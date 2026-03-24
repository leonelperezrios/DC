import React, {useContext} from "react";
import {createNativeStackNavigator} from "@react-navigation/native-stack";
import {Button, Icon, Flex} from "native-base"
import LoginScreen from '@screens/login/LoginScreen';
import HomeScreen from '@screens/home/HomeScreen';
import RecoveryPasswordScreen from '@screens/recoverPaswword/RecoveryPasswordScreen';
import VerificationCodeScreen from '@screens/recoverPaswword/VerificationCodeScreen';
import ManageScreen from "@screens/myServices/ManageScreen";
import "@utils/i18n";
import {useTranslation} from "react-i18next";
import ChangePasswordScreen from "@screens/recoverPaswword/ChangePasswordScreen";
import UserScreen from "@screens/user/UserScreen";
import UserUpdatePasswordScreen from "@screens/user/UserUpdatePasswordScreen";
import UserUpdateInfoScreen from "@screens/user/UserUpdateInfoScreen";
import {AuthContext} from "@context/AuthContext";
import {Ionicons} from "@expo/vector-icons";
import {Platform} from "react-native";
import DepartmentsScreen from "@screens/technicalArea/DepartmentsScreen";
import CreateDepartmentScreen from "@screens/technicalArea/CreateDepartmentScreen";
import EditDepartmentScreen from "@screens/technicalArea/EditDepartmentScreen";
import CustomFieldsScreen from "@screens/customFields/CustomFieldsScreen";
import EditCustomFieldScreen from "@screens/customFields/EditCustomFieldScreen";
import ClientsListScreen from "@screens/businessCustomer/ClientsListScreen";
import ListTicketsScreen from "@screens/services/ListTicketsScreen";
import CreateTicketScreen from "@screens/services/CreateTicketScreen";
import ViewTicketScreen from "@screens/services/ViewTicketScreen";
import EditTicketScreen from "@screens/services/EditTicketScreen";
import AddFilesTicketScreen from "@screens/services/AddFilesTicketScreen";
import AddCommentTicketScreen from "@screens/services/AddCommentTicketScreen";
import ViewFilesTicketScreen from "@screens/services/ViewFilesTicketScreen";
import ViewMeetsTicketScreen from "@screens/services/ViewMeetsTicketScreen";
import AddMeetTicketScreen from "@screens/services/AddMeetTicketScreen";
import JoinCallScreen from "@screens/videoCalls/JoinCallScreen";
import EditMeetTicketScreen from "@screens/services/EditMeetTicketScreen";
import CallHistoryScreen from "@screens/myCalls/CallHistoryScreen";
import MyServicesScreen from "@screens/services/myServices/MyServicesScreen";
import RegisterFirst from "@screens/register/RegisterFirst";
import RegisterClientFirst from "@screens/register/cliente/RegisterClientFirst";
import RegisterClientNext from "@screens/register/cliente/RegisterClientNext";
import RegisterTechnicalFirst from "@screens/register/technical/RegisterTechnicalFirst";
import RegisterTechnicalSecond from "@screens/register/technical/RegisterTechnicalSecond";
import RegisterTechnicalThird from "@screens/register/technical/RegisterTechnicalThird";
import RegisterTechnicalFourth from "@screens/register/technical/RegisterTechnicalFourth";
import OptionsTicketScreen from "@screens/services/OptionsTicketScreen";

const Stack = createNativeStackNavigator();

const MainStackNavigator = () => {

    return (<Stack.Navigator screenOptions={{
        cardStyle: {backgroundColor: '#08204e'}
    }}>
        <Stack.Screen
            name='Inicio'
            options={{
                headerShown: false,
            }}
            component={HomeScreen}
        />
    </Stack.Navigator>)
}

const MyServicesStackNavigator = () => {

    return (
        <Stack.Navigator screenOptions={{
        backgroundColor: '#08204e'
    }}>
        <Stack.Screen
            name="Gestión"
            options={{
                headerShown: false,
            }}
            component={MyServicesScreen}
        />
    </Stack.Navigator>)
}

const LoginStackNavigator = () => {
    const {removeDataRecover, removeDataRecoverPassword} = useContext(AuthContext);

    const {t} = useTranslation();

    return (
        <Stack.Navigator>
            <>
                <Stack.Screen
                    name='Login'
                    options={{
                        headerShown: false,
                    }}
                    component={LoginScreen}
                />
                <Stack.Screen
                    name='recoverPassword'
                    options={{
                        headerTitle: t('recoverPasswordLabel'),
                        headerTitleAlign: 'center',
                        headerShadowVisible: true,
                    }}
                    component={RecoveryPasswordScreen}
                />
                <Stack.Screen
                    name='RegisterFirst'
                    options={{
                        headerTitle: t('register'),
                        headerTitleAlign: 'center',
                        headerShown: false
                    }}
                    component={RegisterFirst}
                />
                 <Stack.Screen
                    name='RegisterClientFirst'
                    options={{
                        headerTitle: t('register'),
                        headerTitleAlign: 'center',
                        headerShown: false
                    }}
                    component={RegisterClientFirst}
                />
                <Stack.Screen
                    name='RegisterClientNext'
                    options={{
                        headerTitle: t('register'),
                        headerTitleAlign: 'center',
                        headerShown: false
                    }}
                    component={RegisterClientNext}
                />
                <Stack.Screen
                    name='RegisterTechnicalFirst'
                    options={{
                        headerTitle: t('register'),
                        headerTitleAlign: 'center',
                        headerShown: false
                    }}
                    component={RegisterTechnicalFirst}
                />
                <Stack.Screen
                    name='RegisterTechnicalSecond'
                    options={{
                        headerTitle: t('register'),
                        headerTitleAlign: 'center',
                        headerShown: false
                    }}
                    component={RegisterTechnicalSecond}
                />
                <Stack.Screen
                    name='RegisterTechnicalThird'
                    options={{
                        headerTitle: t('register'),
                        headerTitleAlign: 'center',
                        headerShown: false
                    }}
                    component={RegisterTechnicalThird}
                />
                <Stack.Screen
                    name='RegisterTechnicalFourth'
                    options={{
                        headerTitle: t('register'),
                        headerTitleAlign: 'center',
                        headerShown: false
                    }}
                    component={RegisterTechnicalFourth}
                />
                <Stack.Screen
                    name='VerifyCode'
                    options={({navigation}) => ({
                        headerTitle: t('verification'),
                        headerTitleAlign: 'center',
                        headerBackVisible: false,
                        gestureEnabled: false,
                        headerShadowVisible: true,
                        headerLeft: () => (<Button
                            bgColor='transparent'
                            onPress={() => {
                                removeDataRecover();
                                navigation.navigate('Login');
                            }}
                        >
                            <Icon
                                as={Ionicons}
                                name={Platform.OS === 'ios' ? 'ios-arrow-back' : 'md-arrow-back'}
                                size="7"
                                mr={4}
                            />
                        </Button>)
                    })}
                    component={VerificationCodeScreen}
                />
                <Stack.Screen
                    name='ChangePassword'
                    options={({navigation}) => ({
                        headerTitle: t('changePasswordTitle'),
                        headerTitleAlign: 'center',
                        headerBackVisible: false,
                        gestureEnabled: false,
                        headerShadowVisible: true,
                        headerLeft: () => (<Button
                            bgColor='transparent'
                            onPress={() => {
                                removeDataRecoverPassword();
                                navigation.navigate('recoverPassword');
                            }}
                        >
                            <Icon
                                as={Ionicons}
                                name={Platform.OS === 'ios' ? 'ios-arrow-back' : 'md-arrow-back'}
                                size="7"
                                mr={4}
                            />
                        </Button>)
                    })}
                    component={ChangePasswordScreen}
                />
            </>
        </Stack.Navigator>)
}

const UserStackNavigator = () => {

    const {t} = useTranslation();

    return (<Stack.Navigator screenOptions={{
        animation: 'none', cardStyle: {
            backgroundColor: '#08204e',
        },
    }}>
        <Stack.Screen
            name='UserView'
            options={{
                headerTitle: t('user'), headerShown: false,

            }}
            component={UserScreen}
        />
        <Stack.Screen
            name="UserUpdateInformation"
            options={{
                headerShown: false,

            }}
            component={UserUpdateInfoScreen}
        />
        <Stack.Screen
            name='UserUpdatePassword'
            options={{
                headerShown: false,
            }}
            component={UserUpdatePasswordScreen}
        />
    </Stack.Navigator>)
}

const DepartmentsStackNavigator = () => {
    const {t} = useTranslation();

    return (<Stack.Navigator screenOptions={{
        backgroundColor: '#08204e', animation: 'none',
    }}>
        <Stack.Screen
            name='Departments'
            options={{
                headerShown: false,
            }}
            component={DepartmentsScreen}
        />
        <Stack.Screen
            name='CreateDepartment'
            options={{
                headerShown: false,
            }}
            component={CreateDepartmentScreen}
        />
        <Stack.Screen
            name='EditDepartment'
            options={{
                headerShown: false,
            }}
            component={EditDepartmentScreen}
        />
    </Stack.Navigator>)
}

const DynamicFieldsStackNavigator = () => {
    const {t} = useTranslation();

    return (<Stack.Navigator screenOptions={{
        backgroundColor: '#08204e', animation: 'none',
    }}>
        <Stack.Screen
            name='DynamicFields'
            options={{
                headerShown: false,
            }}
            component={CustomFieldsScreen}
        />
        <Stack.Screen
            name='EditCustomField'
            options={{
                headerShown: false,
            }}
            component={EditCustomFieldScreen}
        />
    </Stack.Navigator>)
}

const TicketsClientStackNavigator = () => {

    const {userInfo} = useContext(AuthContext);
    const {t} = useTranslation();

	return (
		<Stack.Navigator
			screenOptions={{
				backgroundColor: '#08204e',
				animation: 'none',
			}}>
			{userInfo.data.typeU_id === 3 && (
				<Stack.Screen
					name='ClientsList'
					options={({ navigation }) => ({
						headerTitle: t('businessCustomer.title'),
						headerTitleAlign: 'center',
						headerLeft: () => (
							<Button bgColor='transparent' onPress={() => navigation.goBack()}>
								<Icon
									as={Ionicons}
									name={Platform.OS === 'ios' ? 'ios-chevron-back' : 'md-arrow-back'}
									size='7'
									color={'gray.700'}
								/>
							</Button>
						),
					})}
					component={ClientsListScreen}
				/>
			)}
			<Stack.Screen
				name='ListTickets'
				options={({ route, navigation }) => ({
					headerTitle: t('services.title'),
					headerRight: () => (
						<Flex direction='row' align='center'>
							<Button
								bgColor='transparent'
								p={1}
								onPress={() =>
									navigation.navigate('CreateTicket', { ticketId: route.params.ticketId })
								}>
								<Icon
									as={Ionicons}
									name={Platform.OS === 'ios' ? 'ios-add-circle' : 'md-add-circle'}
									size='7'
									color={'gray.700'}
								/>
							</Button>
						</Flex>
					),
				})}
				component={ListTicketsScreen}
			/>
			<Stack.Screen
				name='CreateTicket'
				options={{
					headerTitle: t('services.create'),
				}}
				component={CreateTicketScreen}
			/>
			<Stack.Screen
				name='AvailableTechnicians'
				options={{
					headerShown: false,
				}}
				component={AvailableTechniciansScreen}
			/>
			<Stack.Screen
				name='ViewTicket'
				options={({ route, navigation }) => ({
					headerTitle: `#${route.params.ticketId}`,
					headerRight: () => (
						<Flex direction='row' align='center'>
							<Button
								bgColor='transparent'
								p={1}
								onPress={() =>
									navigation.navigate('ViewMeetsTicket', { ticketId: route.params.ticketId })
								}>
								<Icon
									as={Ionicons}
									name={Platform.OS === 'ios' ? 'ios-headset' : 'md-headset'}
									size='7'
									color={'gray.700'}
								/>
							</Button>
							<Button
								bgColor='transparent'
								p={1}
								onPress={() =>
									navigation.navigate('AddCommentsTicket', { ticketId: route.params.ticketId })
								}>
								<Icon
									as={Ionicons}
									name={Platform.OS === 'ios' ? 'ios-chatbox' : 'md-chatbox'}
									size='7'
									color={'gray.700'}
								/>
							</Button>
							<Button
								bgColor='transparent'
								p={1}
								onPress={() =>
									navigation.navigate('ViewFilesTicket', { ticketId: route.params.ticketId })
								}>
								<Icon
									as={Ionicons}
									name={Platform.OS === 'ios' ? 'ios-attach' : 'md-attach'}
									size='7'
									color={'gray.700'}
								/>
							</Button>
							<Button
								bgColor='transparent'
								p={1}
								onPress={() =>
									navigation.navigate('OptionsTicket', { ticketId: route.params.ticketId })
								}>
								<Icon
									as={Ionicons}
									name={Platform.OS === 'ios' ? 'ios-options' : 'md-options'}
									size='7'
									color={'gray.700'}
								/>
							</Button>
						</Flex>
					),
				})}
				component={ViewTicketScreen}
			/>
			<Stack.Screen
				name='TicketChat'
				options={({ route, navigation }) => ({
					headerTitle: `Negociación Ticket #${route.params.ticketId}`,
					headerLeft: () => {
						<Flex>
							<Button>Back</Button>
						</Flex>;
					},
				})}
				component={ChatScreen}
			/>
			<Stack.Screen
				name='EditTicket'
				options={{
					headerShown: false,
				}}
				component={EditTicketScreen}
			/>
			<Stack.Screen
				name='AddFilesTicket'
				options={{
					headerTitle: t('services.addFiles'),
				}}
				component={AddFilesTicketScreen}
			/>
			<Stack.Screen
				name='AddCommentsTicket'
				options={{
					headerTitle: t('comments.add'),
				}}
				component={AddCommentTicketScreen}
			/>
			<Stack.Screen
				name='ViewFilesTicket'
				options={({ route, navigation }) => ({
					headerTitle: t('services.viewFiles'),
					headerRight: () => (
						<Flex direction='row' align='center'>
							<Button
								bgColor='transparent'
								p={1}
								onPress={() =>
									navigation.navigate('AddFilesTicket', { ticketId: route.params.ticketId })
								}>
								<Icon
									as={Ionicons}
									name={Platform.OS === 'ios' ? 'ios-document-attach' : 'md-document-attach'}
									size='7'
									color={'gray.700'}
								/>
							</Button>
						</Flex>
					),
				})}
				component={ViewFilesTicketScreen}
			/>
			<Stack.Screen
				name='ViewMeetsTicket'
				options={({ route, navigation }) => ({
					headerTitle: t('calls.title'),
					headerRight: () => (
						<Flex direction='row' align='center'>
							<Button
								bgColor='transparent'
								p={1}
								onPress={() =>
									navigation.navigate('AddMeetTicket', { ticketId: route.params.ticketId })
								}>
								<Icon as={MaterialIcons} name={'add-call'} size='7' color={'gray.700'} />
							</Button>
						</Flex>
					),
				})}
				component={ViewMeetsTicketScreen}
			/>
			<Stack.Screen
				name='AddMeetTicket'
				options={{
					headerTitle: t('calls.schedule'),
				}}
				component={AddMeetTicketScreen}
			/>
			<Stack.Screen
				name='EditMeetTicket'
				options={{
					headerShown: false,
				}}
				component={EditMeetTicketScreen}
			/>
			<Stack.Screen
				name='JoinCallTicket'
				options={{
					headerShown: false,
				}}
				component={JoinCallScreen}
			/>
			<Stack.Screen
				name='OptionsTicket'
				options={{
					headerTitle: t('services.options'),
				}}
				component={OptionsTicketScreen}
			/>
		</Stack.Navigator>
	);
};

const MyCallsStackNavigator = () => {
    return (
        <Stack.Navigator>
            <Stack.Screen
                name='MyCalls'
                options={{
                    headerShown: false,
                }}
                component={CallHistoryScreen}
            />
        </Stack.Navigator>
    )
}

export {
    MainStackNavigator,
    LoginStackNavigator,
    MyServicesStackNavigator,
    UserStackNavigator,
    DepartmentsStackNavigator,
    DynamicFieldsStackNavigator,
    TicketsClientStackNavigator,
    MyCallsStackNavigator
}