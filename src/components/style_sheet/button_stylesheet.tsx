import { StyleSheet } from "react-native";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";


export const AppButtonStyles = StyleSheet.create({
    button: {
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
  },
    floatingButton: {
    position: "absolute",
    bottom: hp("10%"),          
    right: wp("4%"),            
    borderRadius: wp("10%"),    
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
    justifyContent: "center",
    alignItems: "center",
  },
    text: {
    color: "white",
    fontSize: 25,
    fontWeight: "bold",
  },
  rowButton:{
    flexDirection:'row',
    justifyContent: "space-between",
    marginVertical: 3
  },
  margin:{
     paddingTop:40
  }
});