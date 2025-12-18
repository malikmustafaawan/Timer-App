import { StyleSheet } from "react-native";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Colors } from "../app_color";

export const AppbarStyles = StyleSheet.create({
  container: {
    height: hp("10%"),
    backgroundColor: Colors.appBarBackground,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: wp("5%"),
    elevation: 4,
    justifyContent: "space-between",
  },
  iconContainer: {
    width: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  centerBox: {
    flex: 1,
    alignItems: "center",
  },

  title: {    
    color: "white",
    fontSize: wp("5%"),
    fontWeight: "bold",
    textAlign: "center",
  },
});
