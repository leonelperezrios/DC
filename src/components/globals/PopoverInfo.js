import React, {useState} from 'react';
import {Box, Icon, Button, Modal, Center} from 'native-base';
import "@utils/i18n";
import {useTranslation} from "react-i18next";
import {Platform} from "react-native";
import {Ionicons} from "@expo/vector-icons";

const PopoverInfo = () => {

    const [showModal, setShowModal] = useState(false);

    const {t} = useTranslation();

    return (
        <Box>
            <Button style={{borderRadius: 50}} w={10}
                    m={0} p={1}
                    variant='Ghost'
                    bgColor='transparent'
                    onPress={() => setShowModal(true)}>
            <Icon
                as={Ionicons}
                name={Platform.OS === 'ios' ?
                    'ios-information-circle-sharp' :
                    'md-information-circle-sharp'}
                size="7"
                color={'lightText'}
            /></Button>
            <Modal isOpen={showModal} onClose={() => setShowModal(false)} _backdrop={{
                _dark: {
                    bg: "dc.700"
                },
                bg: "dc.700"
            }}>
                <Modal.Content maxWidth="350" maxH="212">
                    <Modal.CloseButton/>
                    <Modal.Header>{t('defaultFields')}</Modal.Header>
                    <Modal.Body>
                        {t('infoDefaultFields')}
                    </Modal.Body>
                </Modal.Content>
            </Modal>
        </Box>
    );
}

export default PopoverInfo;