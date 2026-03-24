import React from 'react';
import {ScrollView} from 'native-base';

const ScrollViewFatherComponent = ({children, padding}) => {
    return (
        <ScrollView
            showsVerticalScrollIndicator ={false}
            showsHorizontalScrollIndicator={false}
            w='100%'
            pt={padding}
            px={8}
            safeArea>
            {children}
        </ScrollView>
    )
}

export default ScrollViewFatherComponent;

ScrollViewFatherComponent.defaultProps = {
    padding: 0,
}