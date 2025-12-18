import { StyleSheet } from "react-native";

export const AppStyles = StyleSheet.create({
    taskCard: {
      width: '99%',
      height:75,
  backgroundColor: '#fff',
  padding: 10,
  marginVertical: 5,
  borderRadius: 10,
  shadowColor: '#000',
  shadowOpacity: 0.1,
  shadowOffset: { width: 0, height: 1 },
  shadowRadius: 2,
  elevation: 2,
  
},
  
rowTask: {
  flexDirection: "row",
  justifyContent: "flex-start",
  
  alignItems: "center",
  flexWrap: "nowrap",
  },
  columnTask: {
  flexDirection: "column",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "nowrap",
  },
  taskText: {
    fontSize: 10,
  },
})