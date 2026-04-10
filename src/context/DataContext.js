import React, { createContext, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);

  const STORAGE_KEY = "TASKS";

  // SAVE helper
  const saveTasks = async (data) => {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    setTasks(data);
  };

  // FETCH
  const fetchTasks = async () => {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    if (data) {
      setTasks(JSON.parse(data));
    }
  };

  // ADD
  const addTask = async (text) => {
    if (!text.trim()) return;

    const newTask = {
      id: Date.now().toString(),
      title: text,
      completed: false,
    };

    const updated = [...tasks, newTask];
    await saveTasks(updated);
  };

  // TOGGLE
  const toggleTask = async (id) => {
    const updated = tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    );

    await saveTasks(updated);
  };

  // DELETE
  const deleteTask = async (id) => {
    const updated = tasks.filter(task => task.id !== id);
    await saveTasks(updated);
  };

  return (
    <DataContext.Provider value={{
      tasks,
      fetchTasks,
      addTask,
      toggleTask,
      deleteTask
    }}>
      {children}
    </DataContext.Provider>
  );
};