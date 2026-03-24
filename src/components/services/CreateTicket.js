import React, { useEffect, useState, useContext } from 'react';
import {
	Box,
	Center,
	FormControl,
	useToast,
	Text,
	Select,
	Container,
	Input,
	Flex,
	Button,
	Icon,
	View,
} from 'native-base';
import { Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFormik } from 'formik';
import axios from 'axios';
import '@utils/i18n';
import { useTranslation } from 'react-i18next';
import { AuthContext } from '@context/AuthContext';
import {
	BASE_URL,
	SUFFIX_SECTION_URL,
	SUFFIX_TICKETS_URL,
	SUFFIX_TICKETS_PRIORITIES_URL,
	SUFFIX_USERS_DESIGNATE,
	SUFFIX_CLIENTS_URL,
	SUFFIX_FIELDS_URL,
	SUFFIX_USER_CLIENT_URL,
} from '@utils/config';
import CustomFieldName from '@components/customInputs/CustomFieldName';
import CustomFieldSelect from '@components/customInputs/CustomFieldSelect';
import CustomFieldTextArea from '@components/customInputs/CustomFieldTextArea';
import StackInputCheckbox from '@components/user/StackInputCheckbox';
import CustomFieldDate from '@components/customInputs/CustomFieldDate';
import CustomFieldFilePicker from '@components/customInputs/CustomFieldFilePicker';
import stateTicketList from '@utils/stateTicketList';
import stateTicketListEn from '@utils/stateTicketListEn';
import defaultLang from '@utils/defaultLang';
import Spinner from 'react-native-loading-spinner-overlay';
import ButtonCustom from '@components/globals/ButtonCustom';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import DateTimePickerModal from 'react-native-modal-datetime-picker';

const CreateTicket = ({ reset, nav }) => {
	const [sections, setSections] = useState([]);
	const [customFields, setCustomFields] = useState([]);
	const [maxFiles, setMaxFiles] = useState();
	const [subLevelsArray, setSubLevels] = useState([]);
	const [fatherID, setFatherID] = useState();
	const [currentID, setCurrentID] = useState();
	const [levelDepartment, setLevelDepartment] = useState(1);
	const [currentLevel, setCurrentLevel] = useState(1);
	const [selfService, setSelfService] = useState(true);
	const [extension, setExtension] = useState('+57');
	const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
	const [date, setDate] = useState(new Date());
	const [dateModal, setDateModal] = useState(false);
	const [forNow, setForNow] = useState(true);
	const [minTime, setMinTime] = useState();
	const [maxTime, setMaxTime] = useState();

	const [problemImage, setProblemImage] = useState(null);
	const [environmentImage, setEnvironmentImage] = useState(null);

	const { userInfo } = useContext(AuthContext);
	const { t } = useTranslation();
	const toast = useToast();

	const formik = useFormik({
		initialValues: {},
		validateOnChange: false,
		onSubmit: () => {
			if (userInfo.data.typeU_id === 1) {
				//saveTicket(dataForm(), `${BASE_URL}/${SUFFIX_CLIENTS_URL}/${SUFFIX_TICKETS_URL}/store/`);
			} else {
				saveTicket(
					dataForm(),
					`${BASE_URL}/${SUFFIX_USER_CLIENT_URL}/${SUFFIX_TICKETS_URL}/store/`
				);
			}
		},
	});

	useEffect(() => {
		getInitialData();
	}, []);

	useEffect(() => {
		if (fatherID) {
			setSubLevels([]);
			setLevelDepartment(1);
			setCurrentLevel(1);
		}
	}, [fatherID]);

	useEffect(() => {
		if (subLevelsArray.length === 0) {
			renderSubLevels();
		}
		if (subLevelsArray.length !== 0) {
			setLevelDepartment(subLevelsArray.length + 1);
		} else {
			setLevelDepartment(1);
		}
	}, [subLevelsArray]);

	useEffect(() => {
		renderSubLevels();
	}, [currentID]);

	/**
	 * It takes a date object and returns a string in the format of `YYYY-MM-DD HH:MM:SS`
	 * @param date - the date to be formatted
	 * @returns A string in the format of "YYYY-MM-DD HH:MM:SS"
	 */
	const formatDate = (date) => {
		const year = `${date.getFullYear()}`;
		const month = date.getMonth() + 1 < 10 ? `0${date.getMonth() + 1}` : `${date.getMonth() + 1}`;
		const day = `${date.getDate()}`;
		return `${year}-${month}-${day} ${date.toLocaleTimeString('it-IT')}`;
	};

	/**
	 * It gets the initial data for the form.
	 */
	const getInitialData = async () => {
		let url = `${BASE_URL}/${SUFFIX_USER_CLIENT_URL}/${SUFFIX_TICKETS_URL}/create/`;
		await axios
			.get(url, { headers: { Authorization: `Bearer ${userInfo.data.access_token}` } })
			.then((res) => {
				let data = res.data.data;
				setMinTime(new Date(date.getTime() + data.TimeMinScheduleService * 3600));
				setMaxTime(new Date(date.getTime() + data.TimeMaxScheduleService * 3600));
				setCustomFields(data.customFields);
				setSections(data.sections);
				setMaxFiles(data.maxFiles);
			})
			.catch((err) => console.log(err));
	};

	/**
	 * It takes the formik values and adds them to an object called data.
	 *
	 * Then it adds the levelDepartment and currentID to the data object.
	 *
	 * Then it loops through the customFields array and adds the customFields to the data object.
	 *
	 * Then it returns the data object.
	 * @returns An object with the following properties:
	 * email_user, level_section, phone_user, subject, description, section_id_#
	 */
	const dataForm = () => {
		let data;
		data = {
			name_user: selfService
				? `${userInfo.data.name} ${userInfo.data.surname}`
				: formik.values.name,
			level_section: levelDepartment,
			phone_user: selfService
				? `${extension}${userInfo.data.phone}`
				: `${extension}${formik.values.phone}`,
			description: formik.values.description,
			file_1: formik.values.file1,
			file_2: formik.values.file2,
			for_you: selfService ? 0 : 1,
			whenNeedUs: forNow ? 0 : 1,
		};

		forNow ? (data['date'] = formatDate(date)) : null;
		data[`section_id_${levelDepartment}`] = currentID;

		if (customFields !== undefined) {
			for (let i = 0; i < customFields.length; i++) {
				data[customFields[i]['name']] = formik.values[customFields[i]['name']];
			}
		}
		return data;
	};

	/**
	 * It saves a ticket to the database
	 * @param data - the data of the ticket
	 * @param url - https://api.example.com/api/v1/tickets
	 */
	const saveTicket = async (data, url) => {
		console.log(data)
		await axios
			.post(url, data, { headers: { Authorization: `Bearer ${userInfo.data.access_token}` } })
			.then((response) => {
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
					nav.navigate('AvailableTechnicians', {ticketId: response.data.data.ticket_id})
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
				console.log(error);
			});
	};

	/**
	 * When the user clicks on a node, set the fatherID to the id of the node that was clicked on, and set
	 * the currentID to the id of the node that was clicked on.
	 * @param id - the id of the node that you want to set as the father
	 */
	const setFather = (id) => {
		setFatherID(id);
		setCurrentID(id);
	};

	/**
	 * It gets the sublevels of a given level
	 * @param id - the id of the ticket you want to get the sublevels of
	 * @returns An array of objects.
	 */
	const subLevels = async (id) => {
		let data;
		await axios
			.get(`${BASE_URL}/${SUFFIX_TICKETS_URL}/getSons/${id}`, {
				headers: { Authorization: `Bearer ${userInfo.data.access_token}` },
			})
			.then((response) => {
				data = response.data.data;
			})
			.catch((error) => {
				console.log(error);
			});
		return data;
	};

	/**
	 * It takes an array of objects, and removes all objects that have a property of level that is equal
	 * to the current level + i, where i is the index of the array.
	 */
	const renderSubLevels = async () => {
		let tempArray = await subLevels(currentID);
		if (tempArray !== undefined && tempArray.length > 0) {
			let item = {
				id: currentID,
				level: currentLevel,
				options: tempArray,
			};
			let index = subLevelsArray.map((object) => object.level).indexOf(item.level);
			if (index !== -1) {
				let newArray = subLevelsArray;
				/* Filtering out all the elements in the array that have a level property that is not equal to the
                current level plus the index of the subLevelsArray. */
				for (let i = 0; i < subLevelsArray.length; i++) {
					newArray = newArray.filter((x) => {
						return x.level !== currentLevel + i;
					});
				}
				newArray.push(item);
				setSubLevels(newArray);
			} else {
				setSubLevels([...subLevelsArray, item]);
			}
		}
	};

	/**
	 * I'm using the DocumentPicker library to select an image from the user's device, then I'm converting
	 * the image to base64 and setting the base64 string to a state variable.
	 * @param type - Classification of the image
	 */
	const handleChooseImage = (type) => {
		DocumentPicker.getDocumentAsync({
			base64: true,
			type: ['image/*'],
			copyToCacheDirectory: true,
			multiple: false,
		}).then((data) => {
			if (data.type === 'success') {
				let mimeType = data.mimeType;
				FileSystem.readAsStringAsync(data.uri, {
					encoding: FileSystem.EncodingType.Base64,
				}).then((data) => {
					if (type === 'problem') formik.setFieldValue('file1', `data:${mimeType};base64,${data}`);
					if (type === 'environment')
						formik.setFieldValue('file2', `data:${mimeType};base64,${data}`);
				});
				if (type === 'problem') setProblemImage(data);
				if (type === 'environment') setEnvironmentImage(data);
			}
		});
	};

	/**
	 * When the user clicks on the date picker button, the date picker will be shown.
	 */
	const showDatePicker = () => {
		setDatePickerVisibility(true);
	};

	/**
	 * When the user clicks the 'Done' button, the date picker is hidden, the date modal is hidden, and
	 * the 'ForNow' property is set to true.
	 */
	const hideDatePicker = () => {
		setDatePickerVisibility(false);
		setDateModal(false);
	};

	/**
	 * When the user clicks the confirm button, the date is setted, the date picker is hidden, the date modal is hidden, and
	 * the forNow boolean is set to false.
	 * @param date - the date that the user has selected
	 */
	const handleConfirm = (date) => {
		setDate(date);
		setDatePickerVisibility(false);
		setDateModal(false);
		setForNow(false);
	};

	return (
		<Center w={'100%'} h={'100%'} mb={20}>
			<Text mb={5} color='danger.400'>
				(*) {t('fieldRequired')}
			</Text>
			<FormControl>
				<FormControl.Label>
					<Text fontWeight='bold'>{`¿Cuando nos necesitas?`}</Text>
				</FormControl.Label>
				<Button
					borderRadius={50}
					h={'12'}
					borderColor={'dc.400'}
					variant={'outline'}
					mb={3}
					onPress={() => {
						setDateModal(true);
					}}>
					<Flex w={300} flexDirection={'row'} justifyContent={'space-between'}>
						<Icon
							as={Ionicons}
							name={Platform.OS === 'ios' ? 'ios-time' : 'time'}
							size='5'
							color={'black'}
						/>
						<Text>{forNow ? `Ahora` : `${date.toLocaleString()}`}</Text>
						<Icon
							as={Ionicons}
							name={Platform.OS === 'ios' ? 'ios-chevron-down' : 'chevron-down-sharp'}
							size='5'
							color={'grey'}
						/>
					</Flex>
				</Button>
				<FormControl.Label>
					<Text fontWeight='bold'>
						{`¿Estás solicitando un servicio para ti?`}
						<Text ml={2} color='danger.400'>
							(*)
						</Text>
					</Text>
				</FormControl.Label>
				<Select
					borderRadius={50}
					borderColor='dc.400'
					selectionColor='dc.400'
					placeholder={`${t('selectOption')}`}
					selectedValue={selfService}
					onValueChange={(val) => {
						setSelfService(val);
					}}>
					<Select.Item label='Si' value={true}></Select.Item>
					<Select.Item label='No' value={false}></Select.Item>
				</Select>
				{!selfService && (
					<>
						<FormControl.Label my={4}>
							<Text fontWeight='bold'>
								{`Datos del afectado`}
								<Text ml={2} color='danger.400'>
									(*)
								</Text>
							</Text>
						</FormControl.Label>
						<Input
							variant='rounded'
							borderColor='dc.400'
							selectionColor='dc.400'
							placeholder={t('name')}
							mb={3}
							onChangeText={(text) => {
								formik.setFieldValue(`name`, text);
							}}></Input>
						<Flex flexDirection={'row'} alignItems={'center'}>
							<Input
								variant='rounded'
								borderColor='dc.400'
								selectionColor='dc.400'
								placeholder={t('enterAPhoneNumber')}
								keyboardType={'numeric'}
								onChangeText={(text) => {
									formik.setFieldValue(`phone`, text);
								}}></Input>
							{false && (
								<Button style={{ borderRadius: 50 }} p={1} variant={'ghost'} onPress={() => {}}>
									<Icon
										as={Ionicons}
										name={Platform.OS === 'ios' ? 'ios-people' : 'people'}
										size='12'
										color={'dc.400'}
									/>
								</Button>
							)}
						</Flex>
					</>
				)}
				<FormControl.Label my={4}>
					<Text fontWeight='bold'>
						{`${t('technicalArea.title')} `}
						<Text ml={2} color='danger.400'>
							(*)
						</Text>
					</Text>
				</FormControl.Label>
				<Select
					borderRadius={50}
					borderColor='dc.400'
					selectionColor='dc.400'
					placeholder={`${t('selectOption')}`}
					onValueChange={(val) => {
						setFather(val);
					}}>
					{sections &&
						sections.map((item, index) => {
							return <Select.Item key={index} label={item.name} value={item.id}></Select.Item>;
						})}
				</Select>

				{subLevelsArray !== undefined &&
					subLevelsArray.length !== 0 &&
					subLevelsArray.map((item, index) => {
						return (
							<Container key={index}>
								<FormControl.Label my={4}>
									<Text fontWeight='bold'>
										{`${t('technicalArea.subarea')} `}
										<Text ml={2} color='danger.400'>
											(*)
										</Text>
									</Text>
								</FormControl.Label>
								<Select
									w={'125%'}
									borderRadius={50}
									borderColor='dc.400'
									selectionColor='dc.400'
									placeholder={`${t('selectOption')}`}
									onValueChange={(val) => {
										setCurrentID(val);
										setCurrentLevel(index + 2);
									}}>
									{item.options.map((item, index) => {
										return (
											<Select.Item key={index} label={item.text} value={item.id}></Select.Item>
										);
									})}
								</Select>
							</Container>
						);
					})}
				{customFields !== undefined &&
					customFields.map((item, index) => {
						switch (item['type']) {
							case 'text':
								return (
									<CustomFieldName
										key={index}
										label={`${item['label'].split('_')[2]}`}
										name={item['name']}
										formik={formik}
										value={formik.values[`${item['name']}`]}
										placeholder={t('enterValue')}
										required={item['required']}
									/>
								);
							case 'numeric':
								return (
									<CustomFieldName
										key={index}
										label={`${item['label'].split('_')[2]}`}
										name={item['name']}
										formik={formik}
										value={formik.values[`${item['name']}`]}
										placeholder={t('enterValue')}
										type={item['type']}
										required={item['required']}
									/>
								);
							case 'textarea':
								return (
									<CustomFieldTextArea
										key={index}
										label={`${item['label'].split('_')[2]}`}
										name={item['name']}
										formik={formik}
										value={formik.values[`${item['name']}`]}
										placeholder={t('enterValue')}
										required={item['required']}
									/>
								);
							case 'checkbox':
								return (
									<StackInputCheckbox
										key={index}
										label={`${item['label'].split('_')[2]}`}
										name={item['name']}
										formik={formik}
										value={formik.values[`${item['name']}`]}
										placeholder={t('enterValue')}
										required={item['required']}
									/>
								);
							case 'select':
								return (
									<CustomFieldSelect
										key={index}
										label={`${item['label'].split('_')[2]}`}
										name={item['name']}
										formik={formik}
										value={formik.values[`${item['name']}`]}
										options={item['options']}
										required={item['required']}
									/>
								);
							case 'date':
								return (
									<CustomFieldDate
										key={index}
										label={`${item['label'].split('_')[2]}`}
										name={item['name']}
										formik={formik}
										value={formik.values[`${item['name']}`]}
										required={item['required']}
									/>
								);
							case 'email':
								return (
									<CustomFieldName
										key={index}
										label={`${item['label'].split('_')[2]}`}
										name={item['name']}
										formik={formik}
										value={formik.values[`${item['name']}`]}
										required={item['required']}
									/>
								);
							case 'PDF':
								return (
									<CustomFieldFilePicker
										key={index}
										label={`${item['label'].split('_')[2]}`}
										name={item['name']}
										formik={formik}
										value={formik.values[`${item['name']}`]}
										required={item['required']}
									/>
								);
						}
					})}
				<CustomFieldTextArea
					label={t('description')}
					name='description'
					formik={formik}
					value={formik.values.description}
					placeholder={t('enterDescription')}
					required={true}
				/>
				{!problemImage && (
					<Flex flexDirection={'row'} alignItems={'center'}>
						<Button
							style={{ borderRadius: 50 }}
							mt={2}
							p={1}
							w='10'
							variant={'ghost'}
							onPress={() => {
								handleChooseImage('problem');
							}}>
							<Icon
								as={Ionicons}
								name={Platform.OS === 'ios' ? 'ios-videocam' : 'videocam'}
								size='6'
								color={'dc.700'}
							/>
						</Button>
						<Text fontStyle={'italic'}>
							Foto donde se aprecie el problema<Text color={'danger.400'}>(*)</Text>
						</Text>
					</Flex>
				)}
				{problemImage && (
					<Flex flexDirection={'row'} mt={'2'} alignItems={'center'}>
						<Text>
							{problemImage.name.length > 30
								? `...${problemImage.name.slice(-30)}`
								: problemImage.name}
						</Text>
						<Button
							style={{ borderRadius: 50 }}
							p={1}
							w='10'
							variant={'ghost'}
							onPress={() => {
								setProblemImage(null);
								formik.setFieldValue('file1', null);
							}}>
							<Icon
								as={Ionicons}
								name={Platform.OS === 'ios' ? 'ios-close' : 'close'}
								size='5'
								color={'danger.400'}
							/>
						</Button>
					</Flex>
				)}
				{!environmentImage && (
					<Flex flexDirection={'row'} alignItems={'center'}>
						<Button
							style={{ borderRadius: 50 }}
							p={1}
							w='10'
							variant={'ghost'}
							onPress={() => {
								handleChooseImage('environment');
							}}>
							<Icon
								as={Ionicons}
								name={Platform.OS === 'ios' ? 'ios-videocam' : 'videocam'}
								size='6'
								color={'dc.700'}
							/>
						</Button>
						<Text fontStyle={'italic'}>
							Foto del entorno<Text color={'danger.400'}>(*)</Text>
						</Text>
					</Flex>
				)}
				{environmentImage && (
					<Flex flexDirection={'row'} mt={'2'} alignItems={'center'}>
						<Text>
							{environmentImage.name.length > 30
								? `...${environmentImage.name.slice(-30)}`
								: environmentImage.name}
						</Text>
						<Button
							style={{ borderRadius: 50 }}
							mt={2}
							p={1}
							w='10'
							variant={'ghost'}
							onPress={() => {
								setEnvironmentImage(null);
								formik.setFieldValue('file2', null);
							}}>
							<Icon
								as={Ionicons}
								name={Platform.OS === 'ios' ? 'ios-close' : 'close'}
								size='5'
								color={'danger.400'}
							/>
						</Button>
					</Flex>
				)}
				<ButtonCustom handler={formik.handleSubmit} title={t('services.create')} />
				<Modal
					transparent={true}
					animationType='slide'
					onRequestClose={() => null}
					visible={dateModal}
					swipeDirection='down'
					justifyContent='flex-end'
					margin='0'>
					<View
						flex='1'
						backgroundColor='#27272799'
						alignItems='center'
						justifyContent='flex-end'
						display='flex'
						flexDirection='column'>
						<View
							borderTopLeftRadius='20'
							borderTopRightRadius='20'
							backgroundColor='white'
							justifyContent='flex-start'
							width='100%'
							height='35%'
							alignItems='center'>
							<Text fontSize='30' fontWeight='bold' mt='10' mb={7}>
								Programar servicio
							</Text>
							<Text fontSize={20} mb={5}>
								{date.toLocaleDateString()}
							</Text>
							<Text fontSize={20} mb={9}>
								{date.toLocaleTimeString()}
							</Text>
							<Flex flexDirection={'row'} justify={'space-around'} w={'90%'} h={'15%'}>
								<Button
									borderRadius={50}
									bgColor={'light.100'}
									borderColor={'dc.400'}
									w={'35%'}
									shadow={'2'}
									variant={'outline'}
									onPress={() => {
										setDateModal(false);
										setForNow(true);
									}}>
									<Text fontWeight={'bold'} color={'dc.400'}>
										Ahora
									</Text>
								</Button>
								<Button
									borderRadius={50}
									bgColor={'dc.400'}
									w={'35%'}
									shadow={'2'}
									onPress={() => {
										showDatePicker();
									}}>
									<Text fontWeight={'bold'} color={'light.100'}>
										Fijar hora y fecha
									</Text>
								</Button>
							</Flex>
							<DateTimePickerModal
								isVisible={isDatePickerVisible}
								mode='datetime'
								onConfirm={handleConfirm}
								onCancel={hideDatePicker}
								minimumDate={
									minTime
										? new Date(
												minTime.getFullYear(),
												minTime.getMonth(),
												minTime.getDate(),
												minTime.getHours(),
												minTime.getMinutes(),
												minTime.getSeconds()
										  )
										: null
								}
								maximumDate={
									maxTime
										? new Date(
												maxTime.getFullYear(),
												maxTime.getMonth(),
												maxTime.getDate(),
												maxTime.getHours(),
												maxTime.getMinutes(),
												maxTime.getSeconds()
										  )
										: null
								}
							/>
						</View>
					</View>
				</Modal>
			</FormControl>
		</Center>
	);
};

export default CreateTicket;
