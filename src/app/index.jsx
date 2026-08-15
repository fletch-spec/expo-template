// List screen: reads the collection from context and renders one card per record.

import { useRouter } from "expo-router";
import { FlatList, StyleSheet, View } from "react-native";
import { ButtonPattern, Label, ListItem, Screen } from "../components";
import { spacing } from "../constants/theme";
import { useAppContext } from '../context/AppContext';

export default function IndexScreen () {

    // state provided by app/_layout.jsx
    const { items, removeItem } = useAppContext();

    const router = useRouter();

    return (
        <Screen>

            <Label text="Items" center/>

            <FlatList
                data={ items }
                keyExtractor={ (item) => item.id } // unique key for each row
                renderItem={ ({ item }) => (
                    <ListItem
                        item={ item }
                        onDelete={ () => removeItem(item.id) }/>
                ) }
                style={ styles.list }
                ItemSeparatorComponent={ () => <View style={ styles.seperator }/> }
                contentContainerStyle={ styles.containerPadding }
                />

            <ButtonPattern
                text="Add New "
                onPress={ () => router.push('/formScreen') } // navigate to the create screen
                icon="add-circle"
                style={ styles.button }
                />
        </Screen>
    );
};

const styles = StyleSheet.create({
    list: {
        flex: 1,
        paddingHorizontal: spacing.p32,
        padding: spacing.p16
    },
    containerPadding: {
        paddingBottom: spacing.p32,
    },
    seperator: {
        height:spacing.p16
    },
    button: {
        backgroundColor: 'transparent',
    },
});
