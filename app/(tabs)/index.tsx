import { StyleSheet, Text, View } from "react-native";
import LottieView from "lottie-react-native";
import { useEffect } from "react";
import { router } from "expo-router";

export default function index() {

    useEffect(() => {
        const timer = setTimeout(() => {
            router.replace("/(tabs)/home");
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <View style={styles.container}>
            <View style={styles.welcome}>
                <LottieView
                    style={{ flex: 1 }}
                    source={require("../../assets/space boy developer.json")}
                    autoPlay
                    loop
                    resizeMode="cover"
                />
            </View>

            <Text style={styles.text}>Launching your React Native journey into orbit!</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#5c6191ff",
        alignItems: "center",
        justifyContent: "space-around",
        paddingVertical: 100,
    },
    text: {
        fontSize: 30,
        color: "#f5f5f5ff",
        justifyContent: "center",
        textAlign: "center",
        margin: 20,
    },
    welcome: {
        height: 400,
        aspectRatio: 1,
    },
});
