import { View, Text, StyleSheet } from "react-native";
import { Link } from "expo-router";
import { transactions } from "../../store/transactions";

export default function HomeScreen() {
  const balance = transactions.reduce((sum, t) => sum + t.amount, 0);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>BudgetBuddy</Text>

      <Text style={styles.subtitle}>
        Track your money easily
      </Text>

      <Text style={{ fontSize: 20, marginTop: 20 }}>
        Balance: ${balance}
      </Text>

      <Link href="/transactions" style={styles.button}>
        View Transactions
      </Link>

      <Link href="/add" style={styles.button}>
        + Add Transaction
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
  },
  subtitle: {
    marginBottom: 20,
    color: "gray",
  },
  button: {
    marginTop: 15,
    fontSize: 18,
    color: "white",
    backgroundColor: "#4f46e5",
    padding: 12,
    borderRadius: 10,
    overflow: "hidden",
  },
});