/*
* File: RhombusScreen.js
* Author: Lennert Ádám
* Copyright: 2026, Lennert Ádám
* Group: Szoft II/N
* Date: 2026.04.02
* Github: https://github.com/lennertadam/
* Licenc: MIT
*/
import { useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { calcArea } from '../calculations/Rhombus'
import Input from '../components/Input'
import CalcButton from '../components/CalcButton'


const RhombusScreen = ({ navigation }) => {

    const [diagonalA, setDiagonalA] = useState()
    const [diagonalB, setDiagonalB] = useState()
    const [area, setArea] = useState()

    function startCalc(){
        const result=calcArea(Number(diagonalA),Number(diagonalB))
        setArea(result.toFixed(2))
    }

  return (
    <View style={styles.container}>

        <Input title="A Átló" onChangeText={aDiag => setDiagonalA(aDiag)}/>
        <Input title="B Átló" onChangeText={bDiag => setDiagonalB(bDiag)}/>

        <CalcButton title="Számít" onPress={() => startCalc()}/>

        <Input title="Terület" value={area}/>

    </View>
  )
}

export default RhombusScreen

const styles = StyleSheet.create({
  container: {margin: 15,padding: 15,backgroundColor: 'brown',borderRadius: 3,}
})