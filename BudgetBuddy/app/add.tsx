import { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";
import { transactions } from "../store/transactions";
import { router } from "expo-router";

export default function AddScreen() {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");

  const addTransaction = () => {
    transactions.push({
      id: Date.now().toString(),
      description,
      amount: parseFloat(amount),
      category: "General",
    });

    router.push("/transactions");
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 24, marginBottom: 10 }}>
        Add Transaction
      </Text>

    <TextInput
        placeholder="Description"
        placeholderTextColor="gray"
        onChangeText={setDescription}
        style={{
            borderWidth: 1,
            borderColor: "#ccc",
            padding: 10,
            marginBottom: 10,
            color: "black",
            borderRadius: 8,
        }}
    />

    <TextInput
        placeholder="Amount"
        placeholderTextColor="gray"
        keyboardType="numbers-and-punctuation"
        onChangeText={setAmount}
        style={{
            borderWidth: 1,
            borderColor: "#ccc",
            padding: 10,
            marginBottom: 10,
            color: "black",
            borderRadius: 8,
        }}
    />

      <Button title="Add" onPress={addTransaction} />
    </View>
  );
}