import { icons } from "@/constants/icons";
import React from "react";
import { Image, TextInput, View } from "react-native";

// This component is a SearchBar that can be used to search for movies.
// It takes a placeholder text and an optional onPress function as props.
interface Props {
  placeholder: string;
  onPress?: () => void;
}

const SearchBar = ({ onPress, placeholder }: Props) => {
  return (
    <View className="flex-row items-center bg-dark-200 rounded-full px-5 py-4">
      <Image
        source={icons.search}
        className="size-5"
        resizeMode="contain"
        tintColor={"ab8bff"}
      />
      <TextInput
        onPress={onPress}
        placeholder={placeholder}
        value=""
        onChange={() => {}}
        className="flex-1 ml-2 text-white"
        placeholderTextColor={"#ab8bff"}
      />
    </View>
  );
};

export default SearchBar;
