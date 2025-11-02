const { useState } = React;
const TodoList = () => {
    const [todos, setTodos] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const handleInputChange = (event) => {
        setInputValue(event.target.value);
    };
    const addTodo = () => {
        if (inputValue.trim() === '') return;
        setTodos([...todos, {
            id: Date.now(),
            text: inputValue,
            completed: false
        }]);
        setInputValue('');
    };
    const toggleTodo = (id) => {
        setTodos(todos.map(todo => 
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };
    const deleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    };
    return (
        <div className="todo-container">
            <h1 className="todo-title">待办事项</h1>
            <div className="input-container">
                <input
                    type="text"
                    className="todo-input"
                    value={inputValue}
                    onChange={handleInputChange}
                    onKeyPress={handleKeyPress}
                    placeholder="输入待办事项"
                />
                <button onClick={addTodo} className="add-button">添加</button>
            </div>
            <ul className="todo-list">
                {todos.map(todo => (
                    <li key={todo.id} className="todo-item">
                        <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => toggleTodo(todo.id)}
                        />
                        <span className={todo.completed ? "todo-text completed-text" : "todo-text"}>
                            {todo.text}
                        </span>
                        <button onClick={() => deleteTodo(todo.id)} className="delete-button">
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};
ReactDOM.createRoot(document.getElementById('root')).render(<TodoList />);