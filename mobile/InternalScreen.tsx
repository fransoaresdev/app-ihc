import React, { useState, type ReactNode } from "react";
import { ArrowLeft, Search, X } from "lucide-react-native";
import {
  Keyboard,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, radii, sizes, spacing, typography } from "./theme";
import { Button, Input } from "./ui";

type SearchOptions = {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  onClose?: () => void;
  onSubmit?: () => void;
  busy?: boolean;
};

export type ScreenHeaderProps = {
  title: string;
  onBack?: () => void;
  context?: ReactNode;
};

export function InternalScreen({
  title,
  onBack,
  context,
  search,
  children,
}: ScreenHeaderProps & { search?: SearchOptions; children: ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  const SearchIcon = expanded ? X : Search;

  function toggleSearch() {
    if (!search) return;
    if (expanded) {
      Keyboard.dismiss();
      search.onChange("");
      search.onClose?.();
    }
    setExpanded(!expanded);
  }

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView edges={["top"]} style={styles.header}>
        <View style={styles.headerRow}>
          {onBack && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Voltar"
              onPress={onBack}
              style={iconButtonStyle}
            >
              <ArrowLeft size={sizes.icon} color={colors.onHeader} />
            </Pressable>
          )}
          <Text accessibilityRole="header" style={styles.title}>
            {title}
          </Text>
          {search && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={expanded ? "Fechar busca" : search.label}
              accessibilityState={{ expanded }}
              onPress={toggleSearch}
              style={iconButtonStyle}
            >
              <SearchIcon size={sizes.icon} color={colors.onHeader} />
            </Pressable>
          )}
        </View>
      </SafeAreaView>
      {expanded && search && (
        <View style={styles.searchPanel}>
          <Input
            autoFocus
            label={search.label}
            placeholder={search.placeholder}
            value={search.value}
            onChangeText={search.onChange}
            returnKeyType="search"
            onSubmitEditing={search.busy ? undefined : search.onSubmit}
          />
          {search.onSubmit && (
            <Button
              title="Buscar"
              onPress={search.onSubmit}
              disabled={search.busy}
            />
          )}
        </View>
      )}
      {context && <View style={styles.context}>{context}</View>}
      <ScrollView
        style={styles.screen}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={styles.content}
      >
        {children}
      </ScrollView>
    </View>
  );
}

function iconButtonStyle({ pressed }: { pressed: boolean }) {
  return [styles.iconButton, pressed && styles.pressed];
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: { backgroundColor: colors.header },
  headerRow: {
    width: "100%",
    maxWidth: sizes.content,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    minHeight: sizes.headerAction,
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  title: {
    ...typography.heading,
    color: colors.onHeader,
    flex: 1,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  iconButton: {
    minWidth: sizes.headerAction,
    minHeight: sizes.headerAction,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.base,
  },
  pressed: { backgroundColor: colors.primaryStrong },
  searchPanel: {
    width: "100%",
    maxWidth: sizes.content,
    alignSelf: "center",
    padding: spacing.xl,
    gap: spacing.sm,
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
  },
  context: {
    width: "100%",
    maxWidth: sizes.content,
    alignSelf: "center",
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
  },
  content: {
    width: "100%",
    maxWidth: sizes.content,
    alignSelf: "center",
    padding: spacing.xl,
    gap: spacing.lg,
  },
});
