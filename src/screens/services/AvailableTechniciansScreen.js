import React, { useContext, useEffect, useState } from 'react';
import {
	Center,
	FlatList,
	Heading,
	ScrollView,
	Flex,
	Button,
	Text,
	Modal,
	Container,
	Select,
	Icon,
} from 'native-base';
import { ImageBackground } from 'react-native';
import { useRoute } from '@react-navigation/native';
import '@utils/i18n';
import { useTranslation } from 'react-i18next';
import { AuthContext } from '@context/AuthContext';
import axios from 'axios';
import { Ionicons } from '@expo/vector-icons';
import TechnicianCard from '@components/services/TechnicianCard';
import { BASE_URL, SUFFIX_TICKETS_URL, SUFFIX_USER_CLIENT_URL } from '@utils/config';
import { Rating } from 'react-native-ratings';
import FiltersModal from '@components/services/FiltersModal';
import { db } from '@config/Firebase';
import {
	setDoc,
	doc,
} from 'firebase/firestore';

const AvailableTechniciansScreen = ({ route, navigation }) => {
	const [techniciansList, setTechnicians] = useState([]);
	const [filterRating, setFilterRating] = useState(0);
	const [filterCountry, setFilterCountry] = useState(0);
	const [filterServices, setFilterServices] = useState(0);
	const [modalVisible, setModalVisible] = useState(false);
	const [filtersOn, setFiltersOn] = useState(false);
	const [page, setPage] = useState(1);
	const [totalPages, setTotalPages] = useState(1);
	const [pageChange, setPageChange] = useState(false);
	const [refresh, setRefresh] = useState(false);
	const [ticketId, setTicketId] = useState(route.params.ticketId);

	const { t } = useTranslation();
	const { userInfo, typeUserId } = useContext(AuthContext);

	/**
	 * It sends a POST request to the server, and if the response is successful, it creates a document in
	 * the database and navigates to the chat screen
	 * @param technicianId - the id of the technician that the user wants to chat with
	 */
	const goToChat = async (technicianId) => {
		const url = `${BASE_URL}/${SUFFIX_USER_CLIENT_URL}/${SUFFIX_TICKETS_URL}/startNegotiation`;

		await axios
			.post(
				url,
				{
					technical_id: technicianId,
					ticket_id: ticketId,
				},
				{ headers: { Authorization: `Bearer ${userInfo.data.access_token}` } }
			)
			.then((res) => {
				console.log(res.data);
				if (res.data.status) {
					setDoc(doc(db, 'chats', `${ticketId}`), {
						members: [userInfo.data.id, technicianId],
					}).then(() => {
						navigation.navigate('TicketChat', { ticketId: ticketId });
					});
				} else {
					console.log(res.data);
					console.log('error');
				}
			})
			.catch((error) => {
				console.log(error);
			});
	};

	useEffect(() => {
		makeRequest();
	}, []);

	useEffect(() => {
		if (refresh) {
			makeRequest();
			setRefresh(!refresh);
		}
	}, [refresh]);

	useEffect(() => {
		makeRequest();
	}, [filterRating, filterCountry, filterServices]);

	useEffect(() => {
		loadMore();
	}, [pageChange]);

	/**
	 * If the page is not equal to 1, then set the page to 1, set the data to an empty array, and set
	 * the refresh to true.
	 */
	const handleRefresh = () => {
		if (page !== 1) {
			setPage(1);
			setTechnicians([]);
			setRefresh(!refresh);
		} else {
			setTechnicians([]);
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
	 * If the number of services is greater than or equal to the filterServices value and the country_id
	 * is equal to the filterCountry value, then return the item.
	 */
	const applyFilters = () => {
		setFiltersOn(!filtersOn);
	};

	/**
	 * It makes a request to an API, then sets the state of the component with the response data.
	 */
	const makeRequest = async () => {
		const url = `${BASE_URL}/${SUFFIX_USER_CLIENT_URL}/${SUFFIX_TICKETS_URL}/getTechnicalsAvaliable`;

		await axios
			.get(url, {
				headers: { Authorization: `Bearer ${userInfo.data.access_token}` },
				params: { page: 1, n_services: filterServices, score: filterRating },
			})
			.then((res) => {
				let total = res.data.data.total / 10;
				setTotalPages(Math.ceil(total));
				setTechnicians([...res.data.data.data]);
			})
			.then(() => {});
	};

	/**
	 * It's a function that loads more technicians from the server.
	 */
	const loadMore = async () => {
		const url = `${BASE_URL}/${SUFFIX_USER_CLIENT_URL}/${SUFFIX_TICKETS_URL}/getTechnicalsAvaliable`;

		await axios
			.get(url, {
				headers: { Authorization: `Bearer ${userInfo.data.access_token}` },
				params: { page: page, n_services: filterServices, score: filterRating },
			})
			.then((res) => {
				let total = res.data.data.total / 10;
				setTotalPages(Math.ceil(total));
				setTechnicians([...techniciansList, ...res.data.data.data]);
			})
			.then(() => {});
	};

	/**
	 * When the user clicks the 'Clear Filters' button, the modal will close and the filters will be reset
	 * to their default values.
	 */
	const removeFilters = () => {
		setFilterCountry(0);
		setFilterRating(0);
		setFilterServices(0);
		setFiltersOn(false);
		setModalVisible(!modalVisible);
	};

	/**
	 * When the user clicks the submit button, the modal closes, the filters are applied, and the filters
	 * are set to on.
	 */
	const submitFilters = () => {
		setFiltersOn(true);
		setModalVisible(!modalVisible);
		applyFilters();
	};

	return (
		<>
			<FlatList
				w='100%'
				data={techniciansList}
				renderItem={({ item }) => {
					return (
						<TechnicianCard
							countryId={item.country_id}
							negotiationFailed={item.negotiationFailed}
							techId={item.id}
							name={item.name}
							surname={item.surname}
							nservices={item.amount}
							photo_url={item.profile_photo_path}
							score={item.score}
							onPressNegociate={goToChat}></TechnicianCard>
					);
				}}
				keyExtractor={(item) => item.id}
				refreshing={refresh}
				onRefresh={handleRefresh}
				onEndReached={handleLoadMore}
				onEndThreshold={1}></FlatList>
			<Flex alignContent={'center'} position={'absolute'} right={25} bottom={30}>
				<Button
					style={{ borderRadius: 50 }}
					onPress={() => {
						setModalVisible(!modalVisible);
					}}
					mt='2'
					bgColor={'dc.400'}
					height='50'
					width='50'
					zIndex={100}
					shadow={3}>
					<Icon
						as={Ionicons}
						name={Platform.OS === 'ios' ? 'ios-ellipsis-vertical' : 'ellipsis-vertical'}
						size='6'
						color={'light.100'}
					/>
				</Button>
			</Flex>
			<FiltersModal
				isVisible={modalVisible}
				filterRating={filterRating}
				filterCountry={filterCountry}
				setFilterCountry={setFilterCountry}
				setFilterRating={setFilterRating}
				setFilterServices={setFilterServices}
				submitFilters={submitFilters}
				removeFilters={removeFilters}
				setModalVisible={setModalVisible}
			/>
		</>
	);
};

export default AvailableTechniciansScreen;
