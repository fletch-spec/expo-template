// This component is used to create a button with an icon and text

import { StyleSheet, View } from "react-native";
import { colours, spacing } from "../constants/theme";
import { Button, Icon, Label } from "./ui";

export function ButtonPattern ({text, onPress, icon, style}) {
    return(
        <View style={[styles.padding, style]}>
            <Button onPress={onPress} style={styles.button}>
                <Icon name={icon} style={[styles.icon, styles.colour]}/>
                <Label text={text} style={styles.colour}/>
            </Button>
        </View>
    );
};

const styles = StyleSheet.create({
    padding:{
        paddingBottom: spacing.p16,
        backgroundColor: 'transparent',
    },
    button: {
        alignSelf: 'center',
        flexDirection: 'row',
        gap: spacing.p8,
        padding: spacing.p8
    },
    icon: {
        fontSize: 24,
        fontWeight: "400",
        color: colours.text
    },
    colour: {
        color: colours.accentBlue,
    }
});
