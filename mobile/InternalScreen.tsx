import React, { useContext, useState, type ReactNode } from "react";
import { ArrowLeft, Search, UserRound, X } from "lucide-react-native";
import {
  Image,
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

import { MotionView, NavigationMotion, type Transition } from "./motion";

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
  authenticated?: boolean;
  transition?: Transition;
};

export function HeaderIdentity({
  name,
  openAccount,
}: {
  name?: string;
  openAccount: () => void;
}) {
  const firstName = name?.trim().split(/\s+/, 1)[0] || "Usuário";
  return (
    <SafeAreaView edges={["top"]} style={styles.header}>
      <View style={[styles.headerRow, styles.identityRow]}>
        <View style={styles.brand}>
          <Image
            accessible={false}
            source={require("./assets/images/icon.png")}
            style={styles.brandIcon}
            resizeMode="contain"
          />
          <Text style={styles.identityText}>APP-IHC</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={firstName + ", Minha conta"}
          hitSlop={spacing.sm}
          onPress={openAccount}
          style={styles.identity}
        >
          <Text
            numberOfLines={1}
            ellipsizeMode="tail"
            style={[styles.identityText, styles.firstName]}
          >
            {firstName}
          </Text>
          <UserRound
            accessible={false}
            size={sizes.icon}
            color={colors.onHeader}
          />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

export function InternalScreen({
  title,
  onBack,
  context,
  authenticated = false,
  transition,
  search,
  children,
}: ScreenHeaderProps & { search?: SearchOptions; children: ReactNode }) {
  const navigation = useContext(NavigationMotion);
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
      <SafeAreaView edges={authenticated ? [] : ["top"]} style={styles.header}>
        <View style={[styles.headerRow, styles.navigationRow]}>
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
          <MotionView transition="fade" style={styles.title}>
            <Text accessibilityRole="header" style={styles.titleText}>
              {title}
            </Text>
          </MotionView>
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
        <MotionView transition="filter" style={styles.searchPanel}>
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
        </MotionView>
      )}
      {context && (
        <MotionView transition="fade" style={styles.context}>
          {context}
        </MotionView>
      )}
      <View style={styles.viewport}>
        <MotionView transition={transition ?? navigation} style={styles.screen}>
          <ScrollView
            style={styles.screen}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            contentContainerStyle={styles.content}
          >
            {children}
          </ScrollView>
        </MotionView>
      </View>
    </View>
  );
}

function iconButtonStyle({ pressed }: { pressed: boolean }) {
  return [styles.iconButton, pressed && styles.pressed];
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  viewport: { flex: 1, overflow: "hidden" },
  header: { backgroundColor: colors.header },
  headerRow: {
    width: "100%",
    maxWidth: sizes.content,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  identityRow: {
    justifyContent: "space-between",
    paddingHorizontal: spacing.xl,
    gap: spacing.md,
  },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    flexShrink: 0,
  },
  brandIcon: {
    width: sizes.headerBrand,
    height: sizes.headerBrand,
    borderRadius: radii.base,
  },
  identity: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    flexShrink: 1,
    minWidth: 0,
  },
  identityText: { ...typography.label, color: colors.onHeader },
  firstName: { flexShrink: 1 },
  navigationRow: { minHeight: sizes.headerAction },
  titleText: { ...typography.heading, color: colors.onHeader },
  title: {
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
