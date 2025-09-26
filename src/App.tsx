import { useTodos } from './hooks/useTodos';
import { TodoForm } from './components/TodoForm/TodoForm';
import { TodoList } from './components/TodoList/TodoList';
import { Filter } from './components/Filter/Filter';
import './styles/variables.css';
import './styles/base.css';
import './App.css';

function App() {
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    activeTodosCount,
    totalTodosCount
  } = useTodos();

  return (
    <div className="app">
      <h1 className="app__title">Список задач</h1>
      
      <TodoForm onAdd={addTodo} />
      
      <div className="app__stats">
        <span className='app__text'>Осталось задач: {activeTodosCount}</span>
        {totalTodosCount > 0 && (
          <span>Всего задач: {totalTodosCount}</span>
        )}
      </div>
      
      <Filter currentFilter={filter} onFilterChange={setFilter} />
      
      <TodoList
        todos={todos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />
    </div>
  );
}

export default App;