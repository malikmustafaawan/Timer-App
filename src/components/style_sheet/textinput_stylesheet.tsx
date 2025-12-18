import { StyleSheet } from "react-native";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";

export const InputTextStyles = StyleSheet.create({
  label: {
    fontSize: hp("2%"),      
    fontWeight: "600",
  },
  input: {
    
    borderColor: "#ccc",
    borderRadius: wp("2%"),    
    paddingHorizontal: wp("1%"), 
    paddingVertical: hp("2.5%"),
    backgroundColor: "#fff",
    fontSize: hp("3%"),        
  },
  inputContainer: {
    height:hp('10%'),
    width:wp('90%'),
    borderRadius: wp("2%"),
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginBottom: hp("2%"),     
    paddingHorizontal: wp("2%"), 
    paddingVertical: hp("1%"),  
  },
});
