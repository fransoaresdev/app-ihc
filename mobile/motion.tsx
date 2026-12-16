import React, {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
} from "react";
import {
  AccessibilityInfo,
  Animated,
  Easing,
  type StyleProp,
  type ViewStyle,
} from "react-native";

export const motion = {
  duration: {
    instant: 100,
    fast: 150,
    standard: 250,
    smooth: 300,
    slow: 350,
    detail: 280,
    tab: 180,
    dialog: 200,
  },
  distance: { extraSmall: 4, small: 8, medium: 12, large: 16 },
  scale: { pressed: 0.97, normal: 1, dialogInitial: 0.96 },
  opacity: {
    hidden: 0,
    visible: 1,
    pressed: 0.85,
    surface: 0.72,
    backdrop: 0.6,
  },
  easing: {
    standard: Easing.inOut(Easing.ease),
    enter: Easing.out(Easing.ease),
    exit: Easing.in(Easing.ease),
    linear: Easing.linear,
  },
  list: { interval: 40, limit: 3 },
};

export type Transition =
  | "startup"
  | "signedIn"
  | "home"
  | "detail"
  | "service"
  | "tab"
  | "filter"
  | "back"
  | "fade"
  | "card"
  | "dialog";

const presets = {
  startup: { duration: motion.duration.slow },
  signedIn: { duration: motion.duration.smooth },
  home: { duration: motion.duration.standard, y: motion.distance.medium },
  detail: { duration: motion.duration.detail, x: motion.distance.large },
  service: { duration: motion.duration.standard, x: motion.distance.large },
  tab: { duration: motion.duration.tab },
  filter: { duration: motion.duration.standard, y: motion.distance.small },
  back: { duration: motion.duration.standard, x: -motion.distance.large },
  fade: { duration: motion.duration.fast },
  card: { duration: motion.duration.fast, y: motion.distance.extraSmall },
  dialog: {
    duration: motion.duration.dialog,
    scale: motion.scale.dialogInitial,
  },
} satisfies Record<
  Transition,
  { duration: number; x?: number; y?: number; scale?: number }
>;

const ReducedMotion = createContext<boolean | null>(null);
export const NavigationMotion = createContext<Transition>("home");

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [reduced, setReduced] = useState<boolean | null>(null);
  useEffect(() => {
    let active = true;
    let changed = false;
    const subscription = AccessibilityInfo.addEventListener(
      "reduceMotionChanged",
      (value) => {
        changed = true;
        setReduced(value);
      },
    );
    AccessibilityInfo.isReduceMotionEnabled()
      .then((value) => {
        if (active && !changed) setReduced(value);
      })
      .catch(() => {
        if (active && !changed) setReduced(true);
      });
    return () => {
      active = false;
      subscription.remove();
    };
  }, []);
  return (
    <ReducedMotion.Provider value={reduced}>{children}</ReducedMotion.Provider>
  );
}

export function useReducedMotion() {
  return useContext(ReducedMotion) !== false;
}

export function animate(
  value: Animated.Value,
  toValue: number,
  duration: number,
  easing = motion.easing.standard,
  delay = 0,
) {
  return Animated.timing(value, {
    toValue,
    duration,
    easing,
    delay,
    useNativeDriver: true,
    isInteraction: false,
  });
}

export function MotionView({
  transition,
  style,
  children,
  delay = 0,
  motionKey,
}: {
  transition: Transition;
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
  delay?: number;
  motionKey?: string | boolean;
}) {
  const preference = useContext(ReducedMotion);
  const [progress] = useState(
    () => new Animated.Value(preference === false ? 0 : 1),
  );
  const [preset] = useState<{
    duration: number;
    x?: number;
    y?: number;
    scale?: number;
  }>(() => presets[transition]);
  useLayoutEffect(() => {
    if (preference !== false) {
      progress.setValue(1);
      return;
    }
    progress.setValue(motion.opacity.hidden);
    const animation = animate(
      progress,
      1,
      preset.duration,
      motion.easing.enter,
      delay,
    );
    animation.start();
    return () => animation.stop();
  }, [preference, progress, preset, delay, motionKey]);

  const transform = [
    {
      translateX: progress.interpolate({
        inputRange: [0, 1],
        outputRange: [preset.x ?? 0, 0],
      }),
    },
    {
      translateY: progress.interpolate({
        inputRange: [0, 1],
        outputRange: [preset.y ?? 0, 0],
      }),
    },
    {
      scale: progress.interpolate({
        inputRange: [0, 1],
        outputRange: [preset.scale ?? motion.scale.normal, motion.scale.normal],
      }),
    },
  ];
  return (
    <Animated.View
      style={[
        style,
        preference === false && {
          opacity: progress.interpolate({
            inputRange: [0, 1],
            outputRange: [
              transition === "card" || transition === "dialog"
                ? motion.opacity.hidden
                : motion.opacity.surface,
              motion.opacity.visible,
            ],
          }),
          transform,
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}
