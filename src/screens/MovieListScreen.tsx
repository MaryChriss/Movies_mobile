import { useNavigation } from "@react-navigation/native";
import { View, StyleSheet, Text, Button } from "react-native";

export default function MovieList() {

    const navigation = useNavigation();
return(
    <View style={styles.container}>
        <Text>Movie List Screen</Text>
        <Button title="Ir para detalhes" onPress={() => navigation.navigate("MovieDetailsScreen")}/>
    </View>
)
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff"
    }
})