// Root layout: owns the app-wide state and declares the navigation stack.
//
// Expo Router maps every file in src/app to a route. To add a screen, drop a
// new file in this folder and register it below with <Stack.Screen name="..."/>
// (the name is the filename without its extension).

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import exampleData from '../assets/example_data.json';
import { colours } from '../constants/theme';
import { AppContext } from '../context/AppContext';
import { useCollection } from '../hooks/useCollection';

export default function RootLayout() {

    // single source of truth, handed to every screen through context
    const collection = useCollection({
        storageKey: 'items',
        initialData: exampleData.items,
    });

    return (
        <AppContext.Provider value={collection}>

            <StatusBar // set status bar icons to dark
                style="dark"/>
            <Stack screenOptions={styles.stack}>

                <Stack.Screen // list screen
                    name='index'
                    options={{ title: 'Home' }}/>

                <Stack.Screen // create screen
                    name='formScreen'
                    options={{ title: 'Add New' }}/>
            </Stack>
        </AppContext.Provider>
    );
};

const styles = StyleSheet.create({
    stack: {
        headerShown: true,
        headerStyle: { backgroundColor: colours.header },
        headerTintColor: colours.text,
        headerTitleAlign: 'center',
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colours.bg },
    }
});
