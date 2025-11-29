import React, { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";
import { dataSource } from "./data";
import { Picker } from "@react-native-picker/picker";

export default function Add({ navigation }) {
	const [pokemon, setPokemon] = useState("");
	const [type, setType] = useState("ELECTRIC");
	const [hp, setHp] = useState("");
	const [number, setNumber] = useState("");
	return (
		<View>
			<Text>Pokemon:</Text>
			<TextInput value={pokemon} onChangeText={(text) => setPokemon(text)} />
			<Text>Type:</Text>
			<Picker onValueChange={(value) => setType(value)}>
				<Picker.Item value={"ELECTRIC"} label="Electric">
					Electric
				</Picker.Item>
				<Picker.Item value={"FIRE"} label="Fire">
					Fire
				</Picker.Item>
				<Picker.Item value={"WATER"} label="Water">
					Water
				</Picker.Item>
			</Picker>
			<Text>HP:</Text>
			<TextInput value={hp} onChangeText={(text) => setHp(text)} />
			<Text>Card Number:</Text>
			<TextInput value={number} onChangeText={(text) => setNumber(text)} />
			<Button
				title="Submit"
				onPress={() => {
					let borderColor = "";
					let index = 0;
					if (type == "ELECTRIC") {
						borderColor = "#FFD700";
					} else if (type == "FIRE") {
						borderColor = "#FF8C00";
						index = 1;
					} else if (type == "WATER") {
						borderColor = "#4169E1";
						index = 2;
					}
					let item = {
						name: pokemon,
						type: type,
						hp: hp,
						cardNumber: number,
						attacks: [],
						borderColor: borderColor,
					};
					dataSource[index].data.push(item);
					navigation.navigate("home");
				}}
			/>
		</View>
	);
}
