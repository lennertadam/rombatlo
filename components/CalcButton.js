/*
* File: CalcButton.js
* Author: Lennert Ádám
* Copyright: 2026, Lennert Ádám
* Group: Szoft II/N
* Date: 2026.04.02
* Github: https://github.com/lennertadam/
* Licenc: MIT
*/
import { StyleSheet, Text, TouchableHighlight} from 'react-native'

const CalcButton = ({onPress, title}) => {
  return (
    <TouchableHighlight
        style={styles.button}
        onPress={onPress}
    >
      <Text style={styles.title}>{title}</Text>
    </TouchableHighlight>
  )
}

export default CalcButton

const styles = StyleSheet.create({
    button: {
        backgroundColor: 'maroon',
        margin: 5,
        padding: 10,
        borderRadius: 5,
        boxShadow: '0px 0px 10px red'
    },
    title: {
        fontSize: 24,
        color: 'white',
        textAlign: 'center',
    },
})