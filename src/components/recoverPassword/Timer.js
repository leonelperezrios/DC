import React, {useRef, useState, useEffect, useContext} from 'react';
import {Center, Text, Link, Flex} from 'native-base';
import {AppState} from "react-native";
import {useTranslation} from "react-i18next";
import {AuthContext} from "@context/AuthContext";

const Timer = ({requestApi, helper}) => {

    const appState = useRef(AppState.currentState);
    const [appStateStatus, setAppStateStatus] = useState(appState.current);

    const Ref = useRef(null);

    const {requestCodeRecover, dataExpiration} = useContext(AuthContext);

    const {t} = useTranslation();

    const [timer, setTimer] = useState('00:00');

    const getTimeRemaining = (e) => {
        const total = Date.parse(e) - Date.parse(new Date());
        const seconds = Math.floor((total / 1000) % 60);
        const minutes = Math.floor((total / 1000 / 60) % 60);

        return {
            total, minutes, seconds
        }
    }


    const startTimer = (e) => {
        let {total, minutes, seconds} = getTimeRemaining(e);
        if (total >= 0) {
            setTimer(
                (minutes > 9 ? minutes : '0' + minutes) + ':'
                + (seconds > 9 ? seconds : '0' + seconds)
            )
        }
    }

    const clearTimer = (e) => {
        setTimer('02:00');

        if (Ref.current) clearInterval(Ref.current);
        Ref.current = setInterval(() => {
            startTimer(e);
        }, 1000);
    }

    const getDeadTime = () => {
        let deadTime = dataExpiration.data.time_expiration * 60;

        let finalDate = new Date();
        finalDate.setSeconds(finalDate.getSeconds() + deadTime);
        return finalDate;
    }

    useEffect(() => {
        clearTimer(getDeadTime());
    }, []);

    const onClickReset = () => {
        helper(-1);
        requestCodeRecover(requestApi);
        clearTimer(getDeadTime())
    }

    useEffect(() => {
        const subscription = AppState.addEventListener('change', (nextAppState) => {
            if (appStateStatus === 'background' && nextAppState === 'active') {
                console.log('App has come to the foreground!');
            }
            appState.current = nextAppState;
            setAppStateStatus(appState.current);
            console.log("AppState", appState.current);
        });
        return () => {
            subscription.remove();
        }
    });

    return (
        <Center>
            <Flex direction='row' alignItems='center' justifyContent='space-between'>
                <Text>{timer} </Text>
                {
                    timer === '00:00' ?
                        <Link _text={{ color: 'dc.400'}} onPress={onClickReset}>
                            {t('sendNewCode')}
                        </Link> : ''
                }
            </Flex>
        </Center>
    )
}

export default Timer;