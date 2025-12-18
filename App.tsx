import React from "react";
import { NavigationContainer } from "@react-navigation/native";

import { AppStack } from "./src/screens/navigation";
import { Provider } from "react-redux";
import { store } from "./src/redux/store/timer_store";


export default function App() {
  return (
    <Provider store={store}>
    <NavigationContainer>
      <AppStack />
    </NavigationContainer>
    </Provider>
  );
}
