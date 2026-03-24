import React, { useContext } from 'react';
import { AuthContext } from '@context/AuthContext';
import { Link, Center, Box, Text, Image } from 'native-base';
import '@utils/i18n';
import { useTranslation } from 'react-i18next';
import UserPicture from '@components/user/UserPicture';
import ButtonCustom from '@components/globals/ButtonCustom';
import ViewFatherComponent from '@components/globals/ViewFatherComponent';

const UserScreen = (props) => {
	const { userInfo, logout, isLoading } = useContext(AuthContext);

	const { navigation } = props;

	const { t } = useTranslation();

	const goToUpdateInfo = () => {
		navigation.navigate('UserUpdateInformation');
	};

	const goToUpdatePassword = () => {
		navigation.navigate('UserUpdatePassword');
	};

	const takePicture = async () => {
		/* let permissionResult = await ImagePicker.requestCameraPermissionsAsync();

		if (permissionResult.granted === false) {
			Alert.alert('For this to work app needs camera roll permissions...');
			return;
		}

		let cameraResult = await ImagePicker.launchCameraAsync({
			// ...
		});
		console.log(cameraResult);

		if (cameraResult.cancelled === true) {
			return;
		} */
	};

	return (
		<ViewFatherComponent padding={24}>
			<Center>
				<UserPicture
					username={userInfo.data.name}
					image={userInfo.data['profile_photo_url']}
					onPress={takePicture}
				/>
			</Center>
			<Center w='100%' mt='8' mb='20'>
				<Box w='100%' p={5} bg='gray.50' borderRadius='20'>
					<Link my={5} onPress={goToUpdateInfo}>
						<Text>{t('updateInformation')}</Text>
					</Link>
					<Link my={5} onPress={goToUpdatePassword}>
						<Text>{t('updatePassword')}</Text>
					</Link>
				</Box>
			</Center>
			<ButtonCustom handler={logout} title={t('logout')} loading={isLoading} />
		</ViewFatherComponent>
	);
};

export default UserScreen;
