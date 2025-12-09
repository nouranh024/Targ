import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Plus, Edit2, Trash2, Calendar, User, Flag } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface Task {
  id: string;
  name: string;
  assignee: string;
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  status: 'todo' | 'in-progress' | 'completed';
  progress: number;
}

const initialTasks: Task[] = [
  {
    id: '1',
    name: 'Develop quality assurance manual',
    assignee: 'Dr. Ahmed',
    dueDate: '2024-12-15',
    priority: 'high',
    status: 'in-progress',
    progress: 60,
  },
  {
    id: '2',
    name: 'Conduct faculty training workshop',
    assignee: 'Dr. Sarah',
    dueDate: '2024-12-20',
    priority: 'medium',
    status: 'todo',
    progress: 0,
  },
  {
    id: '3',
    name: 'Update program learning outcomes',
    assignee: 'Dr. Mohammed',
    dueDate: '2024-12-10',
    priority: 'high',
    status: 'completed',
    progress: 100,
  },
  {
    id: '4',
    name: 'Implement student feedback system',
    assignee: 'IT Team',
    dueDate: '2024-12-25',
    priority: 'medium',
    status: 'in-progress',
    progress: 35,
  },
  {
    id: '5',
    name: 'Review curriculum alignment',
    assignee: 'Academic Committee',
    dueDate: '2024-12-30',
    priority: 'low',
    status: 'todo',
    progress: 0,
  },
];

const priorityConfig = {
  high: { color: 'text-destructive', bg: 'bg-destructive/10' },
  medium: { color: 'text-warning', bg: 'bg-warning/10' },
  low: { color: 'text-muted-foreground', bg: 'bg-muted' },
};

const statusConfig = {
  todo: { label: 'To Do', color: 'bg-muted text-muted-foreground' },
  'in-progress': { label: 'In Progress', color: 'bg-primary/10 text-primary' },
  completed: { label: 'Completed', color: 'bg-success/10 text-success' },
};

export default function ImprovementPage() {
  const { t } = useTranslation();
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [newTask, setNewTask] = useState({
    name: '',
    assignee: '',
    dueDate: '',
    priority: 'medium' as 'high' | 'medium' | 'low',
    status: 'todo' as 'todo' | 'in-progress' | 'completed',
  });

  const handleAddTask = () => {
    const task: Task = {
      id: Date.now().toString(),
      ...newTask,
      progress: newTask.status === 'completed' ? 100 : newTask.status === 'in-progress' ? 30 : 0,
    };
    setTasks([...tasks, task]);
    setIsDialogOpen(false);
    setNewTask({
      name: '',
      assignee: '',
      dueDate: '',
      priority: 'medium',
      status: 'todo',
    });
    toast.success('Task added successfully');
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
    toast.success('Task deleted');
  };

 const handleEditTask = (id: string, updatedTask: Partial<Task>) => {
  setTasks((prevTasks) =>
    prevTasks.map((task) =>
      task.id === id
        ? {
            ...task,
            ...updatedTask,
            progress:
              updatedTask.status === 'completed'
                ? 100
                : updatedTask.status === 'in-progress'
                ? 30
                : updatedTask.status === 'todo'
                ? 0
                : task.progress,
          }
        : task
    )
  );

  toast.success('Task updated successfully');
};



  const stats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.status === 'completed').length,
    inProgress: tasks.filter((t) => t.status === 'in-progress').length,
    todo: tasks.filter((t) => t.status === 'todo').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold">{t('improvement.title')}</h1>
          <p className="text-muted-foreground">{t('improvement.timeline')}</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gradient-primary gap-2">
              <Plus className="w-4 h-4" />
              {t('improvement.addTask')}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t('improvement.addTask')}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>{t('improvement.taskName')}</Label>
                <Input
                  value={newTask.name}
                  onChange={(e) => setNewTask({ ...newTask, name: e.target.value })}
                  placeholder="Enter task name"
                />
              </div>
              <div className="space-y-2">
                <Label>{t('improvement.assignee')}</Label>
                <Input
                  value={newTask.assignee}
                  onChange={(e) => setNewTask({ ...newTask, assignee: e.target.value })}
                  placeholder="Enter assignee name"
                />
              </div>
              <div className="space-y-2">
                <Label>{t('improvement.dueDate')}</Label>
                <Input
                  type="date"
                  value={newTask.dueDate}
                  onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>{t('improvement.priority')}</Label>
                  <Select
                    value={newTask.priority}
                    onValueChange={(value: 'high' | 'medium' | 'low') =>
                      setNewTask({ ...newTask, priority: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high">{t('improvement.high')}</SelectItem>
                      <SelectItem value="medium">{t('improvement.medium')}</SelectItem>
                      <SelectItem value="low">{t('improvement.low')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>{t('improvement.status')}</Label>
                  <Select
                    value={newTask.status}
                    onValueChange={(value: 'todo' | 'in-progress' | 'completed') =>
                      setNewTask({ ...newTask, status: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todo">{t('improvement.todo')}</SelectItem>
                      <SelectItem value="in-progress">{t('improvement.inProgress')}</SelectItem>
                      <SelectItem value="completed">{t('improvement.completed')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button onClick={handleAddTask} className="w-full gradient-primary">
                {t('common.add')}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {[
          { label: 'Total Tasks', value: stats.total, color: 'text-foreground' },
          { label: 'Completed', value: stats.completed, color: 'text-success' },
          { label: 'In Progress', value: stats.inProgress, color: 'text-primary' },
          { label: 'To Do', value: stats.todo, color: 'text-muted-foreground' },
        ].map((stat, index) => (
          <Card key={stat.label}>
            <CardContent className="pt-6">
              <p className={cn('text-3xl font-bold', stat.color)}>{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Tasks Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t('improvement.taskName')}</TableHead>
                    <TableHead>{t('improvement.assignee')}</TableHead>
                    <TableHead>{t('improvement.dueDate')}</TableHead>
                    <TableHead>{t('improvement.priority')}</TableHead>
                    <TableHead>{t('improvement.status')}</TableHead>
                    <TableHead>{t('standards.progress')}</TableHead>
                    <TableHead className="text-right">{t('settings.actions')}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tasks.map((task) => (
                    <TableRow key={task.id}>
                      <TableCell className="font-medium">{task.name}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-muted-foreground" />
                          {task.assignee}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          {task.dueDate}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Flag className={cn('w-4 h-4', priorityConfig[task.priority].color)} />
                          <span className={priorityConfig[task.priority].color}>
                            {t(`improvement.${task.priority}`)}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={statusConfig[task.status].color}>
                          {statusConfig[task.status].label}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={task.progress} className="w-20 h-2" />
                          <span className="text-sm text-muted-foreground">{task.progress}%</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                       <Button
  variant="ghost"
  size="icon"
  onClick={() => {
    setIsDialogOpen(true);
    setNewTask({
      name: task.name,
      assignee: task.assignee,
      dueDate: task.dueDate,
      priority: task.priority,
      status: task.status,
    });
    setEditingId(task.id);
  }}
>
  <Edit2 className="w-4 h-4" />
</Button>


                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteTask(task.id)}
                          >
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
