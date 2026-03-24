import React, { useState, useContext, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import {
	Icon,
	Button,
	Box,
	Text,
	FlatList,
	Heading,
	Badge,
	Container,
	Modal,
	FormControl,
	Input,
} from 'native-base';
import { Alert } from 'react-native';
import axios from 'axios';
import { AuthContext } from '@context/AuthContext';
import { BASE_URL, SUFFIX_TICKETS_URL, SUFFIX_USER_CLIENT_URL } from '@utils/config';
import { Ionicons } from '@expo/vector-icons';
import DateTimePickerModal from 'react-native-modal-datetime-picker';

/* A constant that is used to determine the state of the call. */
const callStates = {
	1: ['Próxima', 'tertiary.500'],
	2: ['En Curso', 'yellow.400'],
	3: ['Finalizada', 'error.600'],
	4: ['Reprogramada', 'yellow.400'],
	5: ['Cancelada', 'error.600'],
};

const CallHistoryScreen = (props) => {
	const [page, setPage] = useState(1);
	const [totalPages, setTotalPages] = useState(1);
	const [data, setData] = useState([]);
	const [refresh, setRefresh] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [cancelSuccess, setCancel] = useState(false);
	const [editSuccess, setEdit] = useState(false);
	const [declineSuccess, setDecline] = useState(false);
	const [acceptSuccess, setAccept] = useState(false);
	const [pageChange, setPageChange] = useState(false);
	const [open, setOpen] = useState(false);
	const [opener, setOpener] = useState(0);
	const [startPickerVisible, setStartPickerVisible] = useState(false);
	const [endPickerVisible, setEndPickerVisible] = useState(false);
	const [startDate, setStartDate] = useState(null);
	const [endDate, setEndDate] = useState(null);
	const [comment, setComment] = useState(null);

	const flatListRef = React.useRef();

	const { t } = useTranslation();
	const { userInfo, typeUserId } = useContext(AuthContext);

	useEffect(() => {
		loadMore();
	}, [pageChange]);

	useEffect(() => {
		if (cancelSuccess) {
			makeRequest();
			setCancel(!cancelSuccess);
		}
		if (editSuccess) {
			makeRequest();
			setEdit(!editSuccess);
		}
		if (acceptSuccess) {
			makeRequest();
			setAccept(!acceptSuccess);
		}
		if (declineSuccess) {
			makeRequest();
			setDecline(!declineSuccess);
		}
		if (refresh) {
			makeRequest();
			setRefresh(!refresh);
		}
	}, [cancelSuccess, editSuccess, acceptSuccess, declineSuccess, refresh]);

	/**
	 * It's a function that loads more data from an API and adds it to the current data.
	 */
	const loadMore = async () => {
		setIsLoading(true);
		const url =
			typeUserId === 1
				? `${BASE_URL}/${SUFFIX_TICKETS_URL}/myCalls`
				: `${BASE_URL}/${SUFFIX_USER_CLIENT_URL}/${SUFFIX_TICKETS_URL}/myCalls`;

		await axios
			.get(url, {
				headers: { Authorization: `Bearer ${userInfo.data.access_token}` },
				params: { page: page },
			})
			.then((res) => {
				setData([...data, ...res.data.data.calls]);
				let total = res.data.data.total_calls / 10;
				console.log(res.data.data);
				setTotalPages(Math.ceil(total));
				setIsLoading(false);
				setRefresh(false);
			})
			.then(() => {
				setIsLoading(false);
				setRefresh(false);
			});
	};

	/**
	 * It makes a request to the server, gets the data, sets the data to the state, sets the page to 1,
	 * sets the total pages to the total number of pages, sets the isLoading to false, and sets the
	 * refresh to false.
	 */
	const makeRequest = async () => {
		setIsLoading(true);
		const url =
			typeUserId === 1
				? `${BASE_URL}/${SUFFIX_TICKETS_URL}/myCalls`
				: `${BASE_URL}/${SUFFIX_USER_CLIENT_URL}/${SUFFIX_TICKETS_URL}/myCalls`;

		await axios
			.get(url, {
				headers: { Authorization: `Bearer ${userInfo.data.access_token}` },
				params: { page: 1 },
			})
			.then((res) => {
				setData([...res.data.data.calls]);
				let total = res.data.data.total_calls / 10;
				console.log(res.data.data);
				setPage(1);
				setTotalPages(Math.ceil(total));
				setIsLoading(false);
				setRefresh(false);
			})
			.then(() => {
				setIsLoading(false);
				setRefresh(false);
				flatListRef.current.scrollToOffset({ animated: false, offset: 0 });
				handleAlerts();
			});
	};

	/**
	 * If the user cancels a call, the user will be alerted that the call has been canceled. If the user
	 * edits a call, the user will be alerted that the call has been edited. If the user declines a call,
	 * the user will be alerted that the call has been declined. If the user accepts a call, the user will
	 * be alerted that the call has been accepted.
	 */
	const handleAlerts = () => {
		if (cancelSuccess) {
			Alert.alert(`${t('successUpdate')}`, `${t('canceledCall')}`, [
				{
					text: `${t('understood')}`,
					onPress: () => console.log('Understood pressed'),
				},
			]);
		}
		if (editSuccess) {
			Alert.alert(`${t('successUpdate')}`, `${t('editedCall')}`, [
				{
					text: `${t('understood')}`,
					onPress: () => console.log('Understood pressed'),
				},
			]);
		}
		if (declineSuccess) {
			Alert.alert(`${t('successUpdate')}`, `${t('declineCall')}`, [
				{
					text: `${t('understood')}`,
					onPress: () => console.log('Understood pressed'),
				},
			]);
		}
		if (acceptSuccess) {
			Alert.alert(`${t('successUpdate')}`, `${t('acceptCall')}`, [
				{
					text: `${t('understood')}`,
					onPress: () => console.log('Understood pressed'),
				},
			]);
		}
	};

	/**
	 * If the page is not equal to 1, then set the page to 1, set the data to an empty array, and set
	 * the refresh to true.
	 */
	const handleRefresh = () => {
		if (page !== 1) {
			setPage(1);
			setData([]);
			setRefresh(!refresh);
		} else {
			setData([]);
			setRefresh(!refresh);
		}
	};

	/**
	 * If the current page is less than or equal to the total number of pages, then increment the
	 * current page by one.
	 */
	const handleLoadMore = () => {
		if (page + 1 <= totalPages) {
			setPage(page + 1);
			setPageChange(!pageChange);
		}
	};

	/**
	 * It's a function that cancels a call.
	 * @param call_id - the id of the call
	 */
	const handleCancelCall = async (call_id) => {
		setIsLoading(true);
		const url =
			typeUserId === 1
				? `${BASE_URL}/${SUFFIX_TICKETS_URL}/cancelCall`
				: `${BASE_URL}/${SUFFIX_USER_CLIENT_URL}/${SUFFIX_TICKETS_URL}/cancelCall`;
		const body = {
			call_id: call_id,
		};
		await axios
			.post(url, body, { headers: { Authorization: `Bearer ${userInfo.data.access_token}` } })
			.then((res) => {
				console.log(res.data);
				if (res.data.status === true) setCancel(!cancelSuccess);
				setIsLoading(false);
			})
			.catch((err) => {
				setIsLoading(false);
				console.log(err);
			});
	};

	/**
	 * When the user clicks on a button, the modal opens and the call_id is set to the value of the
	 * button that was clicked.
	 * @param call_id - the id of the call that was clicked on
	 */
	const handleShowModal = (call_id) => {
		setOpen(true);
		setOpener(call_id);
	};

	/**
	 * When the modal is closed, reset the state of the modal to its default values.
	 */
	const handleCloseModal = () => {
		setOpen(false);
		setEndDate(null);
		setStartDate(null);
		setOpener(null);
		setComment(null);
	};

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
	 * It's a function that sends a post request to the server with the data from the form.
	 */
	const handleEditCall = async () => {
		setIsLoading(true);
		const url = `${BASE_URL}/${SUFFIX_TICKETS_URL}/updateScheduleCall`;

		const body = {
			call_id: opener,
			comment: comment,
			start_date: `${formatDate(startDate)}`,
			finish_date: `${formatDate(endDate)}`,
		};

		await axios
			.post(url, body, { headers: { Authorization: `Bearer ${userInfo.data.access_token}` } })
			.then((res) => {
				console.log(res);
				handleCloseModal();
				if (res.data.status === true) setEdit(!editSuccess);
				setIsLoading(false);
			})
			.catch((err) => {
				setIsLoading(false);
				console.log(err);
			});
	};

	/**
	 * It sends a POST request to the server with the call_id and the access_token.
	 * @param call_id - the id of the call
	 */
	const handleDeclineCall = async (call_id) => {
		setIsLoading(true);
		const url = `${BASE_URL}/${SUFFIX_TICKETS_URL}/declineCall`;
		const body = {
			call_id: call_id,
		};
		await axios
			.post(url, body, { headers: { Authorization: `Bearer ${userInfo.data.access_token}` } })
			.then((res) => {
				if (res.data.status === true) setDecline(!declineSuccess);
				setIsLoading(false);
			})
			.catch((err) => {
				setIsLoading(false);
				console.log(err);
			});
	};

	/**
	 * It's a function that accepts a call_id as a parameter, and then sends a POST request to the server
	 * with the call_id as the body.
	 * @param call_id - the id of the call
	 */
	const handleAcceptCall = async (call_id) => {
		console.log(call_id);
		setIsLoading(true);
		const url = `${BASE_URL}/${SUFFIX_TICKETS_URL}/acceptCall`;
		const body = {
			call_id: call_id,
		};
		console.log(body);

		await axios
			.post(url, body, { headers: { Authorization: `Bearer ${userInfo.data.access_token}` } })
			.then((res) => {
				if (res.data.status === true) setAccept(!acceptSuccess);
				setIsLoading(false);
			})
			.catch((err) => {
				setIsLoading(false);
				console.log(err);
			});
	};

	return (
		<>
			<FlatList
				w='100%'
				ref={flatListRef}
				data={data}
				renderItem={({ item }) => {
					return (
						<Box w='90%' my='2' mx='5' bg='dc.700' p={8} borderRadius={20}>
							<Container flexDirection={'row'} alignContent={'center'}>
								<Heading mr={20} color='lightText'>{`Reunión No. ${
									data.map((e) => e.call.id).indexOf(item.call.id) + 1
								}`}</Heading>
								<Badge
									position={'absolute'}
									right={-65}
									borderRadius={20}
									w={20}
									h={6}
									justifyContent={'center'}
									bg={callStates[item.call.state][1]}>
									<Text
										justifyContent={'center'}
										color='lightText'
										fontSize={'xs'}
										fontWeight={'bold'}>{`${callStates[item.call.state][0]}`}</Text>
								</Badge>
							</Container>
							<Container flexDirection={'row'}>
								<Container flexDirection={'column'}>
									<Text color='lightText' fontSize={18}>
										Revisión de maquinaria
									</Text>
									<Text color='lightText'>{`${t('technical')}: ${
										typeUserId === 1
											? `${userInfo.data.name} ${userInfo.data.surname}`
											: `${item.technical}`
									}`}</Text>
									<Text color='lightText'>{`${t('client')}: ${
										typeUserId === 1
											? `${item.client}`
											: `${userInfo.data.name} ${userInfo.data.surname}`
									} `}</Text>
									<Text color='lightText'>{`${t('date')}: ${item.call.start_date} GMT-5`}</Text>
								</Container>
								{item.call.state !== 3 && item.call.state !== 5 && item.join && (
									<Container
										flexDirection={'column'}
										w={'12'}
										alignItems='center'
										position={'absolute'}
										right={'-32'}
										bottom={'0'}>
										<Button
											style={{ borderRadius: 50, borderTopRightRadius: 0 }}
											m={0}
											p={1}
											variant='solid'
											bgColor='primary.400'
											onPress={() => {}}>
											<Icon
												as={Ionicons}
												name={Platform.OS === 'ios' ? 'ios-videocam' : 'videocam'}
												size='4'
												color={'dc.700'}
											/>
										</Button>
										<Text fontSize={'2xs'} color={'lightText'}>{`${t('join')}`}</Text>
									</Container>
								)}
								{item.cancel && (
									<Container
										flexDirection={'column'}
										w={'20'}
										alignItems='center'
										position={'absolute'}
										right={'-80'}
										bottom={'0'}>
										<Button
											style={{ borderRadius: 50 }}
											m={0}
											p={1}
											variant='solid'
											bgColor='error.400'
											onPress={() => {
												handleCancelCall(item.call.id);
											}}>
											<Icon
												as={Ionicons}
												name={Platform.OS === 'ios' ? 'ios-close' : 'close'}
												size='4'
												color={'dc.700'}
											/>
										</Button>
										<Text fontSize={'2xs'} color={'lightText'}>{`${t('cancel')}`}</Text>
									</Container>
								)}
								{item.edit && typeUserId === 1 && (
									<Container
										flexDirection={'column'}
										w={'12'}
										alignItems='center'
										position={'absolute'}
										right={'1'}
										bottom={'0'}>
										<Button
											style={{ borderRadius: 50, borderTopRightRadius: 0 }}
											m={0}
											p={1}
											variant='solid'
											bgColor='yellow.400'
											onPress={() => {
												handleShowModal(item.call.id);
											}}>
											<Icon
												as={Ionicons}
												name={Platform.OS === 'ios' ? 'ios-pencil' : 'pencil'}
												size='4'
												color={'dc.700'}
											/>
										</Button>
										<Text fontSize={'2xs'} color={'lightText'}>{`${t('edit')}`}</Text>
									</Container>
								)}
								{item.decline && (
									<Container
										flexDirection={'column'}
										w={'20'}
										alignItems='center'
										position={'absolute'}
										right={'-32'}
										bottom={'0'}>
										<Button
											style={{ borderRadius: 50, borderTopRightRadius: 0 }}
											m={0}
											p={1}
											variant='solid'
											bgColor='error.400'
											onPress={() => {
												handleDeclineCall(item.call.id);
											}}>
											<Icon
												as={Ionicons}
												name={Platform.OS === 'ios' ? 'ios-close' : 'close'}
												size='4'
												color={'dc.700'}
											/>
										</Button>
										<Text fontSize={'2xs'} color={'lightText'}>{`${t('decline')}`}</Text>
									</Container>
								)}
								{item.accept && (
									<Container
										flexDirection={'column'}
										w={'20'}
										alignItems='center'
										position={'absolute'}
										right={'-80'}
										bottom={'0'}>
										<Button
											style={{ borderRadius: 50 }}
											m={0}
											p={1}
											variant='solid'
											bgColor='success.400'
											onPress={() => {
												handleAcceptCall(item.call.id);
											}}>
											<Icon
												as={Ionicons}
												name={Platform.OS === 'ios' ? 'ios-checkmark' : 'checkmark'}
												size='4'
												color={'dc.700'}
											/>
										</Button>
										<Text fontSize={'2xs'} color={'lightText'}>{`${t('accept')}`}</Text>
									</Container>
								)}
							</Container>
						</Box>
					);
				}}
				keyExtractor={(item) => item.call.id}
				refreshing={refresh}
				onRefresh={handleRefresh}
				onEndReached={handleLoadMore}
				onEndThreshold={1}></FlatList>
			<Modal
				isOpen={open}
				onClose={() => {
					handleCloseModal();
				}}>
				<Modal.Content maxWidth={'90%'} style={'center'}>
					<Modal.CloseButton />
					<Modal.Header>{`${t('editCall')}`}</Modal.Header>
					<Modal.Body>
						<FormControl isRequired>
							<FormControl.Label>{`${t('startDate')}`}</FormControl.Label>
							<Input
								placeholder={`${t('selectDate')}`}
								InputRightElement={
									<Button
										ml={1}
										mr={1}
										bgColor={'dc.700'}
										color={'lightText'}
										roundedLeft={'md'}
										roundedRight={'md'}
										onPress={() => {
											setStartPickerVisible(true);
											console.log(startDate);
										}}>
										{`${t('select')}`}
									</Button>
								}>
								{startDate ? startDate.toLocaleString() : ''}
							</Input>
						</FormControl>
						<FormControl isRequired>
							<FormControl.Label>{`${t('endDate')}`}</FormControl.Label>
							<Input
								on
								placeholder={`${t('selectDate')}`}
								InputRightElement={
									<Button
										ml={1}
										mr={1}
										bgColor={'dc.700'}
										color={'lightText'}
										roundedLeft={'md'}
										roundedRight={'md'}
										onPress={() => {
											setEndPickerVisible(true);
										}}>
										{`${t('select')}`}
									</Button>
								}>
								{endDate ? endDate.toLocaleString() : ''}
							</Input>
						</FormControl>
						<FormControl isRequired>
							<FormControl.Label>{`${t('comment')}`}</FormControl.Label>
							<Input
								minHeight={200}
								onChangeText={(text) => {
									setComment(text);
								}}
								placeholder='Please enter a comment'></Input>
						</FormControl>
					</Modal.Body>
					<Modal.Footer>
						<Button.Group variant={'ghost'} space={2}>
							<Button
								color={'dc.700'}
								onPress={() => {
									handleEditCall();
								}}>{`${t('updateCall')}`}</Button>
						</Button.Group>
					</Modal.Footer>
				</Modal.Content>
			</Modal>
			<DateTimePickerModal
				isVisible={startPickerVisible}
				mode='datetime'
				onConfirm={(date) => {
					setStartDate(date);
					setStartPickerVisible(false);
				}}
				onCancel={() => {
					setStartPickerVisible(false);
				}}
			/>
			<DateTimePickerModal
				isVisible={endPickerVisible}
				mode='datetime'
				onConfirm={(date) => {
					setEndDate(date);
					setEndPickerVisible(false);
				}}
				onCancel={() => {
					setEndPickerVisible(false);
				}}
			/>
		</>
	);
};

export default CallHistoryScreen;
