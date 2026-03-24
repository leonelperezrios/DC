import React, {useContext} from 'react';
import DrawerNavigator from "@navigation/NavigationDrawer";
import {LoginStackNavigator} from "@navigation/NavigationStack";
import {AuthContext} from "@context/AuthContext";

const NavigationAuth = () => {

    const {userInfo} = useContext(AuthContext);

    if (userInfo.status === true) {
        return <DrawerNavigator/>
    }
    
    return <LoginStackNavigator/>
}

export default NavigationAuth;