// Expandable card row: collapsed it shows a title, expanded it reveals the body
// text (scrollable, with a fade when it overflows) and an action row.
//
// It takes everything through props so it stays reusable - the screen decides
// where the data and the callbacks come from.
//
// Usage:
//   <ListItem item={item} onDelete={() => removeItem(item.id)} actions={<Button.../>}/>

import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { colours, spacing } from "../constants/theme";
import { Button, Card, Icon, Row } from "./ui";

const MAX_HEIGHT = 300; // cap on the body text before it starts scrolling

export function ListItem ({ item, onDelete, actions }) {

    const [isExpanded, setExpanded] = useState(false);
    const [contentHeight, setHeight] = useState(0);

    const handleExpand = () => {
        setExpanded(!isExpanded);
    };

    // body text plus the action row, only mounted while expanded
    const expandedView = () => {
        if (isExpanded) {
            return(
                <View>
                    <View style={styles.gradientAnchor}>
                        <ScrollView // scrollable body with a gradient fade once it overflows
                            style={{ maxHeight: MAX_HEIGHT }}
                            nestedScrollEnabled
                            onContentSizeChange={(_, height) => setHeight(height)}>

                            <Text style={styles.bodyPadding}>
                                {item.description}
                            </Text>
                        </ScrollView>
                        {contentHeight > MAX_HEIGHT && (
                            <LinearGradient
                                style={styles.gradient}
                                colors={['transparent', 'white']}/>
                        )}
                    </View>

                    <Row style={styles.buttonRow}>

                        {onDelete && (
                            <Button onPress={onDelete}>
                                <Icon
                                    name="remove-circle-outline"
                                    style={[styles.typography, styles.iconRed]}/>
                            </Button>
                        )}
                        { actions /* slot for screen-specific buttons */ }
                    </Row>
                </View>
            );
        };
    };

    return(
        <Card rounded={isExpanded}>
            <Row style={styles.titleRow}>
                <Text style={styles.typography}>
                    {item.title}
                </Text>

                <Button // expand/collapse toggle
                    onPress={handleExpand}>

                    <Icon
                        name={isExpanded ? "chevron-down" : "chevron-forward" }
                        style={styles.typography}/>
                </Button>
            </Row>
            {expandedView()}
        </Card>
    );
};

const styles = StyleSheet.create({
    iconRed: {
        color:colours.accentRed
    },
    titleRow: {
        justifyContent: 'space-between'
    },
    buttonRow: {
        justifyContent: 'space-between',
        paddingVertical: spacing.p4
    },
    gradient: {
        position:'absolute',
        bottom:0,
        height:20,
        width:'100%'
    },
    gradientAnchor: {
        position:'relative'
    },
    bodyPadding: {
        padding:spacing.p8
    },
    typography: {
        fontSize: 18,
        fontWeight: "400",
        color: colours.text
    }
});
