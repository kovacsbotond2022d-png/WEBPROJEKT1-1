import { useColorScheme } from "react-native";

export default function ProductsScreen() {
    const colorScheme = useColorScheme();
    return (
        <div
            style={{
                backgroundColor: colorScheme === "dark" ? "#000" : "#fff",
                color: colorScheme === "dark" ? "#fff" : "#000",
                height: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <h1 style={{ color: colorScheme === "dark" ? "#fff" : "#000" }}>Products Screen</h1>
        </div>
    );
}
