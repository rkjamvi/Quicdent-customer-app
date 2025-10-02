import { View, Text, TextInput,StyleSheet } from "react-native";
export const InputField = ({ label, value, onChangeText, onFocus, onBlur, isFocused }) => (
  <View>
    <Text style={styles.inputLabel}>{label}</Text>
    <TextInput
      style={[
        styles.inputComp,
        {
          borderBottomWidth: 1,
          borderBottomColor: isFocused ? '#7a3288' : '#000',
        },
      ]}
      placeholder={`${label}`}
      value={value}
      onChangeText={onChangeText}
      onFocus={onFocus}
      onBlur={onBlur}
    />
  </View>
);

const styles = StyleSheet.create({
    inputLabel:{
         textAlign: 'center',
    fontSize:16
    },
    inputComp:{
            width: '100%',
    },
})
