
import React from 'react';
import { View, Text, StyleSheet, ScrollView, useWindowDimensions } from 'react-native';

type Props = {
  value: string;
  subValue?: string;
};

export default function Display({ value, subValue = '' }: Props) {
  const { height } = useWindowDimensions();
  const minHeight = Math.max(100, Math.min(220, Math.round(height * 0.18)));

  return (
    <View style={[styles.container, { minHeight }]}>
      <Text
        numberOfLines={1}
        style={styles.subText}
        accessibilityLabel={`Opération en cours : ${subValue || 'aucune'}`}
      >
        {subValue}
      </Text>

      {}
      <ScrollView
        horizontal
        contentContainerStyle={styles.valueScroll}
        showsHorizontalScrollIndicator={false}
        alwaysBounceHorizontal={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text
          numberOfLines={1}
          adjustsFontSizeToFit
          allowFontScaling
          style={styles.text}
          accessibilityLabel={`Valeur actuelle : ${value}`}
        >
          {value}
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#11213d',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    marginBottom: 18,
    paddingVertical: 10,
  },
  subText: {
    color: '#9aa6b2',
    fontSize: 16,
    alignSelf: 'flex-end',
  },
  valueScroll: {
    flexGrow: 1,
    justifyContent: 'flex-end',
  },
  text: {
    color: '#dbeafe',
    fontSize: 48,
    fontWeight: '600',
    includeFontPadding: false,
  },
});
