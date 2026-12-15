// Paleta verde-petróleo clara do APP-IHC com contraste WCAG AA >= 4,5:1 garantido

export const themePalette = {
  pageBg: "#EAF2EF",
  appBg: "#FBFDFB",
  cardBg: "#FFFFFF",
  classCardBg: "#F3F9F7",
  surfaceMuted: "#EEF4F2",
  border: "#D2E2DC",
  inputBorder: "#B9CEC7",

  ink: "#172420",
  muted: "#455C54",

  primary: "#14534E",
  primaryHover: "#0E3F3B",
  primaryOnDark: "#FFFFFF",
  primarySoftOnDark: "#D6EFE7",
  primaryAccentBg: "#E0F2EC",

  successBg: "#E6F4EC",
  successBorder: "#B7DFC8",
  successText: "#0F5132",

  warningBg: "#FDF3D7",
  warningBorder: "#EED28A",
  warningText: "#664500",

  dangerBg: "#FCE8EA",
  dangerBorder: "#F1B7BE",
  dangerText: "#842029",
  dangerSolid: "#9E212B",
  dangerOnSolid: "#FFFFFF",

  infoBg: "#E7F3FA",
  infoBorder: "#B8D9EE",
  infoText: "#0D4A6B",

  neutralBg: "#EBF1EF",
  neutralText: "#3B4F48",
};

export const contrastPairs = [
  ["Texto principal sobre fundo do app", themePalette.ink, themePalette.appBg],
  ["Texto principal sobre cartão", themePalette.ink, themePalette.cardBg],
  ["Texto secundário sobre fundo do app", themePalette.muted, themePalette.appBg],
  ["Texto secundário sobre superfície suave", themePalette.muted, themePalette.surfaceMuted],
  ["Botão primário verde-petróleo", themePalette.primaryOnDark, themePalette.primary],
  ["Subtítulo no cabeçalho verde-petróleo", themePalette.primarySoftOnDark, themePalette.primary],
  ["Destaque verde-petróleo sobre fundo menta", themePalette.primary, themePalette.primaryAccentBg],
  ["Estado Sucesso / Entrega recebida", themePalette.successText, themePalette.successBg],
  ["Estado Pendente / Aviso", themePalette.warningText, themePalette.warningBg],
  ["Estado Cancelada / Erro / Recusada", themePalette.dangerText, themePalette.dangerBg],
  ["Botão de ação destrutiva", themePalette.dangerOnSolid, themePalette.dangerSolid],
  ["Estado Informativo", themePalette.infoText, themePalette.infoBg],
  ["Estado Neutro / Encerrada", themePalette.neutralText, themePalette.neutralBg],
];

export function relativeLuminance(hex) {
  const clean = hex.replace("#", "");
  const channels = [0, 2, 4].map((idx) => {
    const v = parseInt(clean.slice(idx, idx + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

export function contrastRatio(fgHex, bgHex) {
  const l1 = relativeLuminance(fgHex);
  const l2 = relativeLuminance(bgHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}
