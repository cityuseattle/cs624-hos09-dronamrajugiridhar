
import React, { Component } from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  StatusBar,
} from 'react-native';

const API_URL = 'https://cityutodoapi.azurewebsites.net/todos';

export default class App extends Component {

  constructor(props) {
    super(props);

    this.state = {
      inputValue: '',
      todos: [],
      type: 'All',
      loading: true,
      error: '',
    };
  }

  // Load Todos when the application starts
  componentDidMount() {
    this.fetchTodos();
  }

  // Retrieve Todos from Azure REST API
  fetchTodos = async () => {
    try {
      this.setState({
        loading: true,
        error: '',
      });

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      const todos = await response.json();

      if (!Array.isArray(todos)) {
        throw new Error('Invalid Todo response from server.');
      }

      this.setState({
        todos: todos,
        loading: false,
      });

    } catch (error) {
      console.error('Error fetching Todos:', error);

      this.setState({
        error: error.message,
        loading: false,
      });
    }
  };

  // Add a new Todo locally
  submitTodo = () => {
    const title = this.state.inputValue.trim();

    if (!title) {
      return;
    }

    const nextIndex = this.state.todos.reduce(
      (max, todo) => Math.max(max, Number(todo.todoIndex) || 0),
      0
    ) + 1;

    const newTodo = {
      _id: `local-${Date.now()}`,
      title: title,
      todoIndex: nextIndex,
      complete: false,
    };

    this.setState((previousState) => ({
      todos: [...previousState.todos, newTodo],
      inputValue: '',
      type: 'All',
    }));
  };

  // Mark a Todo as complete or active
  toggleComplete = (id) => {
    this.setState((previousState) => ({
      todos: previousState.todos.map((todo) =>
        todo._id === id
          ? { ...todo, complete: !todo.complete }
          : todo
      ),
    }));
  };

  // Delete a Todo locally
  deleteTodo = (id) => {
    this.setState((previousState) => ({
      todos: previousState.todos.filter(
        (todo) => todo._id !== id
      ),
    }));
  };

  // Change the Todo filter
  setType = (type) => {
    this.setState({ type });
  };

  // Display Todo records based on the selected filter
  getFilteredTodos = () => {
    const { todos, type } = this.state;

    if (type === 'Active') {
      return todos.filter((todo) => !todo.complete);
    }

    if (type === 'Complete') {
      return todos.filter((todo) => todo.complete);
    }

    return todos;
  };

  // Render an individual Todo
  renderTodo = (todo) => {
    return (
      <View key={todo._id} style={styles.todoCard}>

        <Text
          style={[
            styles.todoTitle,
            todo.complete && styles.completedTitle,
          ]}
        >
          {todo.title}
        </Text>

        <View style={styles.actions}>

          <Pressable
            onPress={() => this.toggleComplete(todo._id)}
            style={styles.doneButton}
          >
            <Text style={styles.doneText}>
              {todo.complete ? 'Undo' : 'Done'}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => this.deleteTodo(todo._id)}
            style={styles.deleteButton}
          >
            <Text style={styles.deleteText}>
              Delete
            </Text>
          </Pressable>

        </View>
      </View>
    );
  };

  render() {
    const { inputValue, type, loading, error } = this.state;

    const filteredTodos = this.getFilteredTodos();

    return (
      <SafeAreaView style={styles.container}>

        <StatusBar barStyle="dark-content" />

        {/* Application Heading */}
        <Text style={styles.heading}>
          todos
        </Text>

        {/* Input Section */}
        <View style={styles.inputContainer}>

          <TextInput
            style={styles.input}
            placeholder="What needs to be done?"
            placeholderTextColor="#999999"
            value={inputValue}
            onChangeText={(value) =>
              this.setState({ inputValue: value })
            }
            onSubmitEditing={this.submitTodo}
            returnKeyType="done"
          />

          <Pressable
            style={styles.submitButton}
            onPress={this.submitTodo}
          >
            <Text style={styles.submitText}>
              Submit
            </Text>
          </Pressable>

        </View>

        {/* Loading Indicator */}
        {loading && (
          <View style={styles.center}>
            <ActivityIndicator size="large" color="#5146A5" />
            <Text style={styles.statusText}>
              Loading Todos...
            </Text>
          </View>
        )}

        {/* Error Message */}
        {!loading && error !== '' && (
          <View style={styles.center}>
            <Text style={styles.errorText}>
              {error}
            </Text>

            <Pressable
              style={styles.retryButton}
              onPress={this.fetchTodos}
            >
              <Text style={styles.retryText}>
                Retry
              </Text>
            </Pressable>
          </View>
        )}

        {/* Todo List */}
        {!loading && error === '' && (
          <ScrollView
            style={styles.todoList}
            contentContainerStyle={styles.todoListContent}
            keyboardShouldPersistTaps="handled"
          >
            {filteredTodos.length === 0 ? (
              <Text style={styles.emptyText}>
                No Todos available.
              </Text>
            ) : (
              filteredTodos.map((todo) =>
                this.renderTodo(todo)
              )
            )}
          </ScrollView>
        )}

        {/* Bottom Filter Navigation */}
        <View style={styles.filterContainer}>

          {['All', 'Active', 'Complete'].map((filter) => (
            <Pressable
              key={filter}
              onPress={() => this.setType(filter)}
              style={[
                styles.filterButton,
                type === filter && styles.selectedFilter,
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  type === filter && styles.selectedFilterText,
                ]}
              >
                {filter}
              </Text>
            </Pressable>
          ))}

        </View>

      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F7F5F7',
    paddingTop: 15,
  },

  heading: {
    fontSize: 48,
    fontWeight: '200',
    color: '#D8D1D8',
    textAlign: 'center',
    marginTop: 15,
    marginBottom: 15,
  },

  inputContainer: {
    marginHorizontal: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 10,
    elevation: 2,
  },

  input: {
    fontSize: 16,
    padding: 12,
    color: '#333333',
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },

  submitButton: {
    backgroundColor: '#FFFFFF',
    padding: 13,
    marginTop: 8,
    borderRadius: 6,
    alignItems: 'center',
  },

  submitText: {
    color: '#555555',
    fontSize: 16,
    fontWeight: '600',
  },

  todoList: {
    flex: 1,
    marginTop: 12,
    marginHorizontal: 20,
  },

  todoListContent: {
    paddingBottom: 15,
  },

  todoCard: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    marginBottom: 8,
    borderRadius: 7,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 1,
  },

  todoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    flex: 1,
    marginRight: 8,
  },

  completedTitle: {
    textDecorationLine: 'line-through',
    color: '#999999',
  },

  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  doneButton: {
    paddingHorizontal: 7,
    paddingVertical: 6,
  },

  doneText: {
    color: '#5B9B70',
    fontSize: 12,
    fontWeight: 'bold',
  },

  deleteButton: {
    paddingHorizontal: 7,
    paddingVertical: 6,
  },

  deleteText: {
    color: '#B46D6D',
    fontSize: 12,
  },

  filterContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
    paddingVertical: 12,
  },

  filterButton: {
    flex: 1,
    alignItems: 'center',
    padding: 10,
  },

  selectedFilter: {
    borderTopWidth: 2,
    borderTopColor: '#5146A5',
  },

  filterText: {
    color: '#888888',
    fontSize: 14,
  },

  selectedFilterText: {
    color: '#5146A5',
    fontWeight: 'bold',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  statusText: {
    marginTop: 10,
    color: '#777777',
  },

  errorText: {
    color: 'red',
    textAlign: 'center',
  },

  retryButton: {
    padding: 12,
    marginTop: 10,
  },

  retryText: {
    color: '#5146A5',
    fontWeight: 'bold',
  },

  emptyText: {
    textAlign: 'center',
    color: '#999999',
    marginTop: 30,
  },

});
