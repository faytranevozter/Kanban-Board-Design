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
  CalendarDays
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

// Mock Data
const initialColumns = [
  { id: "todo", title: "Akan Dikerjakan", color: "bg-slate-500/20 text-slate-400 border-slate-500/30" },
  { id: "in-progress", title: "Sedang Dikerjakan", color: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
  { id: "review", title: "Dalam Ulasan", color: "bg-amber-500/20 text-amber-400 border-amber-500/30" },
  { id: "done", title: "Selesai", color: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" }
];

const initialTasks = [
  { id: "1", columnId: "todo", title: "Riset Kompetitor untuk V2", priority: "High", tags: ["Research", "Design"], assignees: ["/avatars/01.png", "/avatars/02.png"], comments: 3, attachments: 1, description: "Lakukan analisis mendalam terhadap fitur-fitur utama kompetitor A dan B." },
  { id: "2", columnId: "todo", title: "Update Dokumentasi API", priority: "Low", tags: ["Dev", "Docs"], assignees: ["/avatars/03.png"], comments: 0, attachments: 0, description: "Perbarui endpoint /v2/auth untuk mencerminkan perubahan skema terbaru." },
  { id: "3", columnId: "in-progress", title: "Implementasi Authentication Oauth2", priority: "High", tags: ["Backend", "Security"], assignees: ["/avatars/01.png", "/avatars/04.png"], comments: 12, attachments: 3, description: "Gunakan library Passport.js untuk integrasi Google dan GitHub OAuth." },
  { id: "4", columnId: "in-progress", title: "Desain Halaman Landing Page", priority: "Medium", tags: ["Design", "UI"], assignees: ["/avatars/02.png"], comments: 5, attachments: 8, description: "Buat desain responsif dengan fokus pada conversion rate." },
  { id: "5", columnId: "review", title: "Memperbaiki Bug di Safari", priority: "High", tags: ["Bug", "Frontend"], assignees: ["/avatars/03.png"], comments: 2, attachments: 1, description: "Z-index issue pada mobile navigation menu di browser Safari iOS." },
  { id: "6", columnId: "done", title: "Setup CI/CD Pipeline", priority: "High", tags: ["DevOps"], assignees: ["/avatars/04.png"], comments: 0, attachments: 0, description: "Konfigurasi GitHub Actions untuk deployment otomatis ke staging." },
];

export default function Dashboard() {
  const [tasks, setTasks] = useState(initialTasks);
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', columnId: 'todo', priority: 'Medium', description: '' });

  const handleAddTask = () => {
    if (!newTask.title) return;
    const task = {
      id: Math.random().toString(36).substr(2, 9),
      ...newTask,
      tags: ["New"],
      assignees: ["/avatars/01.png"],
      comments: 0,
      attachments: 0
    };
    setTasks([...tasks, task]);
    setIsAddModalOpen(false);
    setNewTask({ title: '', columnId: 'todo', priority: 'Medium', description: '' });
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
            <p className="px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Utama</p>
            <nav className="space-y-1">
              <SidebarItem icon={<Home size={18} />} label="Beranda" />
              <SidebarItem icon={<LayoutDashboard size={18} />} label="Papan Proyek" active />
              <SidebarItem icon={<MessageSquare size={18} />} label="Pesan" badge="3" />
              <SidebarItem icon={<Calendar size={18} />} label="Jadwal" />
            </nav>
          </div>

          <div>
            <div className="px-2 flex items-center justify-between text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
              <span>Proyek Tim</span>
              <Plus size={14} className="cursor-pointer hover:text-foreground" />
            </div>
            <nav className="space-y-1">
              <ProjectItem color="bg-primary" label="Aplikasi Mobile v2.0" active />
              <ProjectItem color="bg-emerald-500" label="Redesain Website" />
              <ProjectItem color="bg-amber-500" label="Kampanye Q3" />
              <ProjectItem color="bg-purple-500" label="Integrasi Sistem" />
            </nav>
          </div>
        </div>

        <div className="p-4 border-t border-border">
          <nav className="space-y-1 mb-4">
            <SidebarItem icon={<Settings size={18} />} label="Pengaturan" />
          </nav>
          <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-card cursor-pointer transition-colors">
            <Avatar className="h-9 w-9 border border-border">
              <AvatarFallback className="bg-primary/20 text-primary">BS</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">Budi Santoso</p>
              <p className="text-xs text-muted-foreground truncate">budi@perusahaan.com</p>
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
                placeholder="Cari tugas, proyek, atau komentar..." 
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
                  Tugas Baru
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px] border-border bg-card">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold">Tambah Tugas Baru</DialogTitle>
                </DialogHeader>
                <div className="grid gap-6 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="title" className="text-sm font-medium">Judul Tugas</Label>
                    <Input 
                      id="title" 
                      placeholder="Masukkan judul tugas..." 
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
                          <SelectValue placeholder="Pilih status" />
                        </SelectTrigger>
                        <SelectContent className="bg-card border-border">
                          {initialColumns.map(col => (
                            <SelectItem key={col.id} value={col.id}>{col.title}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-medium">Prioritas</Label>
                      <Select value={newTask.priority} onValueChange={(val) => setNewTask({...newTask, priority: val})}>
                        <SelectTrigger className="h-11 bg-background">
                          <SelectValue placeholder="Pilih prioritas" />
                        </SelectTrigger>
                        <SelectContent className="bg-card border-border">
                          <SelectItem value="Low">Low</SelectItem>
                          <SelectItem value="Medium">Medium</SelectItem>
                          <SelectItem value="High">High</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description" className="text-sm font-medium">Deskripsi</Label>
                    <Textarea 
                      id="description" 
                      placeholder="Tambahkan detail tugas..." 
                      className="min-h-[120px] bg-background resize-none"
                      value={newTask.description}
                      onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="ghost" onClick={() => setIsAddModalOpen(false)}>Batal</Button>
                  <Button onClick={handleAddTask}>Simpan Tugas</Button>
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
                <span>Proyek Tim</span>
                <span>/</span>
                <span className="text-foreground font-medium">Aplikasi Mobile v2.0</span>
              </div>
              <h1 className="text-3xl font-bold tracking-tight">Pengembangan Sprint 12</h1>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex -space-x-2 mr-4">
                {[1, 2, 3, 4].map((i) => (
                  <Avatar key={i} className="border-2 border-background w-8 h-8">
                    <AvatarFallback className="bg-slate-800 text-xs">U{i}</AvatarFallback>
                  </Avatar>
                ))}
                <div className="w-8 h-8 rounded-full border-2 border-background bg-card flex items-center justify-center text-xs text-muted-foreground z-10">
                  +3
                </div>
              </div>
              
              <Button variant="outline" size="sm" className="gap-2 h-9 bg-card">
                <Filter className="w-4 h-4" />
                Filter
              </Button>
              <Button variant="outline" size="sm" className="gap-2 h-9 bg-card hidden md:flex">
                <Settings className="w-4 h-4" />
                Opsi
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
                    Tambah Tugas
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
              <div className="h-16 flex items-center justify-between px-6 border-b border-border">
                <div className="flex items-center gap-4">
                  <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                    Task-{selectedTask.id}
                  </Badge>
                  <span className="text-sm text-muted-foreground">Diperbarui 2 jam yang lalu</span>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive">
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
                    <span className="text-xs font-semibold uppercase tracking-wider">Judul Tugas</span>
                  </div>
                  <h2 className="text-3xl font-bold leading-tight">{selectedTask.title}</h2>
                </div>

                <div className="grid grid-cols-2 gap-12">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <User size={16} />
                      <span className="text-xs font-semibold uppercase tracking-wider">Penanggung Jawab</span>
                    </div>
                    <div className="flex -space-x-2">
                      {selectedTask.assignees.map((avatar: string, i: number) => (
                        <Avatar key={i} className="border-2 border-card h-10 w-10">
                          <AvatarFallback>U{i}</AvatarFallback>
                        </Avatar>
                      ))}
                      <Button variant="outline" size="icon" className="h-10 w-10 rounded-full border-dashed">
                        <Plus size={16} />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Tag size={16} />
                      <span className="text-xs font-semibold uppercase tracking-wider">Label & Prioritas</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge className="bg-primary/20 text-primary border-transparent hover:bg-primary/30">
                        {selectedTask.priority} Priority
                      </Badge>
                      {selectedTask.tags.map((tag: string) => (
                        <Badge key={tag} variant="secondary" className="bg-muted text-muted-foreground">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <AlignLeft size={16} />
                    <span className="text-xs font-semibold uppercase tracking-wider">Deskripsi</span>
                  </div>
                  <div className="bg-muted/30 rounded-xl p-4 border border-border/50">
                    <p className="text-sm text-foreground/80 leading-relaxed">
                      {selectedTask.description || "Tidak ada deskripsi untuk tugas ini."}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Paperclip size={16} />
                    <span className="text-xs font-semibold uppercase tracking-wider">Lampiran ({selectedTask.attachments})</span>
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
                    <Input placeholder="Tulis komentar..." className="h-12 pr-12 bg-background border-border" />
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
      
      <div className="flex items-center justify-between mt-auto">
        <div className="flex items-center gap-3 text-muted-foreground">
          {task.comments > 0 && (
            <div className="flex items-center gap-1.5 text-xs">
              <MessageSquare size={14} />
              <span>{task.comments}</span>
            </div>
          )}
          {task.attachments > 0 && (
            <div className="flex items-center gap-1.5 text-xs">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
              <span>{task.attachments}</span>
            </div>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          <span className={`text-[10px] font-bold px-2 py-1 rounded-md border ${priorityColor}`}>
            {task.priority}
          </span>
          <div className="flex -space-x-2">
            {task.assignees.map((_: any, i: number) => (
              <Avatar key={i} className="w-6 h-6 border-2 border-card">
                <AvatarFallback className="bg-muted text-[10px] text-foreground">A{i}</AvatarFallback>
              </Avatar>
            ))}
          </div>
        </div>
      </div>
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
    <div className="bg-card border border-border rounded-xl p-4 cursor-grab hover:border-primary/50 transition-colors shadow-sm group">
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
      
      <h4 className="font-medium text-sm leading-snug mb-4">{task.title}</h4>
      
      <div className="flex items-center justify-between mt-auto">
        <div className="flex items-center gap-3 text-muted-foreground">
          {task.comments > 0 && (
            <div className="flex items-center gap-1.5 text-xs">
              <MessageSquare size={14} />
              <span>{task.comments}</span>
            </div>
          )}
          {task.attachments > 0 && (
            <div className="flex items-center gap-1.5 text-xs">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
              <span>{task.attachments}</span>
            </div>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          <span className={`text-[10px] font-bold px-2 py-1 rounded-md border ${priorityColor}`}>
            {task.priority}
          </span>
          <div className="flex -space-x-2">
            {task.assignees.map((_: any, i: number) => (
              <Avatar key={i} className="w-6 h-6 border-2 border-card">
                <AvatarFallback className="bg-muted text-[10px] text-foreground">A{i}</AvatarFallback>
              </Avatar>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
