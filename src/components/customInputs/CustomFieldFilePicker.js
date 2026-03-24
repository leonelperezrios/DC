import React, { useState } from 'react';
import { Stack, FormControl, Button, Input, Text, Image } from 'native-base';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import { useTranslation } from 'react-i18next';
import COL from '@assets/icon/COL.png';
import USA from '@assets/icon/USA.png';

const CustomFieldFilePicker = ({ label, name, formik, value, required, country }) => {
	const [file, setFile] = useState(null);
	const [base64File, setBase64] = useState(null);
	const { t } = useTranslation();

	const handleChooseDocument = () => {
		DocumentPicker.getDocumentAsync({
			base64: true,
			type: ['application/pdf'],
			copyToCacheDirectory: true,
			multiple: false,
		})
			.then((data) => {
				if (data.type === 'success') {
					let mimeType = data.mimeType;
					FileSystem.readAsStringAsync(data.uri, {
						encoding: FileSystem.EncodingType.Base64,
					}).then((data) => {
						setBase64(`data:${mimeType};base64,${data}`);						
					});
					setFile(data);
				}
			})
			.then(() => {
				formik.setFieldValue(name, base64File);
			});
	};

	return (
		<Stack>
			<FormControl>
				<FormControl.Label my={4}>
					{
						country !== undefined ?
							<Image marginRight={1} w='10' h='7' source={country === 47 ? COL : USA} alt="DC Potential logo" />
							: null
					}
					<Text fontWeight='bold'>
						{`${label} `}
						{(required === true || required === 1) && (
							<Text ml={2} color='danger.400'>
								(*)
							</Text>
						)}
					</Text>
				</FormControl.Label>
				<Input
					variant='rounded'
					borderColor='dc.400'
					color='lightText'
					selectionColor='dc.400'
					placeholder={`${t('filePlaceholder')}`}
					editable={false}
					value={value}
					InputRightElement={
						<Button
							ml={1}
							mr={1}
							bgColor={'dc.400'}
							color={'lightText'}
							roundedLeft={'md'}
							roundedRight={50}
							onPress={() => {
								handleChooseDocument();
							}}>
							{`${t('select')}`}
						</Button>
					}>
					{file ? `${file.name}` : ''}
				</Input>
			</FormControl>
		</Stack>
	);
};

export default CustomFieldFilePicker;
