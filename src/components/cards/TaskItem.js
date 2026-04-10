import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

export default function TaskItem({ item, onToggle, onDelete }) {
  return (
    <View style={{ flexDirection: 'row', marginTop: 10 }}>

      {/* TOGGLE */}
      <TouchableOpacity onPress={() => onToggle(item.id)}>
        <Text>{item.completed ? '✔️' : '⬜'}</Text>
      </TouchableOpacity>

      {/* TEXT */}
      <Text
        style={{
          flex: 1,
          marginLeft: 10,
          textDecorationLine: item.completed ? 'line-through' : 'none'
        }}
      >
        {item.title}
      </Text>

      {/* DELETE */}
      <TouchableOpacity onPress={() => onDelete(item.id)}>
        <Text>❌</Text>
      </TouchableOpacity>

    </View>
  );
}