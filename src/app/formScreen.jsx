// Create screen: local form state from useForm, submitted through the collection
// mutator on context. Copy this file as the starting point for any input screen.

import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Keyboard, KeyboardAvoidingView, Platform, StyleSheet, TextInput, TouchableWithoutFeedback, View } from "react-native";
import { ButtonPattern, Label, Row, Screen } from "../components";
import { colours, radius, spacing } from "../constants/theme";
import { useAppContext } from "../context/AppContext";
import { useForm } from "../hooks/useForm";

export default function FormScreen () {

    const router = useRouter();

    // mutator from context, field state kept local to this screen
    const { addItem } = useAppContext();
    const { values, setField, reset, isEmpty } = useForm({ title: "", description: "" });

    // cosmetic only - highlights the text box that currently has focus
    const [focused, setFocused] = useState(null);

    const handleSave = () => {
        if (isEmpty) {
            Alert.alert("Missing details", "Fill in every field before saving.");
            return;
        }

        addItem(values);
        reset();
        Alert.alert("Saved");
    };

    return(
        <Screen>
            <TouchableWithoutFeedback // dismiss keyboard when tapping outside of it
                onPress={Keyboard.dismiss}>

                <KeyboardAvoidingView // adjust view to avoid the keyboard
                    style={styles.content}
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    keyboardVerticalOffset={120}>

                    <Label text="Title"/>

                    <TextInput
                        style={[styles.textBox, focused === 'title' && styles.highlight]}
                        placeholder="Enter title.."
                        placeholderTextColor={colours.textMuted}
                        onFocus={() => setFocused('title')}
                        onBlur={() => setFocused(null)}
                        value={values.title}
                        onChangeText={(text) => setField('title', text)}
                        />

                    <Label text="Description"/>

                    <TextInput
                        style={[styles.textBox, focused === 'description' && styles.highlight]}
                        placeholder="Enter description.."
                        placeholderTextColor={colours.textMuted}
                        onFocus={() => setFocused('description')}
                        onBlur={() => setFocused(null)}
                        multiline
                        numberOfLines={10}
                        textAlignVertical="top"
                        value={values.description}
                        onChangeText={(text) => setField('description', text)}
                        />

                    <View style={styles.flex}/>

                    <Row style={styles.buttons}>

                        <ButtonPattern
                            text="Back"
                            onPress={() => router.back()} // leave without saving
                            icon="arrow-back"
                            />

                        <ButtonPattern
                            text="Save"
                            onPress={handleSave}
                            icon="add-circle"
                            />
                    </Row>
                </KeyboardAvoidingView>
            </TouchableWithoutFeedback>
        </Screen>
    );
};

const styles = StyleSheet.create({
    flex: {
        flex: 1,
    },
    content: {
        flex: 1,
        paddingVertical: spacing.p8,
        paddingHorizontal: spacing.p32,
        gap: spacing.p8,
    },
    textBox: {
        borderWidth: 1,
        borderColor: colours.border,
        borderRadius: radius.r6,
        padding: spacing.p4,
        paddingHorizontal: spacing.p8,
    },
    buttons: {
        justifyContent: 'space-evenly',
        gap: spacing.p16,
    },
    highlight: {
        borderWidth: 2,
        borderColor: colours.accentBlue,
        margin: -1,
    }
});
