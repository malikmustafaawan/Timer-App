import { StyleSheet } from "react-native";
import { Colors } from "../app_color";

export const AppTextStyles = StyleSheet.create({
    text: {
        padding:2,
        alignContent:'center',
        alignItems:'center'
  },
  statusFontSize:{
    fontSize:10
  },
  fontSize:{
    fontSize:20
  },
  desFontSize:{
    fontSize:13,
    marginTop:8
  },
  priorityContainer: {
  backgroundColor: Colors.background,   
  paddingHorizontal: 10,
  paddingVertical: 3,
  borderRadius: 20,
  margin:4,
  justifyContent: "center",
  alignItems: "center",
},
priorityText: {
  fontSize: 13,
  color: "black",
  alignContent:'center',
  alignItems:'center'   
},
  detailTaskPadding:{
     paddingTop:0,
     paddingRight:15,
     paddingLeft:15,
     fontSize:20
  }

});