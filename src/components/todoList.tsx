import { useState } from "react";
import {
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// Define the type for a Todo item
interface Todo {
  id: string;
  text: string;
}

// Define the type for the renderTodo function parameter
interface TodoItemProps {
  item: Todo;
}

/**
 * Main Application Component
 * A functional React Native component managing a simple Task List.
 */
const TodoList = () => {
  // --- State Management ---

  // Stores current user input from the TextInput
  const [text, setText] = useState<string>("");

  // Collection of task objects (likely defined by a 'Todo' interface elsewhere)
  const [todos, setTodos] = useState<Todo[]>([]);

  // --- Logic / Handlers ---

  /**
   * Validates input and adds a new task to the list.
   * Uses spread operator to maintain immutability of the 'todos' array.
   */
  const addTodo = () => {
    // Prevent adding empty tasks or tasks containing only whitespace
    if (text.trim()) {
      setTodos([
        ...todos,
        {
          id: Date.now().toString(), // Generates a unique ID based on current timestamp
          text,
        },
      ]);
      setText(""); // Resets input field after successful addition
    }
  };

  /**
   * Removes a specific task by filtering out the matching ID.
   * @param id - The unique identifier of the task to delete
   */
  const removeTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  /**
   * Helper function to trigger task creation (used for keyboard 'done' action)
   */
  const handleSubmit = () => {
    addTodo();
  };

  // --- Rendering ---

  /**
   * Render function for FlatList items.
   * Wraps task text in a TouchableOpacity to allow deletion on tap.
   */
  const renderTodo = ({ item }: TodoItemProps) => (
    <TouchableOpacity
      onPress={() => removeTodo(item.id)} // Delete task when pressed
      style={styles.todoItem}
    >
      <Text style={styles.todoText}>{item.text}</Text>
    </TouchableOpacity>
  );

  return (
    <View>
      <Text style={styles.header}>To-Do List</Text>

      {/* Input section for new tasks */}
      <TextInput
        style={styles.input}
        value={text}
        onChangeText={setText} // Updates 'text' state on every keystroke
        placeholder="Add a new task"
        onSubmitEditing={handleSubmit} // Allows adding task via keyboard 'Enter'
        returnKeyType="done"
      />

      <Button title="Add Task" onPress={addTodo} />

      {/* Efficiently renders the scrollable list of tasks */}
      <FlatList
        data={todos}
        renderItem={renderTodo}
        keyExtractor={(item) => item.id} // Provides a unique key for list reconciliation
      />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  todoItem: {
    padding: 15,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  todoText: {
    fontSize: 18,
  },
});

export default TodoList;
