import { View, StyleSheet, Text } from "react-native";

export default function MovieScreen() {
return(
    <View style={styles.container}>
        <Text>Movie Screen</Text>
    </View>
)
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff"
    }
})