import React from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import { ICON_TYPES, TCON_TYPES } from '../../constants/IconTypes';

export default function Icon({
    type = "ionicons",
    name = "cog-outline",
    size = 18,
    color = "black",
}) {
    const IconComponent = ICON_TYPES[type];

    if(!IconComponent){
        console.warn(`Invalid icon type: ${type}`);
        return null;
    }

    return (
        <IconComponent name={name} size={size} color={color} />
    );
}