import { View, StyleSheet, Text } from "react-native";

export default function MovieDetails() {
return(
    <View style={styles.container}>
        <Text>Movie Details</Text>
    </View>
)
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff"
    }
})