import { View, Text, TouchableOpacity } from "react-native";
import { AppbarStyles } from "./style_sheet/appbar_stylesheet";

export const AppBar = ({ title, leftIcon, rightIcon, onLeftPress, onRightPress }: any) => {
  return (
    <View style={AppbarStyles.container}>
      
      <TouchableOpacity style={AppbarStyles.iconContainer} onPress={onLeftPress}>
  {leftIcon}
</TouchableOpacity>

<View style={AppbarStyles.centerBox}>
  <Text style={AppbarStyles.title}>{title}</Text>
</View>

<TouchableOpacity style={AppbarStyles.iconContainer} onPress={onRightPress}>
  {rightIcon}
</TouchableOpacity>

    </View>
  );
};
