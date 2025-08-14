import { View, StyleSheet, Text } from "react-native";

export default function Settings() {
return(
    <View style={styles.container}>
        <Text>Settings Screen</Text>
    </View>
)
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff"
    }
})