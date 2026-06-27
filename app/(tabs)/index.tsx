import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  TouchableWithoutFeedback,
  Keyboard,
  StyleSheet,
  StatusBar,
  Platform,
} from "react-native";
import { useState } from "react";

type Category = "Food" | "Transpo" | "Bills";
type FilterType = "All" | Category;

interface Expense {
  id: string;
  title: string;
  amount: number;
  category: Category;
}

const CATEGORIES: Category[] = ["Food", "Transpo", "Bills"];
const FILTERS: FilterType[] = ["All", "Food", "Transpo", "Bills"];

const CATEGORY_EMOJI: Record<Category, string> = {
  Food: "🍜",
  Transpo: "🚌",
  Bills: "🧾",
};

const SEED_EXPENSES: Expense[] = [
  { id: "1", title: "Jollibee Lunch", amount: 180, category: "Food" },
  { id: "2", title: "Angkas Ride", amount: 95, category: "Transpo" },
  { id: "3", title: "Meralco Bill", amount: 1500, category: "Bills" },
];

function ExpenseCard({
  item,
  onDelete,
}: {
  item: Expense;
  onDelete: (id: string) => void;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.cardLeft}>
        <View style={styles.emojiBox}>
          <Text style={styles.emoji}>{CATEGORY_EMOJI[item.category]}</Text>
        </View>
        <View>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text style={styles.cardCategory}>{item.category}</Text>
        </View>
      </View>
      <View style={styles.cardRight}>
        <Text style={styles.cardAmount}>
          ₱{item.amount.toLocaleString("en-PH", { minimumFractionDigits: 2 })}
        </Text>
        <TouchableOpacity
          onPress={() => onDelete(item.id)}
          style={styles.deleteBtn}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={styles.deleteIcon}>×</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// Main Screen
export default function ExpenseTracker() {
  const [expenses, setExpenses] = useState<Expense[]>(SEED_EXPENSES);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<Category>("Food");
  const [filter, setFilter] = useState<FilterType>("All");

  const filtered =
    filter === "All" ? expenses : expenses.filter((e) => e.category === filter);

  const total = filtered.reduce((sum, e) => sum + e.amount, 0);

  const addExpense = () => {
    const parsed = parseFloat(amount);
    if (!title.trim() || isNaN(parsed) || parsed <= 0) return;
    setExpenses((prev) => [
      {
        id: Date.now().toString(),
        title: title.trim(),
        amount: parsed,
        category,
      },
      ...prev,
    ]);
    setTitle("");
    setAmount("");
    Keyboard.dismiss();
  };

  const deleteExpense = (id: string) =>
    setExpenses((prev) => prev.filter((e) => e.id !== id));

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <SafeAreaView style={styles.safe}>
        <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View>
              {/* ── Header ── */}
              <View style={styles.header}>
                <Text style={styles.appTitle}>Expenses</Text>
              </View>
              
              {/* ── Total Card ── */}
              <View style={styles.totalCard}>
                <Text style={styles.totalLabel}>
                  {filter === "All" ? "Total (All)" : `Total · ${filter}`}
                </Text>
                <Text style={styles.totalAmount}>
                  ₱{total.toLocaleString("en-PH", { minimumFractionDigits: 2 })}
                </Text>
              </View>

              {/* ── Form ── */}
              <View style={styles.form}>
                <TextInput
                  style={styles.input}
                  placeholder="Item (e.g. Baon, Pamasahe)"
                  placeholderTextColor="#9ca3af"
                  value={title}
                  onChangeText={setTitle}
                  returnKeyType="next"
                />
                <TextInput
                  style={styles.input}
                  placeholder="Amount (₱)"
                  placeholderTextColor="#9ca3af"
                  value={amount}
                  onChangeText={setAmount}
                  keyboardType="numeric"
                  returnKeyType="done"
                  onSubmitEditing={addExpense}
                />

                <Text style={styles.sectionLabel}>Category</Text>
                <View style={styles.categoryRow}>
                  {CATEGORIES.map((cat) => (
                    <TouchableOpacity
                      key={cat}
                      style={[
                        styles.catBtn,
                        category === cat && styles.catBtnActive,
                      ]}
                      onPress={() => setCategory(cat)}
                    >
                      <Text
                        style={[
                          styles.catBtnText,
                          category === cat && styles.catBtnTextActive,
                        ]}
                      >
                        {cat}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>

                <TouchableOpacity style={styles.submitBtn} onPress={addExpense}>
                  <Text style={styles.submitBtnText}>+ Add Expense</Text>
                </TouchableOpacity>
              </View>

              {/* ── Filters ── */}
              <View style={styles.filterSection}>
                <Text style={styles.sectionLabel}>Filter</Text>
                <View style={styles.filterRow}>
                  {FILTERS.map((f) => (
                    <TouchableOpacity
                      key={f}
                      style={[
                        styles.filterBtn,
                        filter === f && styles.filterBtnActive,
                      ]}
                      onPress={() => setFilter(f)}
                    >
                      <Text
                        style={[
                          styles.filterBtnText,
                          filter === f && styles.filterBtnTextActive,
                        ]}
                      >
                        {f}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* ── List header ── */}
              <View style={styles.listHeader}>
                <Text style={styles.sectionLabel}>
                  {filter === "All" ? "All Expenses" : filter}
                </Text>
              </View>
            </View>
          }
          renderItem={({ item }) => (
            <ExpenseCard item={item} onDelete={deleteExpense} />
          )}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>○</Text>
              <Text style={styles.emptyText}>No expenses yet.</Text>
              <Text style={styles.emptyHint}>Add one above to get started.</Text>
            </View>
          }
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#ffffff",
  },

  // Header
  header: {
    paddingHorizontal: 20,
    paddingTop: Platform.OS === "android" ? 20 : 8,
    paddingBottom: 4,
  },
  appTitle: {
    fontSize: 34,
    fontWeight: "800",
    color: "#0a0a0a",
    letterSpacing: -1,
  },
  appSub: {
    fontSize: 13,
    color: "#9ca3af",
    marginTop: 2,
    letterSpacing: 0.2,
  },

  // Total card
  totalCard: {
    marginHorizontal: 20,
    marginTop: 20,
    backgroundColor: "#10b981",
    borderRadius: 16,
    padding: 24,
  },
  totalLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: "#6b7280",
    letterSpacing: 1.5,
    textTransform: "uppercase",
    marginBottom: 6,
  },
  totalAmount: {
    fontSize: 40,
    fontWeight: "800",
    color: "#ffffff",
    letterSpacing: -1.5,
  },
  totalDivider: {
    height: 1,
    backgroundColor: "#1f1f1f",
    marginVertical: 14,
  },
  totalCount: {
    fontSize: 12,
    color: "#6b7280",
    letterSpacing: 0.3,
  },

  // Form
  form: {
    marginHorizontal: 20,
    marginTop: 24,
  },
  input: {
    backgroundColor: "#f9fafb",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 15,
    color: "#0a0a0a",
    marginBottom: 10,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "#9ca3af",
    letterSpacing: 1.5,
    textTransform: "uppercase",
    marginBottom: 10,
    marginTop: 4,
  },
  categoryRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 14,
  },
  catBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  catBtnActive: {
    backgroundColor: "#3b82f6",
  },
  catBtnText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#000000",
  },
  catBtnTextActive: {
    color: "#ffffff",
  },
  submitBtn: {
    backgroundColor: "#0a0a0a",
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: "center",
    marginBottom: 4,
  },
  submitBtnText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#ffffff",
    letterSpacing: 0.2,
  },

  // Filters
  filterSection: {
    marginHorizontal: 20,
    marginTop: 24,
  },
  filterRow: {
    flexDirection: "row",
    gap: 6,
  },
  filterBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: "#f3f4f6",
  },
  filterBtnActive: {
    backgroundColor: "#000000",
  },
  filterBtnText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#6b7280",
  },
  filterBtnTextActive: {
    color: "#ffffff",
  },

  // List
  listHeader: {
    marginHorizontal: 20,
    marginTop: 24,
    marginBottom: 4,
  },
  listContent: {
    paddingBottom: 40,
  },

  // Card
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 20,
    paddingVertical: 14,
  },
  cardLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  emojiBox: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: "#f9fafb",
    borderWidth: 1,
    borderColor: "#f3f4f6",
    alignItems: "center",
    justifyContent: "center",
  },
  emoji: {
    fontSize: 20,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0a0a0a",
    letterSpacing: -0.2,
  },
  cardCategory: {
    fontSize: 12,
    color: "#9ca3af",
    marginTop: 2,
    fontWeight: "500",
  },
  cardRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  cardAmount: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0a0a0a",
  },
  deleteBtn: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#ef4444",
    alignItems: "center",
    justifyContent: "center",
  },
  deleteIcon: {
    fontSize: 18,
    color: "#9ca3af",
    lineHeight: 22,
    fontWeight: "300",
  },

  separator: {
    height: 1,
    backgroundColor: "#f3f4f6",
    marginHorizontal: 20,
  },

  // Empty
  emptyState: {
    alignItems: "center",
    paddingVertical: 48,
    paddingHorizontal: 20,
  },
  emptyIcon: {
    fontSize: 32,
    color: "#d1d5db",
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#374151",
    marginBottom: 4,
  },
  emptyHint: {
    fontSize: 13,
    color: "#9ca3af",
  },
});