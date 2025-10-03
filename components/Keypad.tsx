
import React, { useCallback } from "react";
import {
  View,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextStyle,
} from "react-native";
import CalcButton from "./CalcButton";
import { isOperator } from "../utils/calc";

type Props = { onPress: (label: string) => void };

export default function Keypad({ onPress }: Props) {
  const handleLabelPress = useCallback(
    (label: string) => {
      onPress(label);
    },
    [onPress]
  );

  const rows = [
    ["AC", "/", "*", "DEL"],
    ["7", "8", "9", "-"],
    ["4", "5", "6", "+"],
    ["1", "2", "3", "."],
    ["0", "="],
  ];

  return (
    <View style={styles.container}>
      {rows.map((row, ri) => (
        <View key={`row-${ri}`} style={styles.row}>
          {row.map((label, ci) => {
            const specialStyle: StyleProp<ViewStyle> = [
              label === "AC" && styles.acButton,
              ["/", "*", "-", "+", ".", "DEL"].includes(label) &&
                styles.specialButton,
              label === "=" && styles.equalButton,
            ];

            const textStyle: StyleProp<TextStyle> = [
              label === "AC" && styles.acText,
              ["/", "*", "-", "+", ".", "DEL"].includes(label) && styles.opText,
            ];
            const flex = label === "0" || label === "=" ? 2 : 1;

            return (
              <CalcButton
                key={`${ri}-${ci}-${label}`}
                label={label}
                onPress={handleLabelPress}
                style={specialStyle}
                textStyle={textStyle}
                flex={flex}
              />
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: "100%" },
  row: { flexDirection: "row", marginBottom: 8 },
  acButton: { backgroundColor: "#ff9900" },
  specialButton: { backgroundColor: "#ff3352" },
  equalButton: { backgroundColor: "#00c99e" },
  acText: { color: "#fff", fontWeight: "700" },
  opText: { color: "#fff", fontWeight: "700" },
});
