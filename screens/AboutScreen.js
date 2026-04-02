/*
* File: AboutScreen.js
* Author: Lennert Ádám
* Copyright: 2026, Lennert Ádám
* Group: Szoft II/N
* Date: 2026.04.02
* Github: https://github.com/lennertadam/
* Licenc: MIT
*/
import { StyleSheet, Text, View } from 'react-native'


const AboutScreen = ({ navigation }) => {
  return (
    <View>
      <Text style={styles.title}>Lennert Ádám</Text>
      <Text style={styles.title}> - SZOFT II/N - </Text>
      <Text style={styles.title}>2026-03-25</Text>
    </View>
  )
}

export default AboutScreen

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    textAlign: 'center'
  },
})