import React, { useEffect, useContext, useState } from 'react';
import {
	Center,
	Text,
	Heading,
	Stack,
	Box,
	View,
	Badge,
	Flex,
	Icon,
	useToast,
	Image,
	Button,
} from 'native-base';
import axios from 'axios';
import {
	BASE_URL,
	SUFFIX_TICKETS_URL,
	SUFFIX_SECTION_URL,
	SUFFIX_USER_CLIENT_URL,
} from '@utils/config';
import { AuthContext } from '@context/AuthContext';
import Spinner from 'react-native-loading-spinner-overlay';
import ButtonCustom from '@components/globals/ButtonCustom';
import '@utils/i18n';
import { useTranslation } from 'react-i18next';
import prioritiesTicket from '@utils/prioritiesTicket';
import TicketStatus from '@components/services/TicketStatus';
import defaultLang from '@utils/defaultLang';
import { MaterialIcons } from '@expo/vector-icons';
import IconButton from '@components/globals/IconButton';
import { diffForHumans } from '@utils/diffForHumans';

const ViewTicketDetails = ({ idTicket, idClient, nameClient, navigation }) => {
	const [ticket, setTicket] = useState([]);
	const [comments, setComments] = useState([]);
	const [department, setDepartment] = useState('');
	const [isLoading, setIsLoading] = useState(false);
	const [media, setMedia] = useState([]);
	const [diffForHumansDate, setDiffForHumansDate] = useState('');

	const { userInfo } = useContext(AuthContext);

	const { t } = useTranslation();

	const toast = useToast();

	const getTime = () => {
		setDiffForHumansDate(diffForHumans(ticket.created_at, defaultLang));
	};

	const getTickets = async (url) => {
		setIsLoading(true);
		await axios
			.get(url, { headers: { Authorization: `Bearer ${userInfo.data.access_token}` } })
			.then((res) => {
				setTicket(res.data.data.ticket);
				console.log('Ticket ', res.data.data.ticket);
				setComments(res.data.data.comments);
				console.log('Comments ', res.data.data.comments);
				// console.log(res.data.data);
				setIsLoading(false);
			})
			.catch((err) => {
				console.log('Get tickets error', err);
				setIsLoading(false);
			});
	};

	const getDepartments = async (id, url) => {
		setIsLoading(true);
		await axios
			.get(url, { headers: { Authorization: `Bearer ${userInfo.data.access_token}` } })
			.then((res) => {
				if (userInfo.data.typeU_id === 1) {
					setDepartment(res.data.data[1].value);
					console.log('data', res.data.data[1].value);
				} else {
					for (let i = 0; i < res.data.data.sections.length; i++) {
						if (res.data.data.sections[i].id === id) {
							setDepartment(res.data.data.sections[i].name);
							// console.log(res.data.data.sections[i].name);
							break;
						}
					}
				}
				setIsLoading(false);
			})
			.catch((err) => {
				console.log('error', err);
				setIsLoading(false);
			});
	};

	const getSection = async (id) => {
		await id;
		if (id !== undefined) {
			if (userInfo.data.typeU_id === 1) {
				await getDepartments(
					id,
					`${BASE_URL}/${SUFFIX_SECTION_URL}/show?language=${defaultLang}&id=${id}`
				);
			} else {
				await getDepartments(
					id,
					`${BASE_URL}/${SUFFIX_USER_CLIENT_URL}/${SUFFIX_TICKETS_URL}/create/`
				);
			}
		}
	};

	useEffect(() => {
		return navigation.addListener('focus', () => {
			console.log('Id ticket', idTicket);
			if (userInfo.data.typeU_id === 3) {
				getTickets(`${BASE_URL}/${SUFFIX_TICKETS_URL}/detail/${idTicket}`);
			} else {
				getTickets(
					`${BASE_URL}/${SUFFIX_USER_CLIENT_URL}/${SUFFIX_TICKETS_URL}/detail/${idTicket}`
				);
			}
		});
	}, [navigation]);

	useEffect(() => {
		if (ticket['section'] !== undefined) {
			if (ticket['section']['father'] !== null) {
				getSection(ticket['section']['father']);
			}
		}
	}, [ticket['section_id']]);

	useEffect(() => {
		if (ticket !== undefined) {
			getTime();
		}
	}, [ticket]);

	if (isLoading) {
		return <Spinner visible={isLoading} />;
	}

	const goToChat = () => {
		navigation.navigate('TicketChat', { ticketId: idTicket });
	};

	return (
		<Center>
			<View mt={5} borderRadius={20} p={5} w='100%' bg='lightText'>
				<Flex direction='row' align='center' justify='space-between'>
					<Flex direction='row' w='70%' align='center'>
						<Heading fontSize='24px' mr={1}>
							{ticket['subject']}
						</Heading>
						{ticket['priority_id'] !== undefined && (
							<Badge
								w='13px'
								p={1}
								h='13px'
								style={{ borderRadius: 50 }}
								bg={prioritiesTicket[ticket['priority_id']]['color']}
								textColor='lightText'></Badge>
						)}
					</Flex>
					{ticket['state_ticket'] !== undefined && <TicketStatus state={ticket['state_ticket']} />}
				</Flex>
				<Flex direction='row' align='center' justify='space-between'>
					<Stack w='80%'>
						<Stack mt={1}>
							<Text fontSize='16px' color='coolGray.400' fontWeight='bold'>
								{diffForHumansDate !== '' && diffForHumansDate}
							</Text>
						</Stack>
						<Stack mt={1}>
							<Text fontSize='16px'>{`${ticket['name_user']} - Cliente empresarial`}</Text>
						</Stack>
						<Stack mt={1}>
							<Text fontSize='16px'>
								{userInfo.data.typeU_id === 3 ? nameClient : userInfo.data.typeU_name}
							</Text>
						</Stack>
					</Stack>
					<Stack>
						<Image
							size={16}
							borderRadius={100}
							source={{
								uri: 'https://ui-avatars.com/api/?name=J+A&color=FFFFFF&background=87A2FB',
							}}
							alt='Profile'
						/>
						<Badge
							position={'absolute'}
							right={1}
							bottom={0}
							w='13px'
							p={1}
							h='13px'
							style={{ borderRadius: 50 }}
							bg={'success.400'}></Badge>
					</Stack>
				</Flex>
				<Stack mt={1}>
					{ticket['section'] !== undefined && (
						<Text fontSize='16px' color='coolGray.400'>
							{`${ticket['section']['name']} ${ticket['section']['father'] !== null ? '-' : ''} ${
								department !== undefined ? department : ''
							}`}
						</Text>
					)}
				</Stack>
				<Stack mt={1}>
					<Text fontSize='16px'>{ticket['description']}</Text>
				</Stack>
			</View>
            
			<Button
				mt={5}
				borderRadius={50}
				bgColor={'dc.400'}
				height={12}
				onPress={() => {
					goToChat();
				}}>{`Ir a la negociación`}</Button>
            
			<Heading my={3}>{t('comments.title')}</Heading>
			{comments.length === 0 ? <Text fontSize='14px'>{t('comments.noComments')}</Text> : null}
			{comments.map((comment, index) => {
				return (
					<View key={index} mb={5} borderRadius={20} p={5} w='100%' bg='lightText'>
						<Stack>
							<Flex direction='row' align='center' justify='space-between'>
								<Flex direction='row' align='center'>
									<Image
										size={12}
										borderRadius={100}
										mr={2}
										source={{
											uri: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
										}}
										alt='Profile'
									/>
									<Stack>
										<Heading fontSize='16px'>Nelson Andres</Heading>
										<Text fontSize='14px'>
											<Text color='coolGray.400' fontSize={12}>
												{comment.created_at}
											</Text>
										</Text>
									</Stack>
								</Flex>
								{userInfo !== undefined && userInfo.data.typeU_id === 3 && (
									<Icon
										as={MaterialIcons}
										name={comment.type === 1 ? 'public-off' : 'public'}
										size='5'
										color={comment.type === 1 ? 'dc.400' : 'info.400'}
									/>
								)}
							</Flex>
						</Stack>
						<Stack mt={5}>
							<Text fontSize='16px'>{comment['description'].replace(/(<([^>]+)>)/gi, '')}</Text>
						</Stack>
					</View>
				);
			})}
		</Center>
	);
};

export default ViewTicketDetails;
