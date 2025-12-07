import { supabase } from '../lib/supabaseClient';

export default async function Home() {
  const { data: todos } = await supabase.from('todos').select('*');

  return (
    <main style={{ padding: 20 }}>
      <h1>My Todos</h1>
      <ul>
        {todos?.map(todo => (
          <li key={todo.id}>{todo.task}</li>
        ))}
      </ul>
    </main>
  );
}