import React from 'react';
import {Center, Text, View} from 'native-base';
import {Collapse, CollapseHeader, CollapseBody} from "accordion-collapse-react-native";

const AccordionList = () => {
    return (
        <Center w='100%'>
            <View w='100%' maxW='320' bg='white'>
                <Collapse>
                    <CollapseHeader>
                        <Text>Collapse 1</Text>
                    </CollapseHeader>
                    <CollapseBody>
                        <Text>Collapse 1 Content</Text>
                    </CollapseBody>
                </Collapse>
                <Collapse>
                    <CollapseHeader>
                        <Text>Collapse 2</Text>
                    </CollapseHeader>
                    <CollapseBody>
                        <Text>Collapse 2 Content</Text>
                    </CollapseBody>
                </Collapse>
            </View>
        </Center>
    )
}

export default AccordionList;