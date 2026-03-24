import React, { useState, useEffect } from 'react'
import { Box, Button } from "native-base";
import { ActivityIndicator, StyleSheet } from "react-native";
export default function ButtonCustom({ handler, title, bg, loading }) {
    
    const [color, setColor] = useState('#2C42FA');
    const styles = StyleSheet.create({
        borderRadius: 50,
    });

    useEffect(() => {
        const id = setInterval(() => {
            setColor((color) => color === '#2C42FA' ? '#B82CFA' : '#2C42FA');
        }, 500);
        return () => clearInterval(id);
    }, []);

    return (
        <Box>
            <Button style={styles} disabled={loading} onPress={handler} mt="2" bgColor={bg === 1 ? 'dc.400' : 'bg.400'} height='50' color='light.100'>
                <Box>
                    {loading ? <ActivityIndicator size='large' color='white' /> : title}
                </Box>
            </Button>
        </Box>
    )
}


ButtonCustom.defaultProps = {
    bg: 1,
}