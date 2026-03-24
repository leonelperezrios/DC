import React, { useContext } from 'react';
import { Center, Heading, ScrollView } from 'native-base';
import { ImageBackground } from 'react-native';
import { useRoute } from '@react-navigation/native';
import CreateTicketForm from '@components/services/CreateTicketForm';
import '@utils/i18n';
import { useTranslation } from 'react-i18next';
import { AuthContext } from '@context/AuthContext';
import CreateTicket from '@components/services/CreateTicket';

const CreateTicketScreen = (props) => {
	const route = useRoute();
	const { navigation } = props;
	const { t } = useTranslation();

	const { userInfo } = useContext(AuthContext);

	const resetScreen = () => {
		if (userInfo.data.typeU_id === 1) {
			navigation.navigate('ListTickets', {
				client_id: route.params.client_id,
				attendant: route.params.attendant,
				name: route.params.name,
			});
		} else {
			navigation.navigate('ListTickets');
		}
	};

	return (
		<Center bg={'light.100'} w='100%' h={'100%'}>
			<Center w='100%' pt={5}>
				<ScrollView w='100%' paddingX={'12'} h='full'>
					<Center>
						<Heading color='bg.400'>{t('services.create')}</Heading>
					</Center>
					<CreateTicket reset={resetScreen} nav={navigation} />
				</ScrollView>
			</Center>
		</Center>
	);
};

export default CreateTicketScreen;
