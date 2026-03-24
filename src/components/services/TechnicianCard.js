import React, { useEffect, useState, useContext } from 'react';
import '@utils/i18n';
import { useTranslation } from 'react-i18next';
import { AuthContext } from '@context/AuthContext';
import { Container, Box, Image, Text, Icon, Badge, Button } from 'native-base';
import { Ionicons } from '@expo/vector-icons';
import { Rating } from 'react-native-ratings';

const TechnicianCard = ({
	name,
	surname,
	nservices,
	photo_url,
	score,
	onPressNegociate,
	techId,
	negotiationFailed,
	countryId,
}) => {
	const { t } = useTranslation();

	const uri =
		countryId === 47
			? 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Flag_of_Colombia.svg/2560px-Flag_of_Colombia.svg.png'
			: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Flag_of_the_United_States.svg/1280px-Flag_of_the_United_States.svg.png';

	return (
		<>
			<Box w='90%' my='2' mx='5' bg='light.100' shadow={4} p={8} borderRadius={20}>
				<Container flexDirection={'row'}>
					<Image
						source={{
							uri: `${'https://learn.microsoft.com/answers/storage/attachments/209536-360-f-364211147-1qglvxv1tcq0ohz3fawufrtonzz8nq3e.jpg'}`,
						}}
						alt='prohoto'
						size={12}
						borderRadius={50}
					/>
					<Container ml={4}>
						<Text color={'black'} fontSize={20}>
							{`${name} ${surname}`}
						</Text>
						<Text fontStyle={'italic'} color={'grey'}>
							Mecánico Automotriz
						</Text>
						<Text>{`${nservices} Servicios`}</Text>
					</Container>

					<Container
						flexDirection={'row'}
						position={'absolute'}
						right={-60}
						top={1}
						justifyContent={'center'}>
						<Rating imageSize={20} tintColor={'#f5f5f4'} readonly={true} startingValue={score} />
					</Container>
				</Container>
				<Text position={'absolute'} right={70} top={4}>
					{score}
				</Text>
				<Badge
					position={'absolute'}
					top={20}
					left={6}
					borderRadius={20}
					w={16}
					h={6}
					justifyContent={'center'}
					bg={'amber.400'}>
					<Text justifyContent={'center'} color='lightText' fontSize={'xs'} fontWeight={'bold'}>
						{t('techStatusAus')}
					</Text>
				</Badge>
				<Button
					w={'30%'}
					borderRadius={20}
					bgColor={'dc.400'}
					position={'absolute'}
					right={7}
					onPress={() => onPressNegociate(techId)}
					bottom={6}>
					{t('negotiate')}
				</Button>
				<Image
					position={'absolute'}
					right={'1/6'}
					bottom={'2/3'}
					width={12}
					height={7}
					source={{
						uri: uri,
					}}
					alt='CountryFlag'
				/>

				<Container flexDirection={'row'} mt={7}>
					<Text color={'grey'}>
						{negotiationFailed ? t('negotiationFailed') : t('negotiationAvailable')}
					</Text>
				</Container>
			</Box>
		</>
	);
};

export default TechnicianCard;
