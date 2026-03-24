import React, { useEffect, useLayoutEffect, useState, useCallback, useContext } from 'react';
import {
	collection,
	addDoc,
	orderBy,
	query,
	onSnapshot,
	getDocs,
	setDoc,
	doc,
} from 'firebase/firestore';
import {
	Composer,
	GiftedChat,
	InputToolbar,
	Send,
	Actions,
	Bubble,
} from 'react-native-gifted-chat';
import { AuthContext } from '@context/AuthContext';
import { db } from '@config/Firebase';
import { Button, Flex, Icon, Input, Text, View } from 'native-base';
import { Ionicons } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import { useTranslation } from 'react-i18next';
import '@utils/i18n';

const ChatScreen = ({ route, navigation }) => {
	const [messages, setMessages] = useState([]);
	const [currentGroupId, setCurrentGroupId] = useState(route.params.ticketId);
	const [messageImage, setMessageImage] = useState();

	const { userInfo } = useContext(AuthContext);
	const { t } = useTranslation();

	/* A hook that is being called when the component is mounted. It is being used to get the messages
	from the database. */
	useLayoutEffect(() => {
		const collectionRef = collection(db, 'chats', `${currentGroupId}/message`);
		const q = query(collectionRef, orderBy('createdAt', 'desc'));
		const unsubscribe = onSnapshot(q, (snapshot) => {
			console.log('snapshot');
			setMessages(
				snapshot.docs.map((doc) => ({
					_id: doc.id,
					createdAt: doc.data().createdAt.toDate(),
					image: doc.data().image,
					text: doc.data().text,
					user: doc.data().user,
				}))
			);
		});
		return () => unsubscribe();
	}, []);

	/* A function that is being called when the user sends a message. It is being called by the `onSend`
	prop of the `GiftedChat` component. */
	const onSend = useCallback(async (messages = []) => {
		const { _id, createdAt, text, user } = messages[0];
		const message = {
			_id,
			createdAt,
			text,
			user,
		};
		if (messageImage) {
			message.image = messageImage;
		}
		setMessages((previousMessages) => GiftedChat.append(previousMessages, message));
		addDoc(collection(db, 'chats', `${currentGroupId}/message`), message);
	}, []);

	const footerClient = () => {
		return (
			<Flex alignItems={'center'} my={2} borderTopWidth={1} borderTopColor={'muted.400'}>
				<Text fontWeight={'bold'} color={'grey'} mt={2}>
					{t('chatOffer')}
				</Text>
				<Text fontWeight={'bold'} fontSize={'2xl'} mb={2}>
					50 USD
				</Text>
				<Flex
					w={'100%'}
					flexDirection={'row'}
					justifyContent={'space-evenly'}
					alignItems={'center'}>
					<Button borderRadius={10} height={10} w={'25%'} bgColor={'error.400'} shadow={'1'}>
						<Text fontWeight={'bold'} color={'lightText'}>
							{t('accept')}
						</Text>
					</Button>
					<Button borderRadius={10} height={'12'} w={'30%'} bgColor={'success.400'} shadow={'1'}>
						<Text fontWeight={'bold'} color={'lightText'} fontSize={'lg'}>
							{t('decline')}
						</Text>
					</Button>
					<Button borderRadius={10} height={10} w={'25%'} bgColor={'dc.400'} shadow={'1'}>
						<Text fontWeight={'bold'} color={'lightText'}>
							{t('chatCounterOffer')}
						</Text>
					</Button>
				</Flex>
			</Flex>
		);
	};

	const footerTechnician = () => {
		return (
			<Flex alignItems={'center'} my={2} mb={4} borderTopWidth={1} borderTopColor={'muted.400'}>
				<Text fontWeight={'bold'} mt={2} color={'grey'}>
					{t('chatOffer')}
				</Text>
				<Input placeholder={'$ - Hacer oferta'} w={'50%'} my={3} borderRadius={20}></Input>
				<Flex
					w={'100%'}
					flexDirection={'row'}
					justifyContent={'space-evenly'}
					alignItems={'center'}>
					<Button borderRadius={10} height={10} shadow={'1'} bgColor={'error.400'} w={'25%'}>
						<Text fontWeight={'bold'} color={'lightText'}>
							{t('decline')}
						</Text>
					</Button>
					<Button borderRadius={10} height={10} shadow={'1'} bgColor={'dc.400'} w={'40%'}>
						<Text fontWeight={'bold'} color={'lightText'}>
							{t('chatRedir')}
						</Text>
					</Button>
					<Button borderRadius={10} height={10} shadow={'1'} bgColor={'success.400'} w={'25%'}>
						<Text fontWeight={'bold'} color={'lightText'}>
							{t('chatMakeOffer')}
						</Text>
					</Button>
				</Flex>
			</Flex>
		);
	};

	/**
	 * It renders the actions of the chatbot
	 * @param props - The props passed to the component.
	 * @returns The renderActions function is being returned.
	 */
	const renderActions = (props) => {
		return (
			<Actions
				{...props}
				containerStyle={{
					width: 44,
					height: 44,
					alignItems: 'center',
					justifyContent: 'center',
					marginLeft: 6,
					marginBottom: 0,
				}}
				icon={() => (
					<Icon
						as={Ionicons}
						name={Platform.OS === 'ios' ? 'ios-attach' : 'attach'}
						size='7'
						color={'grey'}
					/>
				)}
				options={{
					[t('chatActionChoose')]: () => {
						// handleChooseImage();
					},
					Cancel: () => {
						console.log('Cancel');
					},
				}}
				optionTintColor='#222B45'
			/>
		);
	};

	/* 	const renderInputToolbar = (props) => {
		return (
			<InputToolbar
				{...props}
				containerStyle={{
					backgroundColor: 'white',
					paddingTop: 6,
				}}
				primaryStyle={{ alignItems: 'center' }}
			/>
		);
	};

	const renderComposer = (props) => {
		return (
			<Composer
				{...props}
				textInputStyle={{ color: 'black' }}
				placeholder={`Type your message here`}></Composer>
		);
	};

	const renderSend = (props) => {
		return (
			<Send
				{...props}
				containerStyle={{
					width: 44,
					height: 44,
					alignItems: 'center',
					justifyContent: 'center',
					marginHorizontal: 4,
				}}>
				<Icon
					as={Ionicons}
					name={Platform.OS === 'ios' ? 'ios-send' : 'send'}
					size='6'
					color={'black'}
				/>
			</Send>
		);
	}; */

	/**
	 * It opens the document picker, and if the user selects an image, it sets the state of the
	 * messageImage variable to the image's URI.
	 */
	const handleChooseImage = () => {
		DocumentPicker.getDocumentAsync({
			base64: true,
			type: ['image/*'],
			multiple: false,
		}).then((data) => {
			if (data.type === 'success') {
				setMessageImage(data.uri);
			}
		});
	};

	return (
		<>
			<GiftedChat
				messages={messages}
				onSend={(messages) => onSend(messages)}
				user={{
					_id: userInfo.data.id,
					avatar: userInfo.data['profile_photo_url'],
				}}
				messagesContainerStyle={{
					backgroundColor: '#fff',
				}}
				renderChatFooter={() => {
					return userInfo.data.typeU_id === 1 ? footerTechnician() : footerClient();
				}}
				renderComposer={(props) => {
					return (
						<Composer
							{...props}
							textInputStyle={{ color: 'black' }}
							placeholder={t('chatInput')}></Composer>
					);
				}}
				renderSend={(props) => {
					return (
						<Send
							{...props}
							containerStyle={{
								width: 44,
								height: 44,
								alignItems: 'center',
								justifyContent: 'center',
								marginHorizontal: 4,
							}}>
							<Icon
								as={Ionicons}
								name={Platform.OS === 'ios' ? 'ios-send' : 'send'}
								size='6'
								color={'black'}
							/>
						</Send>
					);
				}}
				renderInputToolbar={(props) => {
					return (
						<InputToolbar
							{...props}
							containerStyle={{
								backgroundColor: 'white',
								paddingTop: 6,
							}}
							primaryStyle={{ alignItems: 'center' }}
						/>
					);
				}}
				renderActions={() => {
					return renderActions();
				}}
			/>
		</>
	);
};

export default ChatScreen;
