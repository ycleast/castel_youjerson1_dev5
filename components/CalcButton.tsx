
import React, { useState } from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextStyle,
} from "react-native";

type Props = {
  label: string;
  onPress: (label: string) => void;
  type?: "number" | "operator" | "function";
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  flex?: number;
  disabled?: boolean;
};

function CalcButtonComponent({
  label,
  onPress,
  type = "number",
  style,
  textStyle,
  flex = 1,
  disabled = false,
}: Props) {
  const [buttonHeight, setButtonHeight] = useState(0);

  const fontSize = buttonHeight ? Math.floor(buttonHeight * 0.5) : 24;

  return (
    <TouchableOpacity
      style={[styles.button, styles[type], style, { flex }]}
      onPress={() => !disabled && onPress(label)}
      activeOpacity={0.7}
      onLayout={(e) => setButtonHeight(e.nativeEvent.layout.height)}
      accessibilityRole="button"
      accessibilityLabel={`Bouton ${label}`}
      disabled={disabled}
      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
    >
      <Text
        style={[styles.text, textStyle]}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.6}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const CalcButton = React.memo(CalcButtonComponent, (prevProps, nextProps) => {
  return (
    prevProps.label === nextProps.label &&
    prevProps.onPress === nextProps.onPress &&
    prevProps.type === nextProps.type &&
    prevProps.flex === nextProps.flex &&
    prevProps.disabled === nextProps.disabled &&
    prevProps.style === nextProps.style &&
    prevProps.textStyle === nextProps.textStyle
  );
});

export default CalcButton;

const styles = StyleSheet.create({
  button: {
    flex: 1,
    height: 92,
    margin: 6,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  number: { backgroundColor: "#003561" },
  operator: {},
  function: {},
  text: {
    fontSize: 24,
    fontWeight: "600",
    color: "#f1f5f9",
    textAlign: "center",
  },
});
