import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Bell, 
  Calendar, 
  CheckCircle2, 
  ChevronDown, 
  Clock, 
  Filter, 
  Home, 
  LayoutDashboard, 
  MessageSquare, 
  MoreHorizontal, 
  Plus, 
  Search, 
  Settings, 
  UserCircle,
  X,
  Type,
  AlignLeft,
  Paperclip,
  Tag,
  User,
  Trash2,
  CalendarDays,
  ShieldAlert,
  Search as SearchIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/theme-toggle";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter,
  DialogTrigger
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";

// Mock Data
const initialColumns = [
  { id: "todo", title: "To Do", color: "bg-slate-500/20 text-slate-400 border-slate-500/30" },
  { id: "in-progress", title: "In Progress", color: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
  { id: "review", title: "In Review", color: "bg-amber-500/20 text-amber-400 border-amber-500/30" },
  { id: "done", title: "Done", color: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" }
];

const users = [
  { name: "John Doe", email: "john@company.com", avatar: "/avatars/01.png" },
  { name: "Jane Smith", email: "jane@company.com", avatar: "/avatars/02.png" },
  { name: "Bob Wilson", email: "bob@company.com", avatar: "/avatars/03.png" },
  { name: "Alice Brown", email: "alice@company.com", avatar: "/avatars/04.png" },
];

const mockComments = [
  {
    id: "c1",
    user: users[1],
    text: "I've started the preliminary research. Will share the document by EOD.",
    timestamp: "2 hours ago"
  },
  {
    id: "c2",
    user: users[0],
    text: "Great! Please make sure to include the pricing analysis for competitor B.",
    timestamp: "1 hour ago"
  },
  {
    id: "c3",
    user: users[1],
    text: "Noted. I'll add a section specifically for that.",
    timestamp: "45 minutes ago"
  }
];

const initialTasks = [
  { id: "1", columnId: "todo", title: "Competitor Research for V2", priority: "High", risk: "High", dueDate: "2026-03-20T10:00", tags: ["Research", "Design"], assignees: [users[0], users[1]], comments: 3, attachments: 1, description: "Perform deep analysis on key features of competitors A and B." },
  { id: "2", columnId: "todo", title: "Update API Documentation", priority: "Low", risk: "Low", dueDate: "2026-03-25T14:30", tags: ["Dev", "Docs"], assignees: [users[2]], comments: 0, attachments: 0, description: "Update /v2/auth endpoints to reflect recent schema changes." },
  { id: "3", columnId: "in-progress", title: "Implement OAuth2 Authentication", priority: "High", risk: "Highest", dueDate: "2026-03-15T09:00", tags: ["Backend", "Security"], assignees: [users[0], users[3]], comments: 12, attachments: 3, description: "Use Passport.js library for Google and GitHub OAuth integration." },
  { id: "4", columnId: "in-progress", title: "Landing Page Design", priority: "Medium", risk: "Medium", dueDate: "2026-03-18T16:00", tags: ["Design", "UI"], assignees: [users[1]], comments: 5, attachments: 8, description: "Create responsive design with focus on conversion rate." },
  { id: "5", columnId: "review", title: "Fix Safari Bug", priority: "High", risk: "Medium", dueDate: "2026-03-12T11:00", tags: ["Bug", "Frontend"], assignees: [users[2]], comments: 2, attachments: 1, description: "Z-index issue on mobile navigation menu in Safari iOS browser." },
  { id: "6", columnId: "done", title: "Setup CI/CD Pipeline", priority: "High", risk: "Low", dueDate: "2026-03-05T08:00", tags: ["DevOps"], assignees: [users[3]], comments: 0, attachments: 0, description: "Configure GitHub Actions for automatic deployment to staging." },
];

export default function Dashboard() {
  const [tasks, setTasks] = useState(initialTasks);
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newTask, setNewTask] = useState<any>({ title: '', columnId: 'todo', priority: 'Medium', risk: 'Not sure', dueDate: '', description: '', assignees: [] });
  const [checklists, setChecklists] = useState<any>({});
  const [isChecklistDialogOpen, setIsChecklistDialogOpen] = useState(false);
  const [newChecklistName, setNewChecklistName] = useState("");

  const addChecklist = () => {
    if (!newChecklistName || !selectedTask) return;
    const taskId = selectedTask.id;
    const newChecklist = {
      id: Math.random().toString(36).substr(2, 9),
      name: newChecklistName,
      items: []
    };
    setChecklists({
      ...checklists,
      [taskId]: [...(checklists[taskId] || []), newChecklist]
    });
    setNewChecklistName("");
    setIsChecklistDialogOpen(false);
  };

  const addChecklistItem = (checklistId: string) => {
    const taskId = selectedTask.id;
    const taskChecklists = [...(checklists[taskId] || [])];
    const checklistIndex = taskChecklists.findIndex(c => c.id === checklistId);
    if (checklistIndex === -1) return;

    taskChecklists[checklistIndex].items.push({
      id: Math.random().toString(36).substr(2, 9),
      text: "New Item",
      completed: false
    });
    setChecklists({ ...checklists, [taskId]: taskChecklists });
  };

  const handleAddTask = () => {
    if (!newTask.title) return;
    const task = {
      id: Math.random().toString(36).substr(2, 9),
      ...newTask,
      tags: ["New"],
      comments: 0,
      attachments: 0
    };
    setTasks([...tasks, task]);
    setIsAddModalOpen(false);
    setNewTask({ title: '', columnId: 'todo', priority: 'Medium', risk: 'Not sure', dueDate: '', description: '', assignees: [] });
  };

  const toggleMember = (user: any) => {
    const exists = newTask.assignees.find((a: any) => a.email === user.email);
    if (exists) {
      setNewTask({ ...newTask, assignees: newTask.assignees.filter((a: any) => a.email !== user.email) });
    } else {
      setNewTask({ ...newTask, assignees: [...newTask.assignees, user] });
    }
  };

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 bg-sidebar border-r border-border flex flex-col transition-all duration-300">
        <div className="h-16 flex items-center px-6 border-b border-border">
          <Link href="/dashboard" className="flex items-center gap-2 font-bold text-lg">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-primary-foreground" />
            </div>
            TaskFlow
          </Link>
        </div>

        <div className="p-4 flex-1 overflow-y-auto space-y-6">
          <div>
            <p className="px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Main</p>
            <nav className="space-y-1">
              <SidebarItem icon={<Home size={18} />} label="Home" />
              <SidebarItem icon={<LayoutDashboard size={18} />} label="Project Board" active />
              <SidebarItem icon={<MessageSquare size={18} />} label="Messages" badge="3" />
              <SidebarItem icon={<Calendar size={18} />} label="Schedule" />
            </nav>
          </div>

          <div>
            <div className="px-2 flex items-center justify-between text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
              <span>Team Projects</span>
              <Plus size={14} className="cursor-pointer hover:text-foreground" />
            </div>
            <nav className="space-y-1">
              <ProjectItem color="bg-primary" label="Mobile App v2.0" active />
              <ProjectItem color="bg-emerald-500" label="Website Redesign" />
              <ProjectItem color="bg-amber-500" label="Q3 Campaign" />
              <ProjectItem color="bg-purple-500" label="System Integration" />
            </nav>
          </div>
        </div>

        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-card cursor-pointer transition-colors">
            <Avatar className="h-9 w-9 border border-border">
              <AvatarFallback className="bg-primary/20 text-primary">BS</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">Budi Santoso</p>
              <p className="text-xs text-muted-foreground truncate">budi@company.com</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-16 flex items-center justify-between px-6 border-b border-border bg-background/50 backdrop-blur-md z-10">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-64 md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search tasks, projects, or comments..." 
                className="pl-9 h-10 bg-card border-transparent focus-visible:ring-1"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-primary ring-2 ring-background"></span>
            </Button>
            <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
              <DialogTrigger asChild>
                <Button className="hidden md:flex gap-2 shadow-lg shadow-primary/20">
                  <Plus className="w-4 h-4" />
                  New Task
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px] border-border bg-card">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold">Add New Task</DialogTitle>
                </DialogHeader>
                <div className="grid gap-6 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="title" className="text-sm font-medium">Task Title</Label>
                    <Input 
                      id="title" 
                      placeholder="Enter task title..." 
                      className="h-11 bg-background"
                      value={newTask.title}
                      onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium">Status</Label>
                      <Select value={newTask.columnId} onValueChange={(val) => setNewTask({...newTask, columnId: val})}>
                        <SelectTrigger className="h-11 bg-background">
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent className="bg-card border-border">
                          {initialColumns.map(col => (
                            <SelectItem key={col.id} value={col.id}>{col.title}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-medium">Priority</Label>
                      <Select value={newTask.priority} onValueChange={(val) => setNewTask({...newTask, priority: val})}>
                        <SelectTrigger className="h-11 bg-background">
                          <SelectValue placeholder="Select priority" />
                        </SelectTrigger>
                        <SelectContent className="bg-card border-border">
                          <SelectItem value="Low">Low</SelectItem>
                          <SelectItem value="Medium">Medium</SelectItem>
                          <SelectItem value="High">High</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium">Risk</Label>
                      <Select value={newTask.risk} onValueChange={(val) => setNewTask({...newTask, risk: val})}>
                        <SelectTrigger className="h-11 bg-background">
                          <SelectValue placeholder="Select risk" />
                        </SelectTrigger>
                        <SelectContent className="bg-card border-border">
                          <SelectItem value="Highest">Highest</SelectItem>
                          <SelectItem value="High">High</SelectItem>
                          <SelectItem value="Medium">Medium</SelectItem>
                          <SelectItem value="Low">Low</SelectItem>
                          <SelectItem value="Lowest">Lowest</SelectItem>
                          <SelectItem value="Not sure">Not sure</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-medium">Due Date & Time</Label>
                      <Input 
                        type="datetime-local" 
                        className="h-11 bg-background"
                        value={newTask.dueDate}
                        onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Members</Label>
                    <div className="flex flex-wrap gap-2 min-h-[44px] p-2 rounded-md border border-input bg-background items-center">
                      {newTask.assignees.map((a: any) => (
                        <Badge key={a.email} variant="secondary" className="gap-1 pr-1">
                          {a.name}
                          <button onClick={() => toggleMember(a)} className="hover:text-destructive">
                            <X size={14} />
                          </button>
                        </Badge>
                      ))}
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-7 w-7 rounded-full p-0">
                            <Plus size={16} />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="p-0 w-[200px]" align="start">
                          <Command>
                            <CommandInput placeholder="Search member..." />
                            <CommandList>
                              <CommandEmpty>No member found.</CommandEmpty>
                              <CommandGroup>
                                {users.map((user) => (
                                  <CommandItem
                                    key={user.email}
                                    onSelect={() => toggleMember(user)}
                                    className="flex items-center gap-2 cursor-pointer"
                                  >
                                    <Avatar className="h-6 w-6">
                                      <AvatarFallback>{user.name[0]}</AvatarFallback>
                                    </Avatar>
                                    <span>{user.name}</span>
                                    {newTask.assignees.find((a: any) => a.email === user.email) && (
                                      <CheckCircle2 size={14} className="ml-auto text-primary" />
                                    )}
                                  </CommandItem>
                                ))}
                              </CommandGroup>
                            </CommandList>
                          </Command>
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description" className="text-sm font-medium">Description</Label>
                    <Textarea 
                      id="description" 
                      placeholder="Add task details..." 
                      className="min-h-[100px] bg-background resize-none"
                      value={newTask.description}
                      onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="ghost" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
                  <Button onClick={handleAddTask}>Save Task</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </header>

        {/* Project Header */}
        <div className="px-6 py-8 border-b border-border bg-card/30">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <span>Team Projects</span>
                <span>/</span>
                <span className="text-foreground font-medium">Mobile App v2.0</span>
              </div>
              <h1 className="text-3xl font-bold tracking-tight">Sprint 12 Development</h1>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex -space-x-2 mr-4">
                {users.map((user, i) => (
                  <Avatar key={i} className="border-2 border-background w-8 h-8">
                    <AvatarFallback className="bg-slate-800 text-xs">{user.name[0]}</AvatarFallback>
                  </Avatar>
                ))}
              </div>
              
              <Button variant="outline" size="sm" className="gap-2 h-9 bg-card">
                <Filter className="w-4 h-4" />
                Filter
              </Button>
              <Button variant="outline" size="sm" className="gap-2 h-9 bg-card hidden md:flex">
                <Settings className="w-4 h-4" />
                Options
              </Button>
            </div>
          </div>
        </div>

        {/* Kanban Board */}
        <div className="flex-1 overflow-x-auto overflow-y-hidden bg-background">
          <div className="p-6 h-full flex gap-6 items-start w-max">
            {initialColumns.map((col, index) => (
              <motion.div 
                key={col.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="w-[320px] flex flex-col h-full max-h-full"
              >
                {/* Column Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{col.title}</h3>
                    <Badge variant="outline" className={`ml-1 ${col.color} border font-medium px-2 rounded-full`}>
                      {tasks.filter(t => t.columnId === col.id).length}
                    </Badge>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>

                {/* Cards Container */}
                <div className="flex-1 overflow-y-auto flex flex-col gap-3 pb-4 pr-2">
                  {tasks.filter(t => t.columnId === col.id).map(task => (
                    <div key={task.id} onClick={() => setSelectedTask(task)}>
                      <TaskCard task={task} />
                    </div>
                  ))}
                  
                  <Button 
                    variant="ghost" 
                    onClick={() => {
                      setNewTask({...newTask, columnId: col.id});
                      setIsAddModalOpen(true);
                    }}
                    className="w-full mt-2 border border-dashed border-border text-muted-foreground hover:text-foreground hover:border-primary/50 h-10"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Task
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      {/* Task Detail Modal */}
      <AnimatePresence>
        {selectedTask && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTask(null)}
              className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[100]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-2xl bg-card border-l border-border z-[101] shadow-2xl flex flex-col"
            >
              {/* Modal Header */}
              <div className="h-20 flex items-center justify-between px-8 border-b border-border bg-card/50">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-emerald-500" />
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-[10px] font-bold">
                      TASK-{selectedTask.id}
                    </Badge>
                  </div>
                  <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-medium ml-7">IN LIST "{initialColumns.find(c => c.id === selectedTask.columnId)?.title}"</span>
                </div>
                <div className="flex items-center gap-2">
                  <Dialog open={isChecklistDialogOpen} onOpenChange={setIsChecklistDialogOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" className="h-9 gap-2 bg-background font-semibold">
                        <CheckCircle2 size={16} />
                        Checklist
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[400px]">
                      <DialogHeader>
                        <DialogTitle>Add Checklist</DialogTitle>
                      </DialogHeader>
                      <div className="py-4 space-y-4">
                        <div className="space-y-2">
                          <Label>Title</Label>
                          <Input 
                            value={newChecklistName} 
                            onChange={(e) => setNewChecklistName(e.target.value)}
                            placeholder="Checklist"
                            className="h-11"
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button onClick={addChecklist}>Add</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                  <Button variant="outline" size="sm" className="h-9 gap-2 bg-background font-semibold">
                    <Paperclip size={16} />
                    Attachment
                  </Button>
                  <div className="w-px h-6 bg-border mx-2" />
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive transition-colors">
                    <Trash2 size={18} />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => setSelectedTask(null)} className="text-muted-foreground hover:text-foreground">
                    <X size={20} />
                  </Button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="flex-1 overflow-y-auto p-8 space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Type size={16} />
                    <span className="text-xs font-semibold uppercase tracking-wider">Task Title</span>
                  </div>
                  <h2 className="text-3xl font-bold leading-tight">{selectedTask.title}</h2>
                </div>

                  <div className="grid grid-cols-3 gap-6">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <User size={14} />
                        <span className="text-[10px] font-bold uppercase tracking-wider">Members</span>
                      </div>
                      <div className="flex -space-x-2">
                        {selectedTask.assignees.map((user: any, i: number) => (
                          <Avatar key={i} className="border-2 border-card h-8 w-8">
                            <AvatarFallback className="text-[10px]">{user.name[0]}</AvatarFallback>
                          </Avatar>
                        ))}
                        <Button variant="outline" size="icon" className="h-8 w-8 rounded-full border-dashed">
                          <Plus size={14} />
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Tag size={14} />
                        <span className="text-[10px] font-bold uppercase tracking-wider">Labels</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedTask.tags.map((tag: string) => (
                          <Badge key={tag} className="bg-blue-500/10 text-blue-500 border-blue-500/20 hover:bg-blue-500/20 transition-colors text-[10px] h-6">
                            {tag}
                          </Badge>
                        ))}
                        <Button variant="outline" size="icon" className="h-6 w-6 rounded-md border-dashed">
                          <Plus size={12} />
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <CalendarDays size={14} />
                        <span className="text-[10px] font-bold uppercase tracking-wider">Due Date</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" className="h-8 text-[10px] gap-2 bg-muted/30">
                          {selectedTask.dueDate ? new Date(selectedTask.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'Set date'}
                          <ChevronDown size={12} />
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-12">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <ShieldAlert size={14} />
                        <span className="text-xs font-semibold uppercase tracking-wider">Risk Level</span>
                      </div>
                      <Badge variant="outline" className="border-amber-500/50 text-amber-500 bg-amber-500/5 gap-2 py-1.5 px-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                        {selectedTask.risk || 'Medium'}
                      </Badge>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <LayoutDashboard size={14} />
                        <span className="text-xs font-semibold uppercase tracking-wider">Priority</span>
                      </div>
                      <Badge className="bg-primary/20 text-primary border-transparent py-1.5 px-3">
                        {selectedTask.priority}
                      </Badge>
                    </div>
                  </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <AlignLeft size={16} />
                    <span className="text-xs font-semibold uppercase tracking-wider">Description</span>
                  </div>
                  <div className="bg-muted/30 rounded-xl p-6 border border-border/50 group relative">
                    <p className="text-sm text-foreground/80 leading-relaxed">
                      {selectedTask.description || "No description provided for this task."}
                    </p>
                    <Button variant="secondary" size="sm" className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity h-8 font-semibold">
                      Edit
                    </Button>
                  </div>
                </div>

                {/* Checklists */}
                {(checklists[selectedTask.id] || []).map((checklist: any) => (
                  <div key={checklist.id} className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <CheckCircle2 size={16} />
                        <span className="text-sm font-bold text-foreground">{checklist.name}</span>
                      </div>
                      <Button variant="ghost" size="sm" className="h-8 text-muted-foreground hover:text-destructive font-semibold">
                        Delete
                      </Button>
                    </div>
                    
                    <div className="space-y-3 pl-6">
                      <div className="flex items-center gap-3 text-[10px] text-muted-foreground font-bold">
                        <span>0%</span>
                        <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-primary w-0 transition-all duration-500" />
                        </div>
                      </div>

                      {checklist.items.map((item: any) => (
                        <div key={item.id} className="flex items-center gap-3 group">
                          <div className="w-5 h-5 rounded border border-border flex items-center justify-center cursor-pointer hover:border-primary transition-colors">
                            {item.completed && <CheckCircle2 size={12} className="text-primary" />}
                          </div>
                          <span className="text-sm flex-1">{item.text}</span>
                        </div>
                      ))}

                      <Button 
                        variant="secondary" 
                        size="sm" 
                        onClick={() => addChecklistItem(checklist.id)}
                        className="h-9 px-4 font-semibold"
                      >
                        Add an item
                      </Button>
                    </div>
                  </div>
                ))}

                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MessageSquare size={16} />
                    <span className="text-xs font-semibold uppercase tracking-wider">Comments</span>
                  </div>
                  <div className="space-y-6">
                    {mockComments.map((comment) => (
                      <div key={comment.id} className="flex gap-4">
                        <Avatar className="h-8 w-8 shrink-0">
                          <AvatarFallback>{comment.user.name[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold">{comment.user.name}</span>
                            <span className="text-[10px] text-muted-foreground">{comment.timestamp}</span>
                          </div>
                          <div className="text-sm text-foreground/80 bg-muted/30 p-3 rounded-lg border border-border/50">
                            {comment.text}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Paperclip size={16} />
                    <span className="text-xs font-semibold uppercase tracking-wider">Attachments ({selectedTask.attachments})</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="aspect-video bg-muted rounded-lg flex items-center justify-center border border-dashed border-border hover:border-primary/50 transition-colors cursor-pointer group">
                      <Plus size={24} className="text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-border bg-card/50">
                <div className="flex gap-4">
                  <Avatar className="h-10 w-10 border border-border">
                    <AvatarFallback className="bg-primary/20 text-primary">BS</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 relative">
                    <Input placeholder="Write a comment..." className="h-12 pr-12 bg-background border-border" />
                    <Button variant="ghost" size="icon" className="absolute right-1 top-1 text-primary">
                      <MessageSquare size={18} />
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// Subcomponents
function SidebarItem({ icon, label, active, badge }: { icon: React.ReactNode, label: string, active?: boolean, badge?: string }) {
  return (
    <a href="#" className={`flex items-center justify-between px-3 py-2 rounded-lg transition-colors ${active ? 'bg-primary/10 text-primary font-medium' : 'text-muted-foreground hover:bg-card hover:text-foreground'}`}>
      <div className="flex items-center gap-3">
        {icon}
        <span className="text-sm">{label}</span>
      </div>
      {badge && (
        <span className="bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full">
          {badge}
        </span>
      )}
    </a>
  );
}

function ProjectItem({ color, label, active }: { color: string, label: string, active?: boolean }) {
  return (
    <a href="#" className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${active ? 'bg-card text-foreground font-medium' : 'text-muted-foreground hover:bg-card/50 hover:text-foreground'}`}>
      <div className={`w-2 h-2 rounded-full ${color}`}></div>
      <span className="text-sm truncate">{label}</span>
    </a>
  );
}

function TaskCard({ task }: { task: any }) {
  const priorityColor = {
    High: "text-destructive border-destructive/20 bg-destructive/10",
    Medium: "text-amber-500 border-amber-500/20 bg-amber-500/10",
    Low: "text-blue-500 border-blue-500/20 bg-blue-500/10"
  }[task.priority] || "text-slate-500 border-slate-500/20 bg-slate-500/10";

  return (
    <div className="bg-card border border-border rounded-xl p-4 cursor-pointer hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all group">
      <div className="flex justify-between items-start mb-3">
        <div className="flex flex-wrap gap-2">
          {task.tags.map((tag: string) => (
            <span key={tag} className="text-[10px] font-medium px-2 py-1 rounded bg-secondary text-secondary-foreground">
              {tag}
            </span>
          ))}
        </div>
        <button className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
          <MoreHorizontal size={16} />
        </button>
      </div>
      
      <h4 className="font-medium text-sm leading-snug mb-4 group-hover:text-primary transition-colors">{task.title}</h4>
      
      <div className="flex flex-wrap gap-2 mb-4">
        <span className={`text-[10px] font-bold px-2 py-1 rounded-md border ${priorityColor}`}>
          {task.priority}
        </span>
        {task.risk && (
          <span className="text-[10px] font-bold px-2 py-1 rounded-md border border-amber-500/20 bg-amber-500/10 text-amber-500 flex items-center gap-1">
            <ShieldAlert size={10} />
            {task.risk}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between mt-auto">
        <div className="flex items-center gap-3 text-muted-foreground">
          {task.comments > 0 && (
            <div className="flex items-center gap-1.5 text-xs">
              <MessageSquare size={14} />
              <span>{task.comments}</span>
            </div>
          )}
          {task.dueDate && (
            <div className="flex items-center gap-1.5 text-xs">
              <Clock size={14} />
              <span className="text-[10px]">{new Date(task.dueDate).toLocaleDateString()}</span>
            </div>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            {task.assignees.map((user: any, i: number) => (
              <Avatar key={i} className="w-6 h-6 border-2 border-card">
                <AvatarFallback className="bg-muted text-[10px] text-foreground">{user.name[0]}</AvatarFallback>
              </Avatar>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
