
import React, { useState, useCallback } from "react";
import {
  StyleSheet,
  View,
  Platform,
  StatusBar as RNStatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Display from "./components/Display";
import Keypad from "./components/Keypad";
import { compute, formatResult, isOperator } from "./utils/calc";

export default function App() {
  const [display, setDisplay] = useState<string>("0");
  const [firstValue, setFirstValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForSecond, setWaitingForSecond] = useState<boolean>(false);
  const [justCalculated, setJustCalculated] = useState<boolean>(false); // nouveau

  const safeParse = (s: string) => {
    const n = parseFloat(s);
    return Number.isFinite(n) ? n : NaN;
  };

  const handleNumber = useCallback(
    (num: string) => {
      if (justCalculated && !waitingForSecond) {
        setDisplay(num === "." ? "0." : num);
        setJustCalculated(false);
        return;
      }

      if (waitingForSecond) {
        setDisplay(num === "." ? "0." : num);
        setWaitingForSecond(false);
        setJustCalculated(false);
        return;
      }

      if (num === "." && display.includes(".")) return;
      if (display === "0" && num !== ".") setDisplay(num);
      else setDisplay(display + num);
    },
    [display, waitingForSecond, justCalculated]
  );

  const handleOperator = useCallback(
    (op: string) => {
      if (display === "Error") return;

      const current = safeParse(display);
      if (!Number.isFinite(current)) {
        setDisplay("0");
        return;
      }

      if (firstValue === null) {
        setFirstValue(current);
      } else if (operator && !waitingForSecond) {
        const res = compute(firstValue, current, operator);
        const formatted = formatResult(res);
        setDisplay(formatted);

        if (formatted === "Error" || !Number.isFinite(res)) {
          // réinitialiser l'état en cas d'erreur (éviter NaN)
          setFirstValue(null);
          setOperator(null);
          setWaitingForSecond(false);
          setJustCalculated(true);
          return;
        }

        setFirstValue(Number(formatted));
      }

      setOperator(op);
      setWaitingForSecond(true);
      setJustCalculated(false);
    },
    [display, firstValue, operator, waitingForSecond]
  );

  const handleEqual = useCallback(() => {
    if (!operator || firstValue === null) return;

    if (display === "Error") return;

    const second = safeParse(display);
    if (!Number.isFinite(second)) {
      setDisplay("Error");
      setFirstValue(null);
      setOperator(null);
      setWaitingForSecond(false);
      setJustCalculated(true);
      return;
    }

    const res = compute(firstValue, second, operator);
    const formatted = formatResult(res);
    setDisplay(formatted);
    if (formatted === "Error" || !Number.isFinite(res)) {
      setFirstValue(null);
      setOperator(null);
      setWaitingForSecond(false);
    } else {
      setFirstValue(null);
      setOperator(null);
      setWaitingForSecond(false);
    }
    setJustCalculated(true);
  }, [firstValue, operator, display]);

  const handleClear = useCallback(() => {
    setDisplay("0");
    setFirstValue(null);
    setOperator(null);
    setWaitingForSecond(false);
    setJustCalculated(false);
  }, []);

  const handleDelete = useCallback(() => {
    if (justCalculated) {
      setDisplay("0");
      setJustCalculated(false);
      return;
    }
    setDisplay((prev) => (prev.length === 1 ? "0" : prev.slice(0, -1)));
  }, [justCalculated]);

  const onPress = useCallback(
    (label: string) => {
      if (label === "AC") return handleClear();
      if (label === "DEL") return handleDelete();
      if (label === "=") return handleEqual();
      if (isOperator(label)) return handleOperator(label);
      return handleNumber(label);
    },
    [handleClear, handleDelete, handleEqual, handleOperator, handleNumber]
  );

  const subValue =
    firstValue !== null && operator
      ? `${formatResult(firstValue)} ${operator}`
      : "";

  return (
    <>
      <RNStatusBar barStyle="light-content" translucent={false} />
      <SafeAreaView style={styles.container}>
        <View style={styles.inner}>
          <Display value={display} subValue={subValue} />
          <Keypad onPress={onPress} />
        </View>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    backgroundColor: "#1c192e",
    borderRadius: 25,
    padding: 8,
    margin: 8,
    paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight ?? 0 : 0,
  },
  inner: { padding: 12, flex: 1 },
});
