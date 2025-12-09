import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Search, ChevronDown, ChevronRight, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { cn } from '@/lib/utils';

const standards = [
  {
    id: '1',
    code: 'STD-001',
    title: 'Institutional Governance',
    titleAr: 'الحوكمة المؤسسية',
    progress: 85,
    status: 'completed',
    requirements: [
      {
        id: '1.1',
        title: 'Strategic Planning',
        titleAr: 'التخطيط الاستراتيجي',
        status: 'completed',
        subRequirements: [
          { id: '1.1.1', title: 'Vision & Mission Statement', status: 'completed' },
          { id: '1.1.2', title: 'Strategic Goals', status: 'completed' },
          { id: '1.1.3', title: 'Action Plans', status: 'completed' },
        ],
      },
      {
        id: '1.2',
        title: 'Organizational Structure',
        titleAr: 'الهيكل التنظيمي',
        status: 'in-progress',
        subRequirements: [
          { id: '1.2.1', title: 'Organization Chart', status: 'completed' },
          { id: '1.2.2', title: 'Job Descriptions', status: 'in-progress' },
        ],
      },
    ],
  },
  {
    id: '2',
    code: 'STD-002',
    title: 'Quality Management',
    titleAr: 'إدارة الجودة',
    progress: 60,
    status: 'in-progress',
    requirements: [
      {
        id: '2.1',
        title: 'Quality Assurance System',
        titleAr: 'نظام ضمان الجودة',
        status: 'in-progress',
        subRequirements: [
          { id: '2.1.1', title: 'QA Policies', status: 'completed' },
          { id: '2.1.2', title: 'QA Procedures', status: 'in-progress' },
          { id: '2.1.3', title: 'QA Reviews', status: 'not-started' },
        ],
      },
    ],
  },
  {
    id: '3',
    code: 'STD-003',
    title: 'Academic Programs',
    titleAr: 'البرامج الأكاديمية',
    progress: 30,
    status: 'in-progress',
    requirements: [
      {
        id: '3.1',
        title: 'Program Design',
        titleAr: 'تصميم البرامج',
        status: 'in-progress',
        subRequirements: [
          { id: '3.1.1', title: 'Learning Outcomes', status: 'in-progress' },
          { id: '3.1.2', title: 'Curriculum Mapping', status: 'not-started' },
        ],
      },
    ],
  },
  {
    id: '4',
    code: 'STD-004',
    title: 'Student Services',
    titleAr: 'خدمات الطلاب',
    progress: 0,
    status: 'not-started',
    requirements: [],
  },
];

const statusConfig = {
  completed: { icon: CheckCircle2, color: 'text-success', bg: 'bg-success/10', label: 'Completed' },
  'in-progress': { icon: Clock, color: 'text-warning', bg: 'bg-warning/10', label: 'In Progress' },
  'not-started': { icon: AlertCircle, color: 'text-muted-foreground', bg: 'bg-muted', label: 'Not Started' },
};

export default function StandardsPage() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedStandard, setExpandedStandard] = useState<string | null>('1');

  const filteredStandards = standards.filter(
    (standard) =>
      standard.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      standard.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold">{t('standards.title')}</h1>
          <p className="text-muted-foreground">{t('standards.allStandards')}</p>
        </div>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder={t('standards.searchPlaceholder')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </motion.div>

      {/* Standards List */}
      <div className="space-y-4">
        {filteredStandards.map((standard, index) => {
          const StatusIcon = statusConfig[standard.status as keyof typeof statusConfig].icon;
          const isExpanded = expandedStandard === standard.id;

          return (
            <motion.div
              key={standard.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <Card className="overflow-hidden">
                <CardHeader
                  className="cursor-pointer hover:bg-muted/50 transition-colors"
                  onClick={() => setExpandedStandard(isExpanded ? null : standard.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={cn('p-2 rounded-lg', statusConfig[standard.status as keyof typeof statusConfig].bg)}>
                        <StatusIcon className={cn('w-5 h-5', statusConfig[standard.status as keyof typeof statusConfig].color)} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="font-mono">
                            {standard.code}
                          </Badge>
                          <CardTitle className="text-lg">{standard.title}</CardTitle>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          {standard.requirements.length} {t('standards.requirements')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right hidden sm:block">
                        <p className="text-2xl font-bold">{standard.progress}%</p>
                        <Progress value={standard.progress} className="w-24 h-2" />
                      </div>
                      {isExpanded ? (
                        <ChevronDown className="w-5 h-5 text-muted-foreground" />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      )}
                    </div>
                  </div>
                </CardHeader>

                {isExpanded && standard.requirements.length > 0 && (
                  <CardContent className="pt-0">
                    <Accordion type="multiple" className="border-t border-border pt-4">
                      {standard.requirements.map((req) => {
                        const ReqIcon = statusConfig[req.status as keyof typeof statusConfig].icon;
                        
                        return (
                          <AccordionItem key={req.id} value={req.id}>
                            <AccordionTrigger className="hover:no-underline">
                              <div className="flex items-center gap-3">
                                <ReqIcon className={cn('w-4 h-4', statusConfig[req.status as keyof typeof statusConfig].color)} />
                                <span className="font-mono text-sm text-muted-foreground">{req.id}</span>
                                <span className="font-medium">{req.title}</span>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent>
                              <div className="pl-8 space-y-2">
                                {req.subRequirements.map((sub) => {
                                  const SubIcon = statusConfig[sub.status as keyof typeof statusConfig].icon;
                                  
                                  return (
                                    <div
                                      key={sub.id}
                                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors"
                                    >
                                      <SubIcon className={cn('w-4 h-4', statusConfig[sub.status as keyof typeof statusConfig].color)} />
                                      <span className="font-mono text-sm text-muted-foreground">{sub.id}</span>
                                      <span className="text-sm">{sub.title}</span>
                                    </div>
                                  );
                                })}
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        );
                      })}
                    </Accordion>
                  </CardContent>
                )}
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
