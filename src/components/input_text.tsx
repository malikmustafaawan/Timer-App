import React from "react";
import { View, TextInput, Text } from "react-native";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";
import { Colors } from "../components/app_color";

export const CustomTextInput = ({
  label,
  placeholder,
  value,
  onChangeText,
  multiline = false,
  height,
}: any) => {
  return (
    <View style={{ marginBottom: hp("1%") }}>
      <Text
        style={{
          fontSize: hp("1.5%"),
          marginBottom: hp("0.5%"),
          color: Colors.black,
        }}
      >
        {label}
      </Text>

      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        multiline={multiline}
        textAlignVertical={multiline = "top"}
        style={{
          width: "100%",
          minHeight: multiline = hp("5%"),
          height: height ? height : undefined,
          borderWidth: 1,
          borderColor: Colors.borderColor,
          paddingHorizontal: wp("3%"),
          bottom:hp('2'),
          paddingVertical: multiline ? hp("1.5%") : 0,
          borderRadius: wp("3%"),
          backgroundColor: Colors.white,
          fontSize: hp("2%"),
        }}
        placeholderTextColor="#999"
      />
    </View>
  );
};
