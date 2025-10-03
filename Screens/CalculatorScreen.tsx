import React, { useCallback, useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
  Platform,
  Text,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Display from '../components/Display';
import Keypad from '../components/Keypad';

const isOperator = (label: string) => ['+', '-', '*', '/', '='].includes(label);

export default function CalculatorScreen() {
  const [value, setValue] = useState<string>('0');
  const [subValue, setSubValue] = useState<string>('');
  const exprRef = useRef<string>('');
  const resetAll = useCallback(() => {
    setValue('0');
    setSubValue('');
    exprRef.current = '';
  }, []);

  const deleteOne = useCallback(() => {
    setValue((v) => {
      if (v.length <= 1) return '0';
      return v.slice(0, -1);
    });
  }, []);

  const handleOperator = useCallback((op: string) => {
    const current = value;
    if (current === '') return;

    exprRef.current = exprRef.current + current + op;
    setSubValue(`${current} ${op}`);
    setValue('0');
  }, [value]);

  const handleEquals = useCallback(() => {
    try {
      const expression = exprRef.current + value;
      const result = eval(expression);
      const resultStr = String(result);
      setValue(resultStr);
      setSubValue('');
      exprRef.current = '';
    } catch (err) {
      setValue('Error');
      setSubValue('');
      exprRef.current = '';
    }
  }, [value]);

  const handleNumber = useCallback((label: string) => {
    setValue((v) => {
      if (v === '0' && label !== '.') return label; // remplacer 0 initial
      if (label === '.' && v.includes('.')) return v;
      return v + label;
    });
  }, []);

  const onPress = useCallback((label: string) => {
    if (label === 'AC') {
      resetAll();
      return;
    }
    if (label === 'DEL') {
      deleteOne();
      return;
    }
    if (label === '=') {
      handleEquals();
      return;
    }
    if (isOperator(label)) {
      handleOperator(label);
      return;
    }
    handleNumber(label);
  }, [resetAll, deleteOne, handleEquals, handleOperator, handleNumber]);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#071624" />
      <View style={styles.container}>
        <Display value={value} subValue={subValue} />
        <View style={styles.keypadContainer}>
          <Keypad onPress={onPress} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#071624',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
    padding: 16,
    justifyContent: 'flex-end',
  },
  keypadContainer: {
    flex: 1,
    justifyContent: 'space-between',
    width: '100%',
    backgroundColor: '#1c192e',
    borderRadius: 12,
    padding: 8,
    marginBottom: Platform.OS === 'android' ? 16 : 0,
  },
});
