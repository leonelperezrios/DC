import React, { useState, useEffect } from 'react';
import { FormControl, Stack, Select, Text } from 'native-base';
import '@utils/i18n';
import { useTranslation } from 'react-i18next';

const CustomFieldSelect = ({
	label,
	options,
	value,
	formik,
	name,
	country,
	id,
	required,
	editable,
	utility,
}) => {
	const [selectedValue, setSelectedValue] = useState(value);

	const { t } = useTranslation();

	const all = [
		{
			id: 0,
			name: t('applyForAll'),
		},
	];

	if (country) {
		options = all.concat(options);
	} else {
		if (typeof options === 'object') {
			options = Object.keys(options).map((key) => {
				return options[key];
			});
		}
	}

	return (
		<Stack>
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
			<Select
				borderRadius={50}
				borderColor='dc.400'
				color='lightText'
				selectionColor='dc.400'
				defaultValue={selectedValue}
				selectedValue={selectedValue}
				placeholder={t('selectOption')}
				isDisabled={editable}
				onValueChange={(itemValue, itemIndex) => {
					formik.setFieldValue(name, itemValue);
					setSelectedValue(itemValue);
					if (name === 'department' || name.includes('subDepartment')) {
						id(itemValue);
						let level = name.split('-')[1] !== undefined ? parseInt(name.split('-')[1]) : 1;
						if (utility) utility(itemValue, level);
					}
				}}>
				{options.map((item, index) => {
					return (
						<Select.Item
							key={index}
							label={item?.name || item?.text || item?.option || ''}
							value={item?.id || item?.value}
						/>
					);
				})}
			</Select>
		</Stack>
	);
};

CustomFieldSelect.defaultProps = {
	country: false,
	editable: false,
};

export default CustomFieldSelect;
