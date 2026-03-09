import type { CSSProperties } from 'react';
import { theme as antdTheme } from 'antd';

const THEME_PRESET_MAP = {
  yellow: '#FFC622',
  blue: '#1677FF',
  green: '#07C160',
} as const;

export const DEFAULT_PRIMARY_COLOR = THEME_PRESET_MAP.yellow;
export const DEFAULT_ERROR_COLOR = '#EC0000';
export const DEFAULT_DANGER_COLOR = '236 0 0';
const DEFAULT_TEXT_RGB = { r: 51, g: 51, b: 51 };
const DEFAULT_TEXT_COLOR = '51 51 51';
const DEFAULT_TEXT_COLOR_COMMA = '51, 51, 51';
const WHITE_TEXT_RGB = { r: 255, g: 255, b: 255 };
const WHITE_TEXT_COLOR = '255 255 255';
const WHITE_TEXT_COLOR_COMMA = '255, 255, 255';

const TEXT_COLOR_PRESET_MAP: Record<string, string> = {
  FFC622: DEFAULT_TEXT_COLOR,
};

const normalizeHexColor = (value: string): string | null => {
  const raw = value.trim();
  if (!raw) return null;
  const cleaned = raw.startsWith('#') ? raw.slice(1) : raw;

  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    const expanded = cleaned
      .split('')
      .map((char) => `${char}${char}`)
      .join('');
    return `#${expanded.toUpperCase()}`;
  }

  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return `#${cleaned.toUpperCase()}`;
  }

  return null;
};

const hexToRgb = (value: string): { r: number; g: number; b: number } | null => {
  const normalized = normalizeHexColor(value);
  if (!normalized) return null;

  const hex = normalized.slice(1);
  return {
    r: Number.parseInt(hex.slice(0, 2), 16),
    g: Number.parseInt(hex.slice(2, 4), 16),
    b: Number.parseInt(hex.slice(4, 6), 16),
  };
};

const rgbToLuminance = (rgb: { r: number; g: number; b: number }): number => {
  const toLinear = (value: number) => {
    const srgb = value / 255;
    return srgb <= 0.03928 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
  };
  const r = toLinear(rgb.r);
  const g = toLinear(rgb.g);
  const b = toLinear(rgb.b);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const getContrastRatio = (luminanceA: number, luminanceB: number): number => {
  const lighter = Math.max(luminanceA, luminanceB);
  const darker = Math.min(luminanceA, luminanceB);
  return (lighter + 0.05) / (darker + 0.05);
};

const getReadableTextColor = (primaryColor: string, rgb: { r: number; g: number; b: number }) => {
  const key = primaryColor.replace('#', '').toUpperCase();
  const preset = TEXT_COLOR_PRESET_MAP[key];
  if (preset) {
    return {
      text: preset,
      textComma: preset.replace(/\s+/g, ', '),
    };
  }

  const backgroundLuminance = rgbToLuminance(rgb);
  const defaultTextLuminance = rgbToLuminance(DEFAULT_TEXT_RGB);
  const whiteTextLuminance = rgbToLuminance(WHITE_TEXT_RGB);

  const contrastWithDefault = getContrastRatio(backgroundLuminance, defaultTextLuminance);
  const contrastWithWhite = getContrastRatio(backgroundLuminance, whiteTextLuminance);
  const useDefault = contrastWithDefault >= contrastWithWhite;
  const text = useDefault ? DEFAULT_TEXT_COLOR : WHITE_TEXT_COLOR;
  return {
    text,
    textComma: useDefault ? DEFAULT_TEXT_COLOR_COMMA : WHITE_TEXT_COLOR_COMMA,
  };
};

const getAntdToken = (primaryColor: string) => {
  try {
    return antdTheme.getDesignToken({ token: { colorPrimary: primaryColor } });
  } catch (error) {
    return null;
  }
};

const getAntdContrastTextColor = (primaryColor: string) => {
  const token = getAntdToken(primaryColor);
  const textColor = token?.colorTextLightSolid;
  const rgb = parseColorInput(textColor);
  if (!rgb) return null;
  return {
    text: formatRgbSpace(rgb),
    textComma: formatRgbComma(rgb),
  };
};

const getAntdPrimaryColor = (primaryColor: string) => {
  const token = getAntdToken(primaryColor);
  return token?.colorPrimary || primaryColor;
};

const parseColorInput = (value?: string): { r: number; g: number; b: number } | null => {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith('#')) {
    return hexToRgb(trimmed);
  }

  if (/^rgb/i.test(trimmed)) {
    const matches = trimmed.match(/rgba?\(([^)]+)\)/i);
    if (!matches?.[1]) return null;
    const parts = matches[1].split(',').map((part) => part.trim());
    if (parts.length < 3) return null;
    const r = Number.parseInt(parts[0], 10);
    const g = Number.parseInt(parts[1], 10);
    const b = Number.parseInt(parts[2], 10);
    if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return null;
    return { r, g, b };
  }

  const parts = trimmed.includes(',')
    ? trimmed.split(',').map((part) => part.trim())
    : trimmed.split(/\s+/);
  if (parts.length < 3) return null;
  const r = Number.parseInt(parts[0], 10);
  const g = Number.parseInt(parts[1], 10);
  const b = Number.parseInt(parts[2], 10);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return null;
  return { r, g, b };
};

const formatRgbSpace = (rgb: { r: number; g: number; b: number }) =>
  `${rgb.r} ${rgb.g} ${rgb.b}`;

const formatRgbComma = (rgb: { r: number; g: number; b: number }) =>
  `${rgb.r}, ${rgb.g}, ${rgb.b}`;

const mixRgbWithWhite = (rgb: { r: number; g: number; b: number }, alpha: number) => {
  const clampAlpha = Math.min(Math.max(alpha, 0), 1);
  const mix = (value: number) => Math.round(value * clampAlpha + 255 * (1 - clampAlpha));
  return {
    r: mix(rgb.r),
    g: mix(rgb.g),
    b: mix(rgb.b),
  };
};

export const resolvePrimaryColor = (value?: string): string => {
  if (!value) return DEFAULT_PRIMARY_COLOR;
  const trimmed = value.trim();
  if (!trimmed) return DEFAULT_PRIMARY_COLOR;

  const preset = THEME_PRESET_MAP[trimmed.toLowerCase() as keyof typeof THEME_PRESET_MAP];
  if (preset) return preset;

  return normalizeHexColor(trimmed) ?? DEFAULT_PRIMARY_COLOR;
};

type ThemeCssOptions = {
  contrastTextColor?: string;
};

export const getThemeCssVars = (value?: string, options?: ThemeCssOptions): CSSProperties => {
  const primaryColor = resolvePrimaryColor(value);
  const antdPrimaryColor = getAntdPrimaryColor(primaryColor);
  const rgb = hexToRgb(antdPrimaryColor) || hexToRgb(DEFAULT_PRIMARY_COLOR);
  const { r, g, b } = rgb || { r: 255, g: 198, b: 34 };
  const highlightRgb = mixRgbWithWhite({ r, g, b }, 0.3);
  const calculated =
    getAntdContrastTextColor(antdPrimaryColor) || getReadableTextColor(primaryColor, { r, g, b });
  const overrideRgb = parseColorInput(options?.contrastTextColor);
  const text = overrideRgb ? formatRgbSpace(overrideRgb) : calculated.text;
  const textComma = overrideRgb ? formatRgbComma(overrideRgb) : calculated.textComma;

  return {
    '--primary-color': `${r} ${g} ${b}`,
    '--primary-color-comma': `${r}, ${g}, ${b}`,
    '--primary-color-30': `${highlightRgb.r} ${highlightRgb.g} ${highlightRgb.b}`,
    '--primary-color-30-comma': `${highlightRgb.r}, ${highlightRgb.g}, ${highlightRgb.b}`,
    '--primary-text-color': DEFAULT_TEXT_COLOR,
    '--primary-text-color-comma': DEFAULT_TEXT_COLOR_COMMA,
    '--primary-contrast-text-color': text,
    '--primary-contrast-text-color-comma': textComma,
    '--primary-danger-color': DEFAULT_DANGER_COLOR,
    '--primary-danger-color-comma': '236, 0, 0',
  } as CSSProperties;
};

const parseRgbParts = (value?: string): { r: number; g: number; b: number } | null => {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  const parts = trimmed.includes(',')
    ? trimmed.split(',').map((part) => part.trim())
    : trimmed.split(/\s+/);
  if (parts.length < 3) return null;
  const r = Number.parseInt(parts[0], 10);
  const g = Number.parseInt(parts[1], 10);
  const b = Number.parseInt(parts[2], 10);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return null;
  return { r, g, b };
};

const rgbToHex = ({ r, g, b }: { r: number; g: number; b: number }): string => {
  const toHex = (value: number) => value.toString(16).padStart(2, '0').toUpperCase();
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
};

export const getPrimaryColorFromTheme = (theme?: CSSProperties | string): string => {
  if (!theme) return DEFAULT_PRIMARY_COLOR;
  if (typeof theme === 'string') return resolvePrimaryColor(theme);
  const themeMap = theme as Record<string, string | undefined>;
  const rgb =
    parseRgbParts(themeMap['--primary-color']) || parseRgbParts(themeMap['--primary-color-comma']);
  if (rgb) return rgbToHex(rgb);

  if (typeof theme.color === 'string') {
    return resolvePrimaryColor(theme.color);
  }

  return DEFAULT_PRIMARY_COLOR;
};

export const normalizeThemeValue = (theme?: CSSProperties | string): CSSProperties => {
  if (!theme) return getThemeCssVars(DEFAULT_PRIMARY_COLOR);
  if (typeof theme === 'string') return getThemeCssVars(theme);
  const hasEntries = Object.keys(theme).length > 0;
  return hasEntries ? theme : getThemeCssVars(DEFAULT_PRIMARY_COLOR);
};
