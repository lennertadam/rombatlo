/*
* File: App.js
* Author: Lennert Ádám
* Copyright: 2026, Lennert Ádám
* Group: Szoft II/N
* Date: 2026.04.02
* Github: https://github.com/lennertadam/
* Licenc: MIT
*/

import { NavigationContainer } from '@react-navigation/native';
import RouteStack from './RouteStack';

export default function App() {
  return (
    <NavigationContainer>
      <RouteStack />
    </NavigationContainer>
  );
}