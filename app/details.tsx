import { Stack, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import { ScrollView, Text, StyleSheet } from "react-native";

export default function Details() {
    const params = useLocalSearchParams();
    const name = params.name as string;

    useEffect(() => { }, []);

    return (
        <>
            <Stack.Screen
                options={{
                    title: name,
                }}
            />

            <ScrollView
                contentContainerStyle={{
                    gap: 16,
                }}
            >
                <Text style={styles.title}>{name}</Text>
                <Text style={styles.paragraph}>
                    Pokémon are a wide variety of creatures that exist in the Pokémon world, each with unique abilities, shapes, sizes, and powers. There are currently hundreds of Pokémon species, ranging from small and friendly ones like Pikachu and Eevee to powerful legendary Pokémon like Mewtwo, Rayquaza, and Arceus. Every Pokémon belongs to one or two types—such as Fire, Water, Grass, Electric, Psychic, or Dragon—which determine their strengths and weaknesses in battles. They can learn different moves, evolve into stronger forms, and form deep bonds with their trainers. Together, all Pokémon create a diverse universe full of adventure, strategy, and imagination.
                </Text>
            </ScrollView>
        </>
    );
}

const styles = StyleSheet.create({
    title: {
        fontSize: 30,
        fontWeight: "bold",
        color: "#fff",
        textAlign: "center",
        backgroundColor: "red",
    },
    paragraph: {
        fontSize: 20,
        color: "#0f0f0fff",
        textAlign: "center",
        padding:15,
    },
});
