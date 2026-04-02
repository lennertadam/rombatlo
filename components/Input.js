/*
* File: Input.js
* Author: Lennert Ádám
* Copyright: 2026, Lennert Ádám
* Group: Szoft II/N
* Date: 2026.04.02
* Github: https://github.com/lennertadam/
* Licenc: MIT
*/
import { StyleSheet, Text, TextInput, View } from 'react-native'

const Input = ({title, onChangeText, value}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <TextInput 
        style={styles.input}
        title={title}
        onChangeText={onChangeText}
        value={value}
      />
    </View>
  )
}

export default Input

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    color: 'maroon',
  },
  input: {
    borderColor: 'red',
    borderWidth: 1,
    borderRadius: 5,
    backgroundColor: 'white',
    fontSize: 24,
  }
})