import { Input } from 'native-base';

const ChatModal = ({ chatModal }) => {
	return (
		<>
			<Modal
				transparent={true}
				animationType='slide'
				onRequestClose={() => null}
				visible={chatModal}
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
						<Text fontSize='30' fontWeight='bold' mt='10' mb={7} w={'40%'}>
							{`Escribe tu Contraoferta`}
						</Text>
						<Input w={'50%'} borderRadius={10}></Input>
						<Flex flexDirection={'row'} justify={'space-around'} w={'90%'} h={'15%'}>
							<Button
								borderRadius={50}
								bgColor={'light.100'}
								borderColor={'dc.400'}
								w={'35%'}
								shadow={'2'}
								variant={'outline'}
								onPress={() => {}}>
								<Text fontWeight={'bold'} color={'dc.400'}>
									{`Contraofertar`}
								</Text>
							</Button>
						</Flex>
					</View>
				</View>
			</Modal>
		</>
	);
};

export default ChatModal;
