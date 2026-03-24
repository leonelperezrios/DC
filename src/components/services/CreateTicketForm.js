import React, { useEffect, useState, useContext } from 'react';
import { Box, Center, FormControl, useToast, Text, Container } from 'native-base';
import { useFormik } from 'formik';
import axios from 'axios';
import {
	BASE_URL,
	SUFFIX_SECTION_URL,
	SUFFIX_TICKETS_URL,
	SUFFIX_TICKETS_PRIORITIES_URL,
	SUFFIX_USERS_DESIGNATE,
	SUFFIX_CLIENTS_URL,
	SUFFIX_GET_USER_CLIENTS_URL,
	SUFFIX_FIELDS_URL,
	SUFFIX_USER_CLIENT_URL,
} from '@utils/config';
import Spinner from 'react-native-loading-spinner-overlay';
import ButtonCustom from '@components/globals/ButtonCustom';
import '@utils/i18n';
import { useTranslation } from 'react-i18next';
import { AuthContext } from '@context/AuthContext';
import CustomFieldName from '@components/customInputs/CustomFieldName';
import CustomFieldSelect from '@components/customInputs/CustomFieldSelect';
import CustomFieldTextArea from '@components/customInputs/CustomFieldTextArea';
import stateTicketList from '@utils/stateTicketList';
import stateTicketListEn from '@utils/stateTicketListEn';
import defaultLang from '@utils/defaultLang';

const CreateTicketForm = ({ clientId, clientUserName, reset, clientIdAttendant }) => {
	const [isLoading, setIsLoading] = useState(false);
	const [prioritiesList, setPrioritiesList] = useState([]);
	const [userDesignated, setUserDesignated] = useState([]);
	const [userClients, setUserClients] = useState([]);
	const [fatherClient, setFatherClient] = useState([]);
	const [idFatherClient, setIdFatherClient] = useState(null);
	const [sonsClient, setSonsClient] = useState([]);
	const [lastSonClient, setLastSonClient] = useState(false);
	const [selectedValues, setSelectedValues] = useState([]);
	const [levelDepartment, setLevelDepartment] = useState(1);
	const [sonsClientList, setSonsClientList] = useState([]);
	const [userName, setUserName] = useState('');
	const [customFields, setCustomFields] = useState([]);

	const [newArray, setNewArray] = useState([]);
	const [inputValues, setInputValues] = useState({});
	const [visibilities, setVisibilities] = useState([]);

	const { userInfo } = useContext(AuthContext);

	const { t } = useTranslation();

	const toast = useToast();

	const handleChange = (id, levelDepartment) => {
		if (newArray && newArray[levelDepartment - 1] && id) {
			console.log('entro');
			let tempVar = newArray[levelDepartment - 1][1].find((element) => element.father === id);
			if (tempVar) {
				handleClick(levelDepartment + 1, true);
			} else {
				handleClick(levelDepartment + 1, false);
			}
		} else if (levelDepartment === 1) {
			let tempVar = sonsClientList[0].find(
				(element) => element.father === id && element.level === levelDepartment + 1
			);
			if (tempVar) {
				handleClick(levelDepartment + 1, true);
			} else {
				handleClick(levelDepartment + 1, false);
			}
		}
		setInputValues({
			...inputValues,
			[levelDepartment]: id,
		});
	};

	const getPriorities = async () => {
		setIsLoading(true);
		await axios
			.get(`${BASE_URL}/${SUFFIX_TICKETS_URL}/${SUFFIX_TICKETS_PRIORITIES_URL}/list`, {
				headers: { Authorization: `Bearer ${userInfo.data.access_token}` },
			})
			.then((response) => {
				setIsLoading(false);
				setPrioritiesList(response.data.data);
			})
			.catch((error) => {
				setIsLoading(false);
				console.log(error);
			});
	};

	const getUserDesignate = async (id) => {
		setIsLoading(true);
		await axios
			.get(`${BASE_URL}/${SUFFIX_TICKETS_URL}/${SUFFIX_USERS_DESIGNATE}?section_id=${id}`, {
				headers: { Authorization: `Bearer ${userInfo.data.access_token}` },
			})
			.then((response) => {
				setUserDesignated(response.data.data);
				console.log('userDesignate', response.data.data);
				setIsLoading(false);
			})
			.catch((error) => {
				setIsLoading(false);
				console.log(' :( sad', error);
			});
	};

	const getUserTicket = async () => {
		setIsLoading(true);
		await axios
			.get(
				`${BASE_URL}/${SUFFIX_CLIENTS_URL}/${SUFFIX_TICKETS_URL}/getUserClientC?user_id=${clientIdAttendant}`,
				{ headers: { Authorization: `Bearer ${userInfo.data.access_token}` } }
			)
			.then((response) => {
				setUserClients([response.data.data]);
				console.log('userClients', response.data.data);
				setIsLoading(false);
			})
			.catch((error) => {
				setIsLoading(false);
				console.log('User error', error);
			});
	};

	const getFatherSection = async () => {
		setIsLoading(true);
		await axios
			.get(`${BASE_URL}/${SUFFIX_SECTION_URL}/1`, {
				headers: { Authorization: `Bearer ${userInfo.data.access_token}` },
			})
			.then((response) => {
				let fathers = [];
				let sons = [];
				for (let i = 0; i < response.data.data.length; i++) {
					fathers.push(response.data.data[i]['father']);
					sons.push(response.data.data[i]['sons']);
				}
				setFatherClient(fathers);
				setSonsClientList(sons);
				setIsLoading(false);
			})
			.catch((error) => {
				setIsLoading(false);
				console.log(error);
			});
	};

	const getSonsSection = async (id) => {
		setIsLoading(true);
		await axios
			.get(`${BASE_URL}/${SUFFIX_TICKETS_URL}/getSons/${id}`, {
				headers: { Authorization: `Bearer ${userInfo.data.access_token}` },
			})
			.then((response) => {
				if (response.data.data.length > 0) {
					setSonsClient(response.data.data);
					setLastSonClient(false);
				} else {
					setSelectedValues(response.data.data);
					setLastSonClient(true);
				}
				setIsLoading(false);
			})
			.catch((error) => {
				setIsLoading(false);
				console.log(error);
			});
	};

	const getCustomFields = async (url) => {
		setIsLoading(true);
		await axios
			.get(url, { headers: { Authorization: `Bearer ${userInfo.data.access_token}` } })
			.then((res) => {
				let dataTickets = res.data;
				setCustomFields(dataTickets.data.customFields);
				// console.log('Data tickets',dataTickets.data.customFields)
				if (userInfo.data.typeU_id === 2) {
					setFatherClient(dataTickets.data.sections);
				}
				setIsLoading(false);
			})
			.catch((err) => {
				console.log(err);
				setIsLoading(false);
			});
	};

	const saveTicket = async (data, url) => {
		setIsLoading(true);
		await axios
			.post(url, data, { headers: { Authorization: `Bearer ${userInfo.data.access_token}` } })
			.then((response) => {
				setIsLoading(false);
				console.log(response.data);
				if (response.data.status) {
					toast.show({
						render: () => {
							return (
								<Box px='2' py='1' rounded='sm' bg='success.400' mb={2}>
									<Text fontSize='md' color='white'>
										{t('services.success')}
									</Text>
								</Box>
							);
						},
					});
					reset();
				} else {
					toast.show({
						render: () => {
							return (
								<Box px='2' py='1' rounded='sm' bg='danger.400' mb={2}>
									<Text fontSize='md' color='white'>
										{t('services.error')}
									</Text>
								</Box>
							);
						},
					});
				}
			})
			.catch((error) => {
				setIsLoading(false);
				console.log(error);
			});
	};

	const dataForm = () => {
		let data;

		if (userInfo.data.typeU_id === 1) {
			data = {
				priority_id: formik.values.priorityID,
				name_user: userName,
				phone_user: formik.values.phone,
				email_user: formik.values.email,
				user_id: userClients[0].id,
				client_id: clientId,
				state: formik.values.status,
				subject: formik.values.subject,
				designate_id: formik.values.userDesignate,
				level_section: levelDepartment,
				description: formik.values.description,
			};
			data[`section_id_${levelDepartment}`] = idFatherClient;

			if (customFields !== undefined) {
				for (let i = 0; i < customFields.length; i++) {
					data[`campo_${customFields[i]['field']['id']}`] =
						formik.values[`campo_${customFields[i]['field']['id']}`];
				}
			}

			return data;
		} else {
			data = {
				email_user: formik.values.email,
				level_section: levelDepartment,
				phone_user: formik.values.phone,
				subject: formik.values.subject,
				description: formik.values.description,
			};

			data[`section_id_${levelDepartment}`] = idFatherClient;

			if (customFields !== undefined) {
				for (let i = 0; i < customFields.length; i++) {
					data[customFields[i]['name']] = formik.values[customFields[i]['name']];
				}
			}

			return data;
		}
	};

	const formik = useFormik({
		initialValues: {},
		validateOnChange: false,
		onSubmit: () => {
			if (userInfo.data.typeU_id === 1) {
				saveTicket(dataForm(), `${BASE_URL}/${SUFFIX_CLIENTS_URL}/${SUFFIX_TICKETS_URL}/store/`);
			} else {
				saveTicket(
					dataForm(),
					`${BASE_URL}/${SUFFIX_USER_CLIENT_URL}/${SUFFIX_TICKETS_URL}/store/`
				);
			}
			// console.log(formik.values);
			// console.log(dataForm());
		},
	});

	const getFatherID = (id) => {
		setIdFatherClient(id);
	};

	const getSonsData = async (id) => {
		await id;
		getSonsSection(id);
	};

	const getLevel = async (id) => {
		await id;
		if (userInfo.data.typeU_id === 1) {
			let levelSons = sonsClientList[0];
			let levelFather = fatherClient;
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
	};

	const getUsername = async (key) => {
		await key;
		if (key !== 0 && userInfo.data.typeU_id === 1) {
			// let user = userClients.find(user => user.id === key);
			// setUserName(user.name);
			for (let i = 0; i < userClients.length; i++) {
				if (userClients[i].id === key) {
					setUserName(userClients[i].name);
				}
			}
		}
	};

	useEffect(() => {
		getPriorities();
		getUserTicket();
		getFatherSection();
		if (userInfo.data.typeU_id === 1) {
			getCustomFields(`${BASE_URL}/${SUFFIX_FIELDS_URL}/tickets/`);
		} else {
			getCustomFields(`${BASE_URL}/${SUFFIX_USER_CLIENT_URL}/${SUFFIX_TICKETS_URL}/create/`);
		}
	}, []);

	useEffect(() => {
		if (idFatherClient) {
			getSonsData(idFatherClient);
			getLevel(idFatherClient);
			getUserDesignate(idFatherClient);
		}
	}, [idFatherClient]);

	useEffect(() => {
		getUsername(formik.values.user);
	}, [formik.values.user]);

	useEffect(() => {
		setSonsClient([]);
		if (levelDepartment !== 1) setLevelDepartment(1);
		setInputValues([]);
		renderField();
	}, [formik.values.department]);

	useEffect(() => {
		if (userInfo.data.typeU_id === 2) {
			setLevelDepartment(levelDepartment + 1);
		}
		console.log('subDepar', formik.values.subDepartment);
	}, [formik.values.subDepartment]);

	if (isLoading) {
		return <Spinner visible={isLoading} />;
	}

	const groupBy = (array, key) => {
		return array.reduce((result, currentValue) => {
			(result[currentValue[key]] = result[currentValue[key]] || []).push(currentValue);
			return result;
		}, {});
	};

	const renderField = () => {
		let newObject;
		let tempArray = [];
		if (sonsClientList.length > 0) {
			newObject = groupBy(sonsClientList[0], 'level');
			for (const [key, value] of Object.entries(newObject)) {
				tempArray.push([key, value]);
			}
			setNewArray(tempArray);
		}
	};

	const handleClick = (levelDepartment, value) => {
		console.log(levelDepartment, value);
		const newVisibilities = [...visibilities];
		if (value === false) {
			for (let i = levelDepartment - 2; i < newVisibilities.length; i++) {
				newVisibilities[i] = false;
			}
		} else newVisibilities[levelDepartment - 2] = value;

		setVisibilities(newVisibilities);
	};

	const fun1 = () => {
		let arra = [];
		arra.push(() => {
			return <CustomFieldName></CustomFieldName>;
		});
		return arra;
	};

	return (
		<Center>
			<Text mb={5} color='danger.400'>
				{' '}
				(*) {t('fieldRequired')}{' '}
			</Text>
			<FormControl>
				<CustomFieldName
					label={t('subject')}
					name='subject'
					formik={formik}
					value={formik.values.subject}
					placeholder={t('enterSubject')}
					required={true}
				/>
				{userInfo.data.typeU_id === 1 && (
					<CustomFieldSelect
						label={t('priority')}
						name='priorityID'
						formik={formik}
						value={formik.values.priorityID}
						options={prioritiesList}
						required={true}
					/>
				)}

				{userInfo.data.typeU_id === 1 && (
					<CustomFieldSelect
						label={t('status')}
						name='status'
						formik={formik}
						value={formik.values.status}
						options={defaultLang === 'en' ? stateTicketListEn : stateTicketList}
						required={true}
					/>
				)}
				{userInfo.data.typeU_id === 1 && userClients !== null ? (
					<CustomFieldSelect
						label={t('user')}
						name='user'
						formik={formik}
						value={formik.values.user}
						options={userClients}
						required={true}
					/>
				) : (
					<CustomFieldName
						label={t('user')}
						name='user'
						formik={formik}
						value={(formik.values.user = userInfo.data.name)}
						editable={false}
					/>
				)}

				{userInfo.data.typeU_id === 1 &&
				userClients.length !== 0 &&
				formik.values.user !== undefined ? (
					<CustomFieldName
						label={t('email')}
						name='email'
						formik={formik}
						value={(formik.values.email = userClients[0].email)}
						placeholder={t('enterSubject')}
						editable={false}
					/>
				) : (
					<CustomFieldName
						label={t('email')}
						name='email'
						formik={formik}
						value={(formik.values.email = userInfo.data.email)}
						editable={false}
					/>
				)}

				{userInfo.data.typeU_id === 1 &&
				userClients.length !== 0 &&
				formik.values.user !== undefined ? (
					<CustomFieldName
						label={t('phoneNumber')}
						name='phone'
						formik={formik}
						value={(formik.values.phone = userClients[0].phone)}
						placeholder={t('enterSubject')}
						editable={false}
					/>
				) : (
					<CustomFieldName
						label={t('phoneNumber')}
						name='phone'
						formik={formik}
						value={formik.values.phone}
						placeholder={t('enterAPhoneNumber')}
						type={'numeric'}
						required={true}
					/>
				)}

				<CustomFieldSelect
					label={t('technicalArea.title')}
					name='department'
					formik={formik}
					value={formik.values.department}
					options={fatherClient}
					id={getFatherID}
					required={true}
					utility={handleChange}
				/>
				{console.log('visi', visibilities)}
				{console.log('newArr', newArray)}
				{fun1()}
				{newArray &&
					newArray.map((item, index) => {
						if (visibilities[index])
							return (
								<CustomFieldSelect
									key={index}
									label={t('subDepartments')}
									name={`subDepartment-${index + 2}`}
									formik={formik}
									value={
										inputValues[index + 2] !== undefined
											? inputValues[index + 2]
											: (formik.values.subDepartment = idFatherClient)
									}
									options={item[1]}
									id={getFatherID}
									required={true}
									utility={handleChange}
								/>
							);
					})}

				{userInfo.data.typeU_id === 1 && idFatherClient !== null && (
					<CustomFieldSelect
						label={t('designate')}
						name='userDesignate'
						formik={formik}
						value={formik.values.userDesignate}
						options={userDesignated}
						required={true}
					/>
				)}

				<CustomFieldTextArea
					label={t('description')}
					name='description'
					formik={formik}
					value={formik.values.description}
					placeholder={t('enterDescription')}
					required={true}
				/>
				{customFields !== undefined && (
					<Text fontSize={18} color={'light.100'}>{`Additional Information`}</Text>
				)}
				{customFields !== undefined &&
					customFields.map((item, index) => {
						switch (userInfo.data.typeU_id === 1 ? item['field']['type'] : item['type']) {
							case userInfo.data.typeU_id === 1 ? 1 : 'text':
								return (
									<CustomFieldName
										key={index}
										label={userInfo.data.typeU_id === 1 ? item['field']['name'] : item['name']}
										name={`${
											userInfo.data.typeU_id === 1 ? `campo_${item['field']['id']}` : `${item.name}`
										}`}
										formik={formik}
										value={
											formik.values[
												`${
													userInfo.data.typeU_id === 1
														? `campo_${item['field']['id']}`
														: `${item.name}`
												}`
											]
										}
										placeholder={t('enterValue')}
										required={
											userInfo.data.typeU_id === 1 ? item['field']['required'] : item['required']
										}
									/>
								);
							case 2:
								return (
									<CustomFieldName
										key={index}
										label={item['field']['name']}
										name={`campo_${item['field']['id']}`}
										formik={formik}
										value={formik.values[`campo_${item['field']['id']}`]}
										placeholder={t('enterValue')}
										type={'numeric'}
										required={item['field']['required']}
									/>
								);
							case 3:
								return (
									<CustomFieldTextArea
										key={index}
										label={item['field']['name']}
										name={`campo_${item['field']['id']}`}
										formik={formik}
										value={formik.values[`campo_${item['field']['id']}`]}
										placeholder={t('enterValue')}
										required={item['field']['required']}
									/>
								);
							case 4:
								return (
									<StackInputCheckbox
										key={index}
										label={item['field']['name']}
										name={`campo_${item['field']['id']}`}
										formik={formik}
										value={formik.values[`campo_${item['field']['id']}`]}
										placeholder={t('enterValue')}
										required={item['field']['required']}
									/>
								);
							case userInfo.data.typeU_id === 1 ? 5 : 'select':
								return (
									<CustomFieldSelect
										key={index}
										label={userInfo.data.typeU_id === 1 ? item['field']['name'] : item['name']}
										name={`${
											userInfo.data.typeU_id === 1 ? `campo_${item['field']['id']}` : `${item.name}`
										}`}
										formik={formik}
										value={
											formik.values[
												`${
													userInfo.data.typeU_id === 1
														? `campo_${item['field']['id']}`
														: `${item.name}`
												}`
											]
										}
										options={item['options']}
										required={
											userInfo.data.typeU_id === 1 ? item['field']['required'] : item['required']
										}
									/>
								);
							case 6:
								return (
									<CustomFieldDate
										key={index}
										label={item['field']['name']}
										name={`campo_${item['field']['id']}`}
										formik={formik}
										value={formik.values[`campo_${item['field']['id']}`]}
										required={item['field']['required']}
									/>
								);
							case 7:
								return (
									<CustomFieldName
										key={index}
										label={item['field']['name']}
										name={`campo_${item['field']['id']}`}
										formik={formik}
										value={formik.values[`campo_${item['field']['id']}`]}
										required={item['field']['required']}
									/>
								);
							case 8:
								return (
									<CustomFieldFilePicker
										key={index}
										label={item['field']['name']}
										name={`campo_${item['field']['id']}`}
										formik={formik}
										value={formik.values[`campo_${item['field']['id']}`]}
										required={item['field']['required']}
									/>
								);
						}
					})}
				<ButtonCustom handler={formik.handleSubmit} title={t('services.create')} />
			</FormControl>
		</Center>
	);
};

export default CreateTicketForm;
