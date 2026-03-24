import React, { useState } from 'react';
import { Box, Center, Heading, Image, Button } from 'native-base';

const UserPicture = ({ image, username, onPress }) => {
	return (
		<Center my={5}>
			<Button
				bgColor={'dc.400'}
				borderRadius={100}
				size={20}
				onPress={() => {
					onPress();
				}}>
				<Image
					size={16}
					borderRadius={100}
					source={{
						uri: 'https://t4.ftcdn.net/jpg/03/64/21/11/360_F_364211147_1qgLVxv1Tcq0Ohz3FawUfrtONzz8nq3e.jpg',
					}}
					alt='Profile'
				/>
			</Button>
			<Heading mt={2}>{username}</Heading>
		</Center>
	);
};

export default UserPicture;
