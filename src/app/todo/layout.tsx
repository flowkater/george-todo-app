import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
    Calendar,
    CheckCircle2,
    Inbox,
    LayoutGrid,
    ListTodo,
    Settings,
    User,
} from "lucide-react"
import Link from "next/link"

export default function TodoLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex min-h-screen w-full flex-col md:flex-row">
            <aside className="hidden w-64 flex-col border-r bg-muted/40 md:flex">
                <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
                    <Link href="/" className="flex items-center gap-2 font-semibold">
                        <CheckCircle2 className="h-6 w-6" />
                        <span className="">George Todo</span>
                    </Link>
                </div>
                <div className="flex-1 overflow-auto py-2">
                    <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
                        <Link
                            href="/todo"
                            className="flex items-center gap-3 rounded-lg bg-muted px-3 py-2 text-primary transition-all hover:text-primary"
                        >
                            <Inbox className="h-4 w-4" />
                            Inbox
                        </Link>
                        <Link
                            href="#"
                            className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
                        >
                            <Calendar className="h-4 w-4" />
                            Today
                        </Link>
                        <Link
                            href="#"
                            className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
                        >
                            <LayoutGrid className="h-4 w-4" />
                            Upcoming
                        </Link>
                        <Link
                            href="#"
                            className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
                        >
                            <ListTodo className="h-4 w-4" />
                            Filters
                        </Link>
                    </nav>
                    <Separator className="my-4" />
                    <div className="px-4 text-xs font-semibold text-muted-foreground mb-2">
                        Projects
                    </div>
                    <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
                        <Link
                            href="#"
                            className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
                        >
                            <span className="flex h-2 w-2 rounded-full bg-indigo-500" />
                            Personal
                        </Link>
                        <Link
                            href="#"
                            className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
                        >
                            <span className="flex h-2 w-2 rounded-full bg-rose-500" />
                            Work
                        </Link>
                    </nav>
                </div>
                <div className="mt-auto border-t p-4">
                    <div className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-all hover:text-primary cursor-pointer">
                        <User className="h-4 w-4" />
                        User Profile
                    </div>
                    <div className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-all hover:text-primary cursor-pointer">
                        <Settings className="h-4 w-4" />
                        Settings
                    </div>
                </div>
            </aside>
            <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
                {children}
            </main>
        </div>
    )
}
