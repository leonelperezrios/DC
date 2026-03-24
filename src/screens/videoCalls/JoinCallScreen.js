import React, {useContext, useEffect, useRef, useState} from 'react';
import {PermissionsAndroid, Platform, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {Center, Heading, Icon} from 'native-base'
import ScreenFatherComponent from "@components/services/ScreenFatherComponent";
import Spinner from "react-native-loading-spinner-overlay";
import {TwilioVideo, TwilioVideoLocalView, TwilioVideoParticipantView} from 'react-native-twilio-video-webrtc';
import {BASE_URL, SUFFIX_TICKETS_URL,} from "@utils/config";
import axios from "axios";
import {AuthContext} from "@context/AuthContext";
import ButtonCustom from "@components/globals/ButtonCustom";
import CustomFieldName from "@components/customInputs/CustomFieldName";
import {useRoute} from "@react-navigation/native";
import {FontAwesome, Ionicons, MaterialIcons} from "@expo/vector-icons";

export async function GetAllPermissions() {
    // it will ask the permission for user
    try {
        // if (Platform.OS === "android") {
        return await PermissionsAndroid.requestMultiple([
            PermissionsAndroid.PERMISSIONS.CAMERA,
            PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
            PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
        ]);
        // }
    } catch (err) {
        console.log(err);
    }
    return null;
}

export default function JoinCallScreen(props) {
    const [isLoading, setIsLoading] = useState(false);
    const [isAudioEnabled, setIsAudioEnabled] = useState(true);
    const [isVideoEnabled, setIsVideoEnabled] = useState(true);
    const [status, setStatus] = useState('disconnected');
    const [participants, setParticipants] = useState(new Map());
    const [videoTracks, setVideoTracks] = useState(new Map());
    const [token, setToken] = useState('');
    const [roomName, setRoomName] = useState('');
    const [roomSid, setRoomSid] = useState('');
    const twilioRef = useRef(null);

    const {userInfo} = useContext(AuthContext);
    const route = useRoute();

    const _onConnectButtonPress = () => {
        twilioRef.current.connect({accessToken: token, roomName: roomName});
        setStatus('connecting');
    }

    const _onEndButtonPress = () => {
        twilioRef.current.disconnect();
    };

    const _onMuteButtonPress = () => {
        twilioRef.current
            .setLocalAudioEnabled(!isAudioEnabled)
            .then(isEnabled => setIsAudioEnabled(isEnabled));
    };

    const _onFlipButtonPress = () => {
        twilioRef.current.flipCamera();
    };

    const _onRoomDidConnect = ({roomName, error}) => {
        console.log('onRoomDidConnect: ', roomName);

        setStatus('connected');
    };

    const _onRoomDidDisconnect = ({roomName, error}) => {
        console.log('[Disconnect]ERROR: ', error);

        setStatus('disconnected');
    };

    const _onRoomDidFailToConnect = error => {
        console.log('[FailToConnect]ERROR: ', error);

        setStatus('disconnected');
    };

    const _onParticipantAddedVideoTrack = ({participant, track}) => {
        console.log('onParticipantAddedVideoTrack: ', participant, track);

        setVideoTracks(
            new Map([
                ...videoTracks,
                [
                    track.trackSid,
                    {participantSid: participant.sid, videoTrackSid: track.trackSid},
                ],
            ]),
        );
    };

    const _onParticipantRemovedVideoTrack = ({participant, track}) => {
        console.log('onParticipantRemovedVideoTrack: ', participant, track);

        const videoTracksLocal = videoTracks;
        videoTracksLocal.delete(track.trackSid);

        setVideoTracks(videoTracksLocal);
    };

    const _requestAudioPermission = () => {
        return PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
            {
                title: "Need permission to access microphone",
                message:
                    "To run this demo we need permission to access your microphone",
                buttonNegative: "Cancel",
                buttonPositive: "OK",
            }
        );
    };

    const _requestCameraPermission = () => {
        return PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.CAMERA, {
            title: "Need permission to access camera",
            message: "To run this demo we need permission to access your camera",
            buttonNegative: "Cancel",
            buttonPositive: "OK",
        });
    };

    const getVideoCredentials = async (id) => {
        setIsLoading(true);
        await axios
            .get(`${BASE_URL}/${SUFFIX_TICKETS_URL}/joinCall?call_id=${id}`,
                {
                    headers: {
                        'Authorization': `Bearer ${userInfo.data.access_token}`
                    }
                })
            .then((response) => {
                // console.log("response", response.data.data.token);
                console.log("response", response.data.data);
                setToken(response.data.data.token);
                setRoomName(response.data.data.room);
                setRoomSid(response.data.data.unique_name);
                setIsLoading(false);
            })
            .catch((error) => {
                console.log("error join call", error);
                setIsLoading(false);
            });
    }

    useEffect(() => {
        GetAllPermissions();
        getVideoCredentials(route.params.data.id);
    }, []);

    return (
        <View style={styles.container}>
            {
                status === 'disconnected' &&
                <ScreenFatherComponent>
                    <Center>
                        {
                            isLoading ?
                                <Spinner
                                    visible={isLoading}
                                /> : null
                        }
                        <View>
                            <Heading styles={styles.welcome} mt={5} color='lightText'>
                                Session meeting DC Support
                            </Heading>
                            <CustomFieldName
                                label={"Room Name"}
                                placeholder={"Room Name"}
                                value={roomName}
                                name={"roomName"}
                                editable={false}
                            />
                            <CustomFieldName
                                label={"Token"}
                                placeholder={"Token"}
                                value={token}
                                name={"token"}
                                editable={false}
                            />
                            <ButtonCustom
                                title={"Connect"}
                                handler={_onConnectButtonPress}
                            />
                        </View>
                    </Center>
                </ScreenFatherComponent>
            }

            {
                (status === 'connected' || status === 'connecting') &&
                <View style={styles.callContainer}>
                    {
                        status === 'connected' &&
                        <View style={styles.remoteGrid}>
                            {
                                Array.from(videoTracks, ([trackSid, trackIdentifier]) => {
                                    return (
                                        <TwilioVideoParticipantView
                                            style={styles.remoteVideo}
                                            key={trackSid}
                                            trackIdentifier={trackIdentifier}
                                        />
                                    )
                                })
                            }
                        </View>
                    }
                    <View
                        style={styles.optionsContainer}>
                        <TouchableOpacity
                            style={styles.optionButtonRed}
                            onPress={_onEndButtonPress}>
                            <Text style={{fontSize: 12}}>
                                <Icon
                                    as={MaterialIcons}
                                    name={'call-end'}
                                    size={8}
                                    color={'white'}
                                />
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.optionButton}
                            onPress={_onMuteButtonPress}>
                            <Text style={{fontSize: 12}}>
                                {isAudioEnabled ? <Icon
                                    as={FontAwesome}
                                    name={'microphone'}
                                    size={6}
                                    color={'white'}
                                /> : <Icon
                                    as={FontAwesome}
                                    name={'microphone-slash'}
                                    size={6}
                                    color={'white'}
                                />}
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.optionButton}
                            onPress={_onFlipButtonPress}>
                            <Text style={{fontSize: 12}}>
                                <Icon
                                    as={Ionicons}
                                    name={Platform.OS === 'ios' ? `ios-camera-reverse` : `md-camera-reverse`}
                                    size={8}
                                    color={'white'}
                                />
                            </Text>
                        </TouchableOpacity>
                        <TwilioVideoLocalView
                            enabled={true}
                            style={styles.localVideo}
                        />
                    </View>
                </View>
            }

            <TwilioVideo
                ref={twilioRef}
                onRoomDidConnect={_onRoomDidConnect}
                onRoomDidDisconnect={_onRoomDidDisconnect}
                onRoomDidFailToConnect={_onRoomDidFailToConnect}
                onParticipantAddedVideoTrack={_onParticipantAddedVideoTrack}
                onParticipantRemovedVideoTrack={_onParticipantRemovedVideoTrack}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "white",
    },
    callContainer: {
        flex: 1,
        position: "absolute",
        bottom: 0,
        top: 0,
        left: 0,
        right: 0,
    },
    welcome: {
        fontSize: 30,
        textAlign: "center",
        paddingTop: 40,
    },
    input: {
        height: 50,
        borderWidth: 1,
        marginRight: 70,
        marginLeft: 70,
        marginTop: 50,
        textAlign: "center",
        backgroundColor: "white",
    },
    button: {
        marginTop: 100,
    },
    localVideo: {
        flex: 1,
        width: 150,
        height: 250,
        position: "absolute",
        right: 10,
        bottom: 10,
    },
    remoteGrid: {
        flex: 1,
        flexDirection: "row",
        flexWrap: "wrap",
    },
    remoteVideo: {
        // marginTop: 20,
        // marginLeft: 10,
        // marginRight: 10,
        width: 412,
        height: 550,
    },
    optionsContainer: {
        position: "absolute",
        left: 0,
        bottom: 0,
        right: 0,
        height: 100,
        backgroundColor: "transparent",
        flexDirection: "row",
        alignItems: "center",
    },
    optionButton: {
        width: 60,
        height: 60,
        marginLeft: 10,
        marginRight: 10,
        borderRadius: 100 / 2,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#08204e",
    },
    optionButtonRed: {
        backgroundColor: "#eb5353",
        width: 60,
        height: 60,
        marginLeft: 10,
        marginRight: 10,
        borderRadius: 100 / 2,
        justifyContent: "center",
        alignItems: "center",
    },
});