import { StatusBar } from "expo-status-bar";
import {
	StyleSheet,
	Text,
	View,
	SectionList,
	Image,
	TouchableOpacity,
} from "react-native";

const dataSource = [
	{
		data: [
			{
				name: "Pikachu",
				type: "ELECTRIC",
				hp: 60,
				cardNumber: 25,
				attacks: ["Charge", "Pika Punch 50"],
				borderColor: "#FFD700",
			},
			{
				name: "Voltorb",
				type: "ELECTRIC",
				hp: 60,
				cardNumber: 100,
				attacks: ["Tumbling Attack 10-"],
				borderColor: "#FFD700",
			},
		],
		title: "ELECTRIC",
		icon: "⚡",
		backgroundColor: "#FFD700",
	},
	{
		data: [
			{
				name: "Charmander",
				type: "FIRE",
				hp: 70,
				cardNumber: 4,
				attacks: ["Blazing Destruction", "Steady Firebreathing 30"],
				borderColor: "#FF8C00",
			},
			{
				name: "Growlithe",
				type: "FIRE",
				hp: 80,
				cardNumber: 58,
				attacks: ["Vaporize 10"],
				borderColor: "#FF8C00",
			},
		],
		title: "FIRE",
		icon: "🔥",
		backgroundColor: "#FF8C00",
	},
	{
		data: [
			{
				name: "Squirtle",
				type: "WATER",
				hp: 50,
				cardNumber: 7,
				attacks: ["Bubble", "Water Gun 20"],
				borderColor: "#4169E1",
			},
		],
		title: "WATER",
		icon: "💧",
		backgroundColor: "#87CEEB",
	},
];

export default function App() {
	const getImageUrl = (cardNumber) => {
		return `https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_${cardNumber}-2x.png`;
	};

	const renderItem = ({ item }) => {
		return (
			<View style={styles.cardContainer}>
				<View style={[styles.card, { borderColor: item.borderColor }]}>
					<View style={styles.cardHeader}>
						<Text style={styles.pokemonName}>{item.name}</Text>
						<Text style={styles.hp}>{item.hp} HP</Text>
					</View>
					<Image
						source={{ uri: getImageUrl(item.cardNumber) }}
						style={styles.cardImage}
						resizeMode="contain"
					/>
					<View style={styles.attacksContainer}>
						{item.attacks.map((attack, index) => (
							<Text key={index} style={styles.attack}>
								{attack}
							</Text>
						))}
					</View>
				</View>
			</View>
		);
	};

	const renderSectionHeader = ({ section }) => {
		return (
			<View
				style={[
					styles.sectionHeader,
					{ backgroundColor: section.backgroundColor },
				]}
			>
				<Text style={styles.sectionTitle}>
					{section.icon} {section.title}
				</Text>
			</View>
		);
	};

	return (
		<View style={styles.container}>
			<View style={styles.header}>
				<TouchableOpacity style={styles.addButton}>
					<Text style={styles.addButtonText}>ADD POKEMON</Text>
				</TouchableOpacity>
			</View>
			<SectionList
				sections={dataSource}
				renderItem={renderItem}
				renderSectionHeader={renderSectionHeader}
				keyExtractor={(item, index) => item.name + index}
				contentContainerStyle={styles.listContent}
			/>
			<StatusBar style="auto" translucent={false} />
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#ffff",
	},
	header: {
		padding: 16,
		backgroundColor: "#fff",
	},
	addButton: {
		backgroundColor: "#4169E1",
		paddingVertical: 12,
		paddingHorizontal: 24,
		borderRadius: 8,
		alignItems: "center",
	},
	addButtonText: {
		color: "#FFF",
		fontSize: 16,
		fontWeight: "bold",
	},
	listContent: {
		paddingBottom: 20,
	},
	sectionHeader: {
		paddingVertical: 12,
		paddingHorizontal: 16,
	},
	sectionTitle: {
		fontSize: 18,
		fontWeight: "bold",
		color: "#000",
	},
	cardContainer: {
		paddingHorizontal: 16,
		paddingVertical: 8,
	},
	card: {
		backgroundColor: "#FFF",
		borderRadius: 12,
		borderWidth: 4,
		padding: 12,
		marginVertical: 4,
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.1,
		shadowRadius: 4,
		elevation: 3,
	},
	cardHeader: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: 8,
	},
	pokemonName: {
		fontSize: 18,
		fontWeight: "bold",
		color: "#000",
	},
	hp: {
		fontSize: 16,
		fontWeight: "bold",
		color: "#000",
	},
	cardImage: {
		width: "100%",
		height: 200,
		marginVertical: 8,
		borderRadius: 8,
	},
	attacksContainer: {
		marginTop: 8,
	},
	attack: {
		fontSize: 14,
		color: "#333",
		marginVertical: 2,
	},
});
