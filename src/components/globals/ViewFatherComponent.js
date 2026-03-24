import React from 'react';
import { View} from 'native-base';

const ViewFatherComponent = ({children, padding}) => {
    return (
        <View w="100%" px={8} pt={padding} safeArea>
            {children}
        </View>
    )
}

export default ViewFatherComponent;

ViewFatherComponent.defaultProps = {
    padding: 12
}