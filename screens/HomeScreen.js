/*
* File: HomeScreen.js
* Author: Lennert Ádám
* Copyright: 2026, Lennert Ádám
* Group: Szoft II/N
* Date: 2026.04.02
* Github: https://github.com/lennertadam/
* Licenc: MIT
*/
import { Button, StyleSheet, Text, View } from 'react-native'

const HomeScreen = ({ navigation }) => {
  return (
    <View>
      <Text style={styles.title}>Rombusz terülétenének számítása</Text>

      <View style={styles.buttonContainer}>
        <Button 
            title="Rombusz"
            onPress={() => navigation.navigate('Rhombus')}
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button 
            title="Névjegy"
            onPress={() => navigation.navigate('About')}
        />
      </View>
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
    buttonContainer: {
        margin: 5,
    },
    title: {
      fontSize: 24,
      padding:5,
      textAlign: 'center',
    }
})