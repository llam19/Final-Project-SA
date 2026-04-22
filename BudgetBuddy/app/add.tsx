import { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { router } from "expo-router";
import { useTransactions } from "../store/TransactionContext";

export default function AddScreen() {
  const { addTransaction } = useTransactions();

  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");

  const handleAdd = () => {
    addTransaction({
      id: Date.now().toString(),
      description,
      amount: parseFloat(amount),
      category: "General",
    });

    router.push("/transactions");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Transaction</Text>

      <TextInput
        placeholder="Description"
        placeholderTextColor="gray"
        onChangeText={setDescription}
        style={styles.input}
      />

      <TextInput
        placeholder="Amount"
        placeholderTextColor="gray"
        keyboardType="numbers-and-punctuation"
        onChangeText={setAmount}
        style={styles.input}
      />

      <Button title="Add" onPress={handleAdd} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    color: "black",
    borderRadius: 8,
  },
});