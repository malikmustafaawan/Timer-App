import React from "react";
import { Text,  } from "react-native";



export const AppText = ({ children, size, weight, color, style, ...props}:any) => {
  return (
    <Text
      style={[
        { fontSize: size ?? 20, fontWeight: weight ?? 'normal', color: color ?? '#000' },
        style
      ]}
      {...props}
    >
      {children}
    </Text>
  );
};
