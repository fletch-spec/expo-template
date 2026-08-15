// This file contains reusable UI components that are used across the app.

import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colours, radius, spacing, typography } from "../constants/theme";

// Basic UI components

// Icon component that uses Ionicons
export function Icon ({name, style}) {
    return(
        <Ionicons name={name} style={[styles.align, style]}/>
    );
};

// Label component for displaying text
export function Label ({text, center, style}) {
    return(
        <Text style={[typography.h1, center && styles.align, style]}>
            {text}
        </Text>
    );
};

// Divider component for separating content
export function Divider () {
    return(
        <View style={styles.divider}/>
    );
};

// Button component that can be pressed
export function Button ({ onPress, children, style }) {
    return (
        <TouchableOpacity
            style={[styles.button, style]}
            activeOpacity={0.7}
            onPress={onPress}>
                {children}
        </TouchableOpacity>
    );
};

// Layout components

// Row component for arranging children in horizontally
export function Row ({children, style}) {
    return (
    <View style={[styles.flexRow, style]}>
            {children}
        </View>
    );
};

// Card component for displaying content borders
export function Card ({children, rounded = false, style}) {
    return(
        <View style={[styles.border, rounded && styles.rounded]}>
            <View style={[styles.content, style]}>
                {children}
            </View>
        </View>
    );
};

// Screen component to wrap content
export function Screen ({children}) {
    return(
        <View style={styles.flex1}>
            <Divider/>
            <SafeAreaView style={styles.flex1}>
                {children}
            </SafeAreaView>
        </View>
    );
};

const styles = StyleSheet.create({
    flex1: {
        flex: 1
    },
    align: {
        alignSelf: 'center'
    },
    flexRow: {
        flexDirection:'row'
    } ,
    rounded: {
        borderRadius: radius.r8
    },
    button: {
        justifyContent: 'center'
    },
    divider: {
        height: 1,
        backgroundColor:colours.border
    },
    content: {
        flex: 1,
        paddingHorizontal: spacing.p16,
        paddingVertical: spacing.p8,
        overflow: 'visible'
    },
    border: {
        borderRadius: radius.inf,
        borderColor: colours.border,
        borderWidth: 1,
        overflow: 'visible'
    },
});
