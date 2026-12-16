export const colors = {
  background: "#FDFEFF",
  page: "#EBF0F6",
  foreground: "#15202D",
  mutedForeground: "#586475",
  card: "#FFFFFF",
  classCard: "#F4F8FC",
  border: "#D9DFE6",
  input: "#CDD7E3",
  primary: "#2C3D51",
  header: "#2B3C50",
  onHeader: "#F9FCFF",
  primaryStrong: "#1F2C3B",
  primaryForeground: "#F9FCFF",
  primarySoft: "#D1E0F1",
  secondary: "#EEF2F7",
  muted: "#EFF3F7",
  accent: "#E4EEF9",
  success: "#145B39",
  successSoft: "#DCF6E5",
  warning: "#7D541A",
  warningSoft: "#FEF0D4",
  info: "#0F5C80",
  infoSoft: "#DFF2FD",
  destructive: "#AC3031",
  destructiveSoft: "#FFE7E4",
  destructiveForeground: "#FFFAFA",
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
};
export const radii = { base: 14, control: 18, card: 22, shell: 32, pill: 999 };
export const sizes = {
  action: 44,
  headerAction: 48,
  headerBrand: 28,
  field: 48,
  fieldInset: 14,
  textarea: 112,
  content: 540,
  icon: 20,
};

export const typography = {
  heading: { fontFamily: "Manrope_800ExtraBold", fontSize: 18, lineHeight: 28 },
  body: { fontFamily: "Manrope_400Regular", fontSize: 16, lineHeight: 24 },
  field: { fontFamily: "Manrope_500Medium", fontSize: 16, lineHeight: 24 },
  label: { fontFamily: "Manrope_700Bold", fontSize: 14, lineHeight: 20 },
  caption: { fontFamily: "Manrope_400Regular", fontSize: 12, lineHeight: 16 },
  eyebrow: { fontFamily: "Manrope_800ExtraBold", fontSize: 12, lineHeight: 16 },
};

export const shadows = {
  card: {
    shadowColor: colors.foreground,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    shadowOpacity: 0.03,
    elevation: 1,
  },
  button: {
    shadowColor: colors.primaryStrong,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    shadowOpacity: 0.22,
    elevation: 2,
  },
};
