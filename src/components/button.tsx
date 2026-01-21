import React from "react";
import { TouchableOpacity, } from "react-native";
import { AppText } from "./text";
import { heightPercentageToDP as hp } from "react-native-responsive-screen";


const AppButton = ({ title, onPress, style, color, height, width }:any) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        {
          backgroundColor: color,
          height: height,
          width: width,
          justifyContent: "center",
          alignItems: "center",
          borderRadius: hp('1%'),
      
        },
        style,  
      ]}
    >
      <AppText style={{ fontSize: hp('2%'), color: "white" }}>{title}</AppText>
    </TouchableOpacity>
  );
};

export default AppButton;
