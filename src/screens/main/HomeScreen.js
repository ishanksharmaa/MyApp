import React, { useContext, useEffect, useState } from 'react';
import { View, TextInput, Button, FlatList, Text, TouchableOpacity } from 'react-native';
import { DataContext } from '../../context/DataContext';
import TaskItem from '../../components/cards/TaskItem';

export default function HomeScreen() {
    const { tasks, fetchTasks, addTask, toggleTask, deleteTask } = useContext(DataContext);
    const [input, setInput] = useState('');

    useEffect(() => {
        fetchTasks();
    }, []);
    return (
        <View style={{ flex: 1, padding: 20, marginTop: 40 }}>
            {/* INPUT */}
            <TextInput
                placeholder="Enter task"
                value={input}
                onChangeText={setInput}
                style={{ borderWidth: 1, marginBottom: 10, height: 50, padding: 10 }}
            />
            <Button title="Add" onPress={() => {
                addTask(input);
                setInput('');
            }} />

            {/* LIST */}
            <FlatList
                data={tasks}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <TaskItem
                        item={item}
                        onToggle={toggleTask}
                        onDelete={deleteTask}
                    />
                )}
            />
        </View>
    );
}