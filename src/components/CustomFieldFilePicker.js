import React, { useState } from 'react';
import { Stack, FormControl, Button, Input, Text } from 'native-base';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import { useTranslation } from 'react-i18next';

const CustomFieldFilePicker = ({ label, name, formik, value, required }) => {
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
					console.log(data);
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
					<Text color='lightText' fontWeight='bold'>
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
							bgColor={'dc.700'}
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
