import { db } from "#/db";
import { todos } from "#/db/schema";
import { createServerFn } from "@tanstack/react-start";

const getAllTodos = createServerFn().handler(async () => {
    const todosData = await db.select().from(todos)
    return todosData
})

export { getAllTodos }