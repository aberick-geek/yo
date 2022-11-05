import React from 'react'
import { View, StyleSheet, Text } from 'react-native'
import { TextInput as Input } from 'react-native-paper'
import { theme } from '../core/theme'

export default function TextInput({ iconName, errorText, description, ...props }) {
  return (
    <View style={styles.container}>
      <Input
        style={styles.input}
        selectionColor={theme.colors.primary}
        underlineColor="transparent"
        mode="outlined"
        {...props}
      />
      {description && !errorText ? (
        <Text style={styles.description}>{description}</Text>
      ) : null}
      {errorText ? <Text style={styles.error}>{errorText}</Text> : null}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginVertical: 2,
    paddingVertical: 10
  },
  input: {
    backgroundColor: theme.colors.surface,
  },
  description: {
    fontSize: 16,
    color: theme.colors.primary,
    alignSelf: 'flex-end',
    marginRight: 10,
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: theme.colors.surface,
    paddingHorizontal: 2
  },
  error: {
    fontSize: 13,
    color: theme.colors.error,
    paddingTop: 3,
  },
})
