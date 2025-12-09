import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Play, Clock, BookOpen, Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

const courses = [
  { id: '1', title: 'Introduction to Quality Management', duration: '2h 30m', lessons: 12, progress: 75, status: 'in-progress' },
  { id: '2', title: 'Academic Program Assessment', duration: '3h 15m', lessons: 18, progress: 100, status: 'completed' },
  { id: '3', title: 'Data-Driven Decision Making', duration: '1h 45m', lessons: 8, progress: 0, status: 'not-started' },
  { id: '4', title: 'Institutional Effectiveness', duration: '2h', lessons: 10, progress: 30, status: 'in-progress' },
];

export default function TrainingPage() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold">{t('training.title')}</h1>
        <p className="text-muted-foreground">{t('training.allCourses')}</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course, i) => (
          <motion.div key={course.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <Card className="hover:shadow-lg transition-shadow overflow-hidden">
              <div className="h-32 gradient-primary relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Play className="w-12 h-12 text-primary-foreground/80" />
                </div>
              </div>
              <CardContent className="p-6">
                <Badge variant={course.status === 'completed' ? 'default' : 'secondary'} className="mb-3">
                  {course.status === 'completed' ? t('training.completed') : course.status === 'in-progress' ? t('training.inProgress') : 'New'}
                </Badge>
                <h3 className="font-semibold text-lg mb-2">{course.title}</h3>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{course.duration}</span>
                  <span className="flex items-center gap-1"><BookOpen className="w-4 h-4" />{course.lessons} {t('training.lessons')}</span>
                </div>
                {course.progress > 0 && (
                  <div className="mb-4">
                    <Progress value={course.progress} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-1">{course.progress}% complete</p>
                  </div>
                )}
                <Button className={course.progress === 0 ? 'gradient-primary w-full' : 'w-full'} variant={course.progress > 0 ? 'outline' : 'default'}>
                  {course.progress === 100 ? <><Award className="w-4 h-4 mr-2" />{t('training.certificate')}</> : course.progress > 0 ? t('training.continueLearning') : t('training.startCourse')}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
