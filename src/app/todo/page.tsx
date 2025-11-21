"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { MoreHorizontal, Plus, Trash2, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface Todo {
    id: string
    title: string
    completed: boolean
    label?: string
}

const initialTodos: Todo[] = [
    { id: "GEO-1", title: "Research Shadcn UI components", completed: true, label: "Design" },
    { id: "GEO-2", title: "Set up Next.js project", completed: true, label: "Dev" },
    { id: "GEO-3", title: "Implement Authentication views", completed: false, label: "Feature" },
    { id: "GEO-4", title: "Build Todo list interface", completed: false, label: "Feature" },
]

export default function TodoPage() {
    const [todos, setTodos] = useState<Todo[]>(initialTodos)
    const [newTodo, setNewTodo] = useState("")

    const addTodo = (e: React.FormEvent) => {
        e.preventDefault()
        if (!newTodo.trim()) return
        const todo: Todo = {
            id: `GEO-${todos.length + 1}`,
            title: newTodo,
            completed: false,
            label: "Task",
        }
        setTodos([...todos, todo])
        setNewTodo("")
    }

    const toggleTodo = (id: string) => {
        setTodos(
            todos.map((todo) =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        )
    }

    const deleteTodo = (id: string) => {
        setTodos(todos.filter((todo) => todo.id !== id))
    }

    return (
        <div className="flex flex-col h-full">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-semibold tracking-tight">Inbox</h1>
                <div className="flex items-center gap-2">
                    <Button size="sm" variant="outline">
                        Filter
                    </Button>
                    <Button size="sm">
                        New Issue
                    </Button>
                </div>
            </div>

            <div className="flex-1 overflow-auto rounded-lg border bg-card text-card-foreground shadow-sm">
                <div className="p-0">
                    {todos.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-64 text-muted-foreground">
                            <p>No tasks found</p>
                        </div>
                    ) : (
                        <div className="divide-y">
                            {todos.map((todo) => (
                                <div
                                    key={todo.id}
                                    className="group flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
                                >
                                    <div className="flex items-center gap-4 flex-1">
                                        <Checkbox
                                            checked={todo.completed}
                                            onCheckedChange={() => toggleTodo(todo.id)}
                                            className="data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
                                        />
                                        <span className="text-xs font-mono text-muted-foreground w-12">
                                            {todo.id}
                                        </span>
                                        <span
                                            className={cn(
                                                "font-medium transition-all",
                                                todo.completed && "text-muted-foreground line-through"
                                            )}
                                        >
                                            {todo.title}
                                        </span>
                                        {todo.label && (
                                            <span className="ml-auto mr-4 inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80">
                                                {todo.label}
                                            </span>
                                        )}
                                    </div>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="opacity-0 group-hover:opacity-100 transition-opacity"
                                            >
                                                <MoreHorizontal className="h-4 w-4" />
                                                <span className="sr-only">Actions</span>
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem onClick={() => deleteTodo(todo.id)} className="text-destructive focus:text-destructive">
                                                <Trash2 className="mr-2 h-4 w-4" />
                                                Delete
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <div className="mt-4">
                <form onSubmit={addTodo} className="relative">
                    <Plus className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                        value={newTodo}
                        onChange={(e) => setNewTodo(e.target.value)}
                        placeholder="Add a new task..."
                        className="pl-9"
                    />
                </form>
            </div>
        </div>
    )
}
