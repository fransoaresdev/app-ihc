import React, { useState, useRef, useEffect, useLayoutEffect } from "react";
import {
  AccessibilityInfo,
  Animated,
  findNodeHandle,
  Modal,
  Text,
  View,
  Pressable,
  TextInput,
  ActivityIndicator,
  StyleSheet,
  type TextInputProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { CircleCheck, Eye, EyeOff } from "lucide-react-native";
import { colors, radii, shadows, sizes, spacing, typography } from "./theme";

import { animate, motion, MotionView, useReducedMotion } from "./motion";

type IconComponent = React.ComponentType<{ size: number; color: string }>;
const tones = {
  neutral: { color: colors.mutedForeground, backgroundColor: colors.muted },
  success: { color: colors.success, backgroundColor: colors.successSoft },
  warning: { color: colors.warning, backgroundColor: colors.warningSoft },
  danger: {
    color: colors.destructive,
    backgroundColor: colors.destructiveSoft,
  },
  info: { color: colors.info, backgroundColor: colors.infoSoft },
};
type Tone = keyof typeof tones;
type Children = { children: React.ReactNode };

export function Badge({
  children,
  tone = "neutral",
}: Children & { tone?: Tone }) {
  const { color, backgroundColor } = tones[tone];
  return (
    <View style={[styles.badge, { backgroundColor }]}>
      <Text style={[typography.eyebrow, { color }]}>{children}</Text>
    </View>
  );
}

export function Heading({ children }: Children) {
  return (
    <Text accessibilityRole="header" style={styles.heading}>
      {children}
    </Text>
  );
}

export function Card({
  children,
  style,
  enterIndex,
}: Children & { style?: StyleProp<ViewStyle>; enterIndex?: number }) {
  if (enterIndex !== undefined && enterIndex < motion.list.limit) {
    return (
      <MotionView
        transition="card"
        delay={enterIndex * motion.list.interval}
        style={[styles.card, style]}
      >
        {children}
      </MotionView>
    );
  }
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Info({ children }: Children) {
  return <Text style={styles.body}>{children}</Text>;
}

export function Caption({ children }: Children) {
  return <Text style={styles.caption}>{children}</Text>;
}

export function Notice({
  children,
  tone = "info",
}: Children & { tone?: Tone }) {
  const { color, backgroundColor } = tones[tone];
  return (
    <MotionView transition="fade">
      <View
        style={[styles.notice, { backgroundColor }]}
        accessibilityLiveRegion="polite"
      >
        {tone === "success" && (
          <MotionView transition="dialog">
            <CircleCheck accessible={false} size={sizes.icon} color={color} />
          </MotionView>
        )}
        <Text
          accessibilityRole={tone === "danger" ? "alert" : undefined}
          style={[typography.label, styles.noticeText, { color }]}
        >
          {children}
        </Text>
      </View>
    </MotionView>
  );
}

export function EmptyState({ children }: Children) {
  return (
    <Card style={styles.empty}>
      <Caption>{children}</Caption>
    </Card>
  );
}

export function TransientNotice({
  message,
  tone,
}: {
  message: string;
  tone: Tone;
}) {
  const reduced = useReducedMotion();
  const [previous, setPrevious] = useState(message);
  const [opacity] = useState(() => new Animated.Value(motion.opacity.visible));
  useLayoutEffect(() => {
    if (message || reduced) {
      setPrevious(message);
      opacity.setValue(motion.opacity.visible);
      return;
    }
    if (!previous) return;
    const animation = animate(
      opacity,
      motion.opacity.hidden,
      motion.duration.fast,
      motion.easing.exit,
    );
    animation.start(({ finished }) => {
      if (finished) setPrevious("");
    });
    return () => animation.stop();
  }, [message, opacity, previous, reduced]);
  const displayed = message || previous;
  if (!displayed) return null;
  return (
    <Animated.View
      style={{ opacity }}
      accessibilityElementsHidden={!message}
      importantForAccessibility={message ? "auto" : "no-hide-descendants"}
    >
      <Notice key={displayed} tone={tone}>
        {displayed}
      </Notice>
    </Animated.View>
  );
}

export function Button({
  title,
  onPress,
  light = false,
  destructive = false,
  icon: Icon,
  busy = false,
  disabled = false,
}: {
  title: string;
  onPress: () => void;
  light?: boolean;
  destructive?: boolean;
  icon?: IconComponent;
  busy?: boolean;
  disabled?: boolean;
}) {
  const reduced = useReducedMotion();
  const [scale] = useState(() => new Animated.Value(motion.scale.normal));
  useEffect(() => {
    if (reduced || disabled || busy) scale.setValue(motion.scale.normal);
    return () => scale.stopAnimation();
  }, [scale, reduced, disabled, busy]);

  function press(active: boolean) {
    if (reduced) return;
    animate(
      scale,
      active ? motion.scale.pressed : motion.scale.normal,
      active ? motion.duration.instant : motion.duration.fast,
    ).start();
  }

  const color = destructive
    ? colors.destructiveForeground
    : light
      ? colors.primaryStrong
      : colors.primaryForeground;
  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: disabled || busy, busy }}
        disabled={disabled || busy}
        onPress={onPress}
        onPressIn={() => press(true)}
        onPressOut={() => press(false)}
        style={({ pressed }) => [
          styles.button,
          light ? styles.secondaryButton : shadows.button,
          destructive && styles.destructiveButton,
          pressed &&
            (light
              ? styles.pressedLight
              : destructive
                ? styles.pressedDestructive
                : styles.pressedPrimary),
          (disabled || busy) && styles.dimmed,
        ]}
      >
        {busy ? (
          <ActivityIndicator color={color} />
        ) : (
          Icon && <Icon size={sizes.icon} color={color} />
        )}
        <Text style={[styles.buttonLabel, { color }]}>{title}</Text>
      </Pressable>
    </Animated.View>
  );
}

export function Input({
  label,
  password = false,
  error,
  style,
  onFocus,
  onBlur,
  ...props
}: TextInputProps & { label?: string; password?: boolean; error?: string }) {
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const VisibilityIcon = visible ? EyeOff : Eye;
  const name = label ?? props.placeholder;
  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.fieldLabel}>{name}</Text>
      <View>
        <TextInput
          {...props}
          accessibilityLabel={props.accessibilityLabel ?? name}
          placeholderTextColor={colors.mutedForeground}
          secureTextEntry={password ? !visible : props.secureTextEntry}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          style={[
            styles.input,
            props.multiline && styles.multiline,
            password && styles.passwordInput,
            focused && styles.focused,
            !!error && styles.invalid,
            style,
          ]}
        />
        {password && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={visible ? "Ocultar senha" : "Mostrar senha"}
            disabled={props.editable === false}
            onPress={() => setVisible(!visible)}
            style={({ pressed }) => [
              styles.visibility,
              pressed && styles.pressedLight,
            ]}
          >
            <VisibilityIcon size={sizes.icon} color={colors.mutedForeground} />
          </Pressable>
        )}
      </View>
      <TransientNotice message={error ?? ""} tone="danger" />
    </View>
  );
}

export function IconTile({ icon: Icon }: { icon: IconComponent }) {
  return (
    <View style={styles.iconTile}>
      <Icon size={sizes.icon} color={colors.primary} />
    </View>
  );
}

export function ServiceCard({
  title,
  detail,
  icon,
  onPress,
  fill = false,
}: {
  title: string;
  detail: string;
  icon: IconComponent;
  onPress: () => void;
  fill?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        styles.serviceCard,
        fill && styles.fill,
        pressed && styles.pressedLight,
      ]}
    >
      <IconTile icon={icon} />
      <View style={styles.serviceText}>
        <Text style={[typography.label, styles.foreground]}>{title}</Text>
        <Caption>{detail}</Caption>
      </View>
    </Pressable>
  );
}

export function SelectionButton({
  title,
  selected,
  onPress,
  icon: Icon,
  tab = false,
}: {
  title: string;
  selected: boolean;
  onPress: () => void;
  icon?: IconComponent;
  tab?: boolean;
}) {
  const reduced = useReducedMotion();
  const [indicator] = useState(() => new Animated.Value(selected ? 1 : 0));
  useEffect(() => {
    if (reduced) {
      indicator.setValue(selected ? 1 : 0);
      return;
    }
    const animation = animate(indicator, selected ? 1 : 0, motion.duration.tab);
    animation.start();
    return () => animation.stop();
  }, [indicator, reduced, selected]);
  const color = selected ? colors.primaryStrong : colors.mutedForeground;
  return (
    <Pressable
      accessibilityRole={tab ? "tab" : "button"}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.selection,
        (tab || Icon) && styles.fill,
        !tab && !Icon && styles.selectionOption,
        Icon && styles.navigationItem,
        pressed && styles.pressedLight,
      ]}
    >
      <Animated.View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFillObject,
          styles.selectionIndicator,
          tab ? styles.tabActive : styles.navigationActive,
          { opacity: indicator },
        ]}
      />
      {Icon && <Icon size={sizes.icon} color={color} />}
      <Text style={[typography.label, styles.center, { color }]}>{title}</Text>
    </Pressable>
  );
}

export function Skeleton() {
  return (
    <View
      accessible
      accessibilityLabel="Carregando conteúdo"
      accessibilityLiveRegion="polite"
      accessibilityState={{ busy: true }}
    >
      <Card>
        <View style={styles.skeletonTitle} />
        <View style={styles.skeletonLine} />
        <Caption>Carregando…</Caption>
      </Card>
    </View>
  );
}

export function useTask({
  inlineBusy = false,
  initialLoading = false,
}: { inlineBusy?: boolean; initialLoading?: boolean } = {}) {
  const [busy, setBusy] = useState(initialLoading);
  const [loaded, setLoaded] = useState(!initialLoading);
  const [error, setError] = useState("");
  const lock = useRef(false);
  async function run(fn: () => Promise<void>) {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setError("");
    try {
      await fn();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Tente novamente.");
    } finally {
      lock.current = false;
      setLoaded(true);
      setBusy(false);
    }
  }
  return {
    run,
    busy,
    status: busy ? (
      inlineBusy ? null : !loaded ? (
        <Skeleton />
      ) : (
        <View accessibilityLiveRegion="polite" style={styles.loading}>
          <ActivityIndicator color={colors.primary} />
          <Caption>Carregando…</Caption>
        </View>
      )
    ) : error ? (
      <Notice tone="danger">{error}</Notice>
    ) : null,
  };
}

export function ConfirmDialog({
  visible,
  title,
  message,
  onDismiss,
  onConfirm,
}: {
  visible: boolean;
  title: string;
  message: string;
  onDismiss: () => void;
  onConfirm: () => void;
}) {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(visible);
  const [progress] = useState(() => new Animated.Value(motion.opacity.hidden));
  const closing = useRef(false);
  const heading = useRef<View>(null);
  useLayoutEffect(() => {
    if (visible) setShown(true);
    if (reduced) {
      progress.setValue(
        visible ? motion.opacity.visible : motion.opacity.hidden,
      );
      if (!visible) setShown(false);
      return;
    }
    if (!shown) return;
    const animation = animate(
      progress,
      visible ? motion.opacity.visible : motion.opacity.hidden,
      motion.duration.dialog,
      visible ? motion.easing.enter : motion.easing.exit,
    );
    animation.start(({ finished }) => {
      if (finished && !visible) setShown(false);
    });
    return () => animation.stop();
  }, [progress, reduced, shown, visible]);

  function dismiss(confirm = false) {
    if (!visible || closing.current) return;
    closing.current = true;
    onDismiss();
    if (confirm) onConfirm();
  }

  useEffect(() => {
    if (visible) closing.current = false;
  }, [visible]);
  return (
    <Modal
      visible={shown}
      transparent
      animationType="none"
      onRequestClose={() => dismiss()}
      onShow={() => {
        const target = findNodeHandle(heading.current);
        if (target !== null) AccessibilityInfo.setAccessibilityFocus(target);
      }}
    >
      <View style={styles.dialogLayout} accessibilityViewIsModal>
        <Animated.View
          pointerEvents="none"
          style={[
            StyleSheet.absoluteFillObject,
            styles.dialogBackdrop,
            {
              opacity: progress.interpolate({
                inputRange: [0, 1],
                outputRange: [0, motion.opacity.backdrop],
              }),
            },
          ]}
        />
        <Animated.View
          style={[
            styles.dialog,
            {
              opacity: progress,
              transform: [
                {
                  scale: progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [
                      motion.scale.dialogInitial,
                      motion.scale.normal,
                    ],
                  }),
                },
              ],
            },
          ]}
        >
          <Card>
            <View
              ref={heading}
              accessible
              accessibilityRole="header"
              accessibilityLabel={title}
            >
              <Text style={styles.heading}>{title}</Text>
            </View>
            <Info>{message}</Info>
            <Button
              light
              title="Voltar"
              disabled={!visible}
              onPress={() => dismiss()}
            />
            <Button
              title="Confirmar"
              disabled={!visible}
              onPress={() => dismiss(true)}
            />
          </Card>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  pressedDestructive: { opacity: motion.opacity.pressed },
  selectionIndicator: { borderRadius: radii.base },
  noticeText: { flexShrink: 1 },
  skeletonTitle: {
    height: spacing.md,
    width: "45%",
    backgroundColor: colors.muted,
    borderRadius: radii.base,
  },
  skeletonLine: {
    height: spacing.md,
    width: "75%",
    backgroundColor: colors.muted,
    borderRadius: radii.base,
  },
  dialogLayout: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xl,
  },
  dialogBackdrop: { backgroundColor: colors.foreground },
  dialog: { width: "100%", maxWidth: sizes.content },

  foreground: { color: colors.foreground },
  center: { textAlign: "center" },
  badge: {
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    alignSelf: "flex-start",
  },
  heading: { ...typography.heading, color: colors.foreground },
  body: { ...typography.body, color: colors.foreground },
  caption: { ...typography.caption, color: colors.mutedForeground },
  card: {
    ...shadows.card,
    backgroundColor: colors.card,
    padding: spacing.lg,
    borderRadius: radii.card,
    gap: spacing.sm,
    borderColor: colors.border,
    borderWidth: 1,
  },
  notice: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    borderRadius: radii.base,
    padding: spacing.md,
  },
  empty: { borderStyle: "dashed", padding: spacing.xl, alignItems: "center" },
  button: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radii.control,
    minHeight: sizes.action,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
  },
  secondaryButton: {
    backgroundColor: colors.secondary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  destructiveButton: { backgroundColor: colors.destructive },
  pressedPrimary: { backgroundColor: colors.primaryStrong },
  pressedLight: { backgroundColor: colors.accent },
  dimmed: { opacity: 0.65 },
  buttonLabel: { ...typography.label, textAlign: "center", flexShrink: 1 },
  fieldGroup: { gap: spacing.sm },
  fieldLabel: { ...typography.label, color: colors.foreground },
  input: {
    ...typography.field,
    color: colors.foreground,
    backgroundColor: colors.card,
    borderColor: colors.input,
    borderWidth: 1,
    borderRadius: radii.control,
    minHeight: sizes.field,
    paddingHorizontal: sizes.fieldInset,
    paddingVertical: spacing.sm,
  },
  focused: { borderColor: colors.primary },
  invalid: { borderColor: colors.destructive },
  multiline: {
    minHeight: sizes.textarea,
    textAlignVertical: "top",
    paddingVertical: spacing.md,
  },
  passwordInput: { paddingRight: sizes.field },
  visibility: {
    position: "absolute",
    top: 0,
    bottom: 0,
    right: 0,
    width: sizes.field,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.control,
  },
  iconTile: {
    width: sizes.action,
    height: sizes.action,
    borderRadius: radii.base,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  serviceCard: { gap: spacing.md },
  serviceText: { gap: spacing.xs },
  fill: { flex: 1 },
  selection: {
    minHeight: sizes.action,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xs,
    borderRadius: radii.base,
    justifyContent: "center",
    alignItems: "center",
  },
  selectionOption: { backgroundColor: colors.secondary },
  navigationItem: { gap: spacing.xs },
  navigationActive: { backgroundColor: colors.accent },
  tabActive: { ...shadows.card, backgroundColor: colors.card },
  loading: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    padding: spacing.md,
  },
});
