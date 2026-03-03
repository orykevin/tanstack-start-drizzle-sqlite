import { getAllTodos } from '#/server/todos'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: App,
  loader: async () => {
    return await getAllTodos()
  }
})

function App() {
  const todos = Route.useLoaderData()
  return (
    <main className="page-wrap px-4 pb-8 pt-14">
      {todos.map((todo: any) => (
        <div key={todo.id}>{todo.title}</div>
      ))}
    </main>
  )
}
