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
import { Rating } from 'react-native-ratings';
import React, { useContext, useEffect, useState } from 'react';
import '@utils/i18n';
import { useTranslation } from 'react-i18next';
import { AuthContext } from '@context/AuthContext';
import { Ionicons } from '@expo/vector-icons';

const FiltersModal = ({
	isVisible,
	filterRating,
	filterCountry,
	setFilterCountry,
	setFilterRating,
	setFilterServices,
	removeFilters,
	submitFilters,
	setModalVisible,
}) => {
	const [buttonArrayV, setButtonArrayV] = useState([false, false, false, false]);
	const [buttonArray, setButtonArray] = useState([0, 100, 300, 500]);

	const swapVisibilities = (index) => {
		let newArray = buttonArray.map(() => {
			return false;
		});
		newArray[index] = !buttonArrayV[index];
		setButtonArrayV(newArray);
	};

	return (
		<>
			<Modal isOpen={isVisible}>
				<Container
					bgColor={'light.100'}
					w={'90%'}
					h={'60%'}
					borderRadius={20}
					alignItems={'center'}>
					<Text mt={7} fontSize={20} fontWeight={'bold'}>
						Filtros
					</Text>
					<Text mt={7}>Cantidad de servicios</Text>
					<Container flexDirection={'row'} mt={3}>
						{buttonArray.map((item, index) => {
							let current = buttonArrayV[index];
							return (
								<Button
									ml={1}
									key={index}
									onPress={() => {
										setFilterServices(item);
										swapVisibilities(index);
									}}
									variant={'solid'}
									borderColor={'dc.400'}
									borderWidth={1}
									bgColor={current ? 'dc.400' : 'light.100'}
									w={'22%'}>
									<Text color={current ? 'light.100' : 'dc.400'}>{`${item}+`}</Text>
								</Button>
							);
						})}
					</Container>
					<Text mt={4}>Puntaje</Text>
					<Container mt={3} alignItems={'center'}>
						<Rating
							type={'custom'}
							ratingColor={'white'}
							ratingBackgroundColor={'#f1c40f'}
							tintColor={'#f5f5f4'}
							imageSize={50}
							jumpValue={0.1}
							fractions={1}
							onFinishRating={(number) => {
								setFilterRating(number);
							}}
						/>
						<Text fontWeight={'bold'} fontSize={18}>
							{filterRating}+
						</Text>
					</Container>
					<Text mt={4}>País</Text>
					<Container mt={3}>
						<Select
							w={'100%'}
							borderRadius={20}
							borderColor={'dc.400'}
							selectedValue={filterCountry}
							placeholder={'Select a country'}
							onValueChange={(value) => {
								setFilterCountry(value);
							}}>
							<Select.Item value={47} label={'Colombia'} />
							<Select.Item value={23} label={'Estados Unidos'} />
						</Select>
					</Container>
					<Container flexDirection={'row'}>
						<Button
							mt={20}
							bgColor={'dc.400'}
							w={'40%'}
							borderRadius={20}
							onPress={() => {
								submitFilters();
							}}>
							Aplicar
						</Button>
						<Button
							ml={5}
							mt={20}
							bgColor={'dc.400'}
							w={'40%'}
							borderRadius={20}
							onPress={() => {
								removeFilters();
								setButtonArrayV(
									buttonArrayV.map(() => {
										return false;
									})
								);
							}}>
							Quitar Filtros
						</Button>
					</Container>
					<Button
						position={'absolute'}
						right={'1'}
						top={'1'}
						variant={'ghost'}
						onPress={() => {
							setModalVisible(!isVisible);
						}}
						borderRadius={50}>
						<Icon
							as={Ionicons}
							name={Platform.OS === 'ios' ? 'ios-close' : 'close'}
							size='6'
							color={'grey'}
						/>
					</Button>
				</Container>
			</Modal>
		</>
	);
};

export default FiltersModal;
