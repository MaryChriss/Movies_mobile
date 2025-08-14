import { View, StyleSheet, Text } from "react-native";

export default function MovieForm() {
return(
    <View style={styles.container}>
        <Text>Movie Form Screen</Text>
    </View>
)
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff"
    }
})