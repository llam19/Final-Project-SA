import { View, Text } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function DetailsScreen() {
  const { description, amount, category } = useLocalSearchParams();

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 10 }}>
        Transaction Details
      </Text>

      <Text>Description: {description}</Text>
      <Text>Amount: {amount}</Text>
      <Text>Category: {category}</Text>
    </View>
  );
}