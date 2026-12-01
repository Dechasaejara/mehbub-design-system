import React, { createContext, useContext, useMemo } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  type ViewProps,
  type TextInputProps,
} from "react-native";
import {
  defaultTheme,
  resolveTheme,
  type AgencyTheme,
  type ThemeMode,
} from "@dechasaejara/themes";

const ThemeContext = createContext<AgencyTheme>(defaultTheme);

export function AgencyNativeProvider({
  theme = defaultTheme,
  mode = "light",
  children,
  style,
}: {
  theme?: AgencyTheme;
  mode?: ThemeMode;
  children: React.ReactNode;
  style?: ViewProps["style"];
}) {
  const resolved = useMemo(() => resolveTheme(theme, mode), [theme, mode]);
  return (
    <ThemeContext.Provider value={resolved}>
      <View
        style={[
          { flex: 1, backgroundColor: resolved.colors.background },
          style,
        ]}
      >
        {children}
      </View>
    </ThemeContext.Provider>
  );
}
export function useAgencyNativeTheme() {
  return useContext(ThemeContext);
}

function radiusValue(value: string, fallback = 0): number {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}
function shadowStyle(theme: AgencyTheme, name: string) {
  const shadow = theme.shadows?.[name];
  return shadow
    ? {
        shadowColor: shadow.color,
        shadowOffset: { width: shadow.offsetX, height: shadow.offsetY },
        shadowOpacity: shadow.opacity,
        shadowRadius: shadow.blur,
        elevation: Math.max(1, Math.round(shadow.blur / 2)),
      }
    : {};
}

export function Card({ children, style, ...props }: ViewProps) {
  const theme = useAgencyNativeTheme();
  const spacing = theme.spacing?.[4] ?? 16;
  const padding = theme.components?.card?.padding ?? spacing;
  return (
    <View
      style={[
        styles.card,
        {
          padding: typeof padding === "number" ? padding : radiusValue(padding),
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          borderRadius: radiusValue(
            theme.components?.card?.radius ?? theme.radius.lg,
            radiusValue(theme.radius.lg, 12),
          ),
        },
        shadowStyle(theme, "sm"),
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}

export type NativeButtonProps = {
  title: string;
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  accessibilityLabel?: string;
};

export function Button({
  title,
  onPress,
  disabled = false,
  loading = false,
  variant = "primary",
  size = "md",
  accessibilityLabel,
}: NativeButtonProps) {
  const theme = useAgencyNativeTheme();
  const button = theme.components?.button;
  const isDisabled = disabled || loading;
  const label = accessibilityLabel ?? title;

  const variantStyle = (() => {
    switch (variant) {
      case "secondary":
        return {
          backgroundColor: theme.colors.surface,
          borderWidth: 1,
          borderColor: theme.colors.border,
          textColor: theme.colors.text,
        };
      case "ghost":
        return {
          backgroundColor: "transparent",
          borderWidth: 0,
          textColor: theme.colors.primary,
        };
      default:
        return {
          backgroundColor: theme.colors.primary,
          borderWidth: 0,
          textColor: theme.colors.onPrimary,
        };
    }
  })();

  const sizeStyle = (() => {
    switch (size) {
      case "sm":
        return {
          paddingHorizontal: 12,
          paddingVertical: 8,
          fontSize: 14,
          minHeight: 44,
        };
      case "lg":
        return {
          paddingHorizontal: 20,
          paddingVertical: 14,
          fontSize: 17,
          minHeight: 48,
        };
      default:
        return {
          paddingHorizontal: radiusValue(button?.paddingX ?? "18px"),
          paddingVertical: radiusValue(button?.paddingY ?? "12px"),
          fontSize: 16,
          minHeight: 44,
        };
    }
  })();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading || undefined }}
      accessibilityLabel={label}
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: variantStyle.backgroundColor,
          borderRadius: radiusValue(
            button?.radius ?? theme.radius.md,
            radiusValue(theme.radius.md, 8),
          ),
          borderWidth: variantStyle.borderWidth,
          borderColor: variantStyle.borderColor ?? theme.colors.border,
          paddingHorizontal: sizeStyle.paddingHorizontal,
          paddingVertical: sizeStyle.paddingVertical,
          minHeight: sizeStyle.minHeight,
          opacity: isDisabled ? 0.5 : pressed ? 0.8 : 1,
        },
      ]}
    >
      <Text
        style={{
          color: variantStyle.textColor,
          fontWeight: "600",
          fontSize: sizeStyle.fontSize,
        }}
      >
        {title}
        {loading ? " (Loading)" : ""}
      </Text>
    </Pressable>
  );
}

export function Input({ placeholder, ...props }: TextInputProps) {
  const theme = useAgencyNativeTheme();
  const input = theme.components?.input;
  return (
    <TextInput
      placeholder={placeholder}
      placeholderTextColor={theme.colors.muted}
      accessibilityLabel={props.accessibilityLabel ?? placeholder}
      style={[
        styles.input,
        {
          color: theme.colors.text,
          backgroundColor: theme.colors.background,
          borderColor: theme.colors.border,
          borderRadius: radiusValue(
            input?.radius ?? theme.radius.md,
            radiusValue(theme.radius.md, 8),
          ),
          paddingHorizontal: radiusValue(input?.paddingX ?? "12px"),
          paddingVertical: radiusValue(input?.paddingY ?? "10px"),
        },
        props.style,
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, marginVertical: 8 },
  button: { alignItems: "center", justifyContent: "center" },
  input: { minHeight: 44, borderWidth: 1 },
});
