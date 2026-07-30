// app/main/TransactionHistoryScreen.tsx
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  SectionList,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useTransactionFilter } from "../../src/hooks/useTransactionFilter";
import TransactionItem from "../../src/components/TransactionItem";
import { groupByDate } from "../../src/utils/date";
import { TRANSACTION_CATEGORIES } from "../../src/constants";
import { COLORS, FONTS, SPACING, RADIUS } from "../../src/theme";
import {
  Transaction,
  TransactionType,
  TransactionCategory,
} from "../../src/types";

const TYPE_FILTERS: Array<{ label: string; value: TransactionType | "all" }> = [
  { label: "All", value: "all" },
  { label: "Credit", value: "credit" },
  { label: "Debit", value: "debit" },
];

export default function TransactionHistoryScreen({ navigation }: any) {
  const {
    filtered,
    search,
    setSearch,
    typeFilter,
    setTypeFilter,
    categoryFilter,
    setCategoryFilter,
    resetFilters,
  } = useTransactionFilter();

  // Convert grouped object into SectionList format
  const grouped = groupByDate(filtered);
  const sections = Object.entries(grouped).map(([title, data]) => ({
    title,
    data: data as Transaction[],
  }));

  const hasActiveFilters =
    search.length > 0 || typeFilter !== "all" || categoryFilter !== "all";

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Transactions</Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={18} color={COLORS.textMuted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search transactions..."
          placeholderTextColor={COLORS.textMuted}
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch("")}>
            <Ionicons name="close-circle" size={18} color={COLORS.textMuted} />
          </TouchableOpacity>
        )}
      </View>

      {/* Type filter chips */}
      <View style={styles.filterRow}>
        {TYPE_FILTERS.map((f) => (
          <TouchableOpacity
            key={f.value}
            style={[styles.chip, typeFilter === f.value && styles.chipActive]}
            onPress={() => setTypeFilter(f.value)}
          >
            <Text
              style={[
                styles.chipText,
                typeFilter === f.value && styles.chipTextActive,
              ]}
            >
              {f.label}
            </Text>
          </TouchableOpacity>
        ))}

        {hasActiveFilters && (
          <TouchableOpacity style={styles.resetChip} onPress={resetFilters}>
            <Ionicons name="refresh" size={14} color={COLORS.primary} />
            <Text style={styles.resetText}>Reset</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Category filter chips — horizontal scroll feel via wrap */}
      <View style={styles.categoryRow}>
        <TouchableOpacity
          style={[
            styles.categoryChip,
            categoryFilter === "all" && styles.categoryChipActive,
          ]}
          onPress={() => setCategoryFilter("all")}
        >
          <Text style={styles.categoryChipText}>All Categories</Text>
        </TouchableOpacity>
        {Object.entries(TRANSACTION_CATEGORIES).map(([key, cat]) => (
          <TouchableOpacity
            key={key}
            style={[
              styles.categoryChip,
              categoryFilter === key && {
                backgroundColor: cat.color + "25",
                borderColor: cat.color,
              },
            ]}
            onPress={() => setCategoryFilter(key as TransactionCategory)}
          >
            <Text style={styles.categoryChipIcon}>{cat.icon}</Text>
            <Text style={styles.categoryChipText}>{cat.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Results count */}
      <Text style={styles.resultsCount}>
        {filtered.length} transaction{filtered.length !== 1 ? "s" : ""}
      </Text>

      {/* Grouped transaction list */}
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemWrapper}>
            <TransactionItem
              transaction={item}
              onPress={() =>
                navigation.navigate("TransactionDetail", { transaction: item })
              }
            />
          </View>
        )}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={styles.sectionHeader}>{title}</Text>
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons
              name="receipt-outline"
              size={32}
              color={COLORS.textMuted}
            />
            <Text style={styles.emptyText}>No transactions found</Text>
            {hasActiveFilters && (
              <TouchableOpacity onPress={resetFilters}>
                <Text style={styles.emptyResetText}>Clear filters</Text>
              </TouchableOpacity>
            )}
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { paddingHorizontal: SPACING.lg, paddingBottom: SPACING.md },
  headerTitle: {
    fontSize: FONTS.xl,
    fontWeight: FONTS.black,
    color: COLORS.textPrimary,
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchInput: { flex: 1, fontSize: FONTS.base, color: COLORS.textPrimary },

  filterRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  chip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.bgCard,
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: FONTS.sm,
    color: COLORS.textSecondary,
    fontWeight: FONTS.medium,
  },
  chipTextActive: { color: COLORS.white },
  resetChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginLeft: "auto",
    paddingHorizontal: SPACING.sm,
  },
  resetText: {
    fontSize: FONTS.sm,
    color: COLORS.primary,
    fontWeight: FONTS.medium,
  },

  categoryRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.xs,
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  categoryChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 5,
    borderRadius: RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.bgCard,
  },
  categoryChipActive: {
    backgroundColor: COLORS.primaryMuted,
    borderColor: COLORS.primary,
  },
  categoryChipIcon: { fontSize: FONTS.xs },
  categoryChipText: { fontSize: FONTS.xs, color: COLORS.textSecondary },

  resultsCount: {
    fontSize: FONTS.xs,
    color: COLORS.textMuted,
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.xs,
  },

  listContent: { paddingHorizontal: SPACING.lg, paddingBottom: SPACING.xxxl },
  sectionHeader: {
    fontSize: FONTS.sm,
    fontWeight: FONTS.semibold,
    color: COLORS.textMuted,
    marginTop: SPACING.md,
    marginBottom: SPACING.xs,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  itemWrapper: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    marginBottom: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: SPACING.xxl,
    gap: SPACING.sm,
  },
  emptyText: { fontSize: FONTS.sm, color: COLORS.textMuted },
  emptyResetText: {
    fontSize: FONTS.sm,
    color: COLORS.primary,
    fontWeight: FONTS.medium,
    marginTop: SPACING.xs,
  },
});
