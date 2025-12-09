import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Download, TrendingUp, TrendingDown, AlertTriangle, CheckCircle2, Lightbulb } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';

const radarData = [
  { category: 'Governance', score: 85, fullMark: 100 },
  { category: 'Quality', score: 70, fullMark: 100 },
  { category: 'Academic', score: 60, fullMark: 100 },
  { category: 'Research', score: 75, fullMark: 100 },
  { category: 'Resources', score: 80, fullMark: 100 },
  { category: 'Students', score: 65, fullMark: 100 },
];

const barData = [
  { name: 'STD-001', score: 85, color: 'hsl(var(--success))' },
  { name: 'STD-002', score: 70, color: 'hsl(var(--primary))' },
  { name: 'STD-003', score: 60, color: 'hsl(var(--warning))' },
  { name: 'STD-004', score: 45, color: 'hsl(var(--destructive))' },
  { name: 'STD-005', score: 80, color: 'hsl(var(--success))' },
];

const strengths = [
  { id: 1, text: 'Clear vision and mission statements aligned with national goals' },
  { id: 2, text: 'Strong governance structure with defined roles and responsibilities' },
  { id: 3, text: 'Comprehensive quality assurance policies in place' },
  { id: 4, text: 'Active stakeholder engagement in strategic planning' },
];

const weaknesses = [
  { id: 1, text: 'Limited systematic program review processes' },
  { id: 2, text: 'Insufficient documentation of learning outcomes assessment' },
  { id: 3, text: 'Need for enhanced student feedback mechanisms' },
];

const recommendations = [
  { id: 1, text: 'Establish regular cycle of program reviews with external input', priority: 'high' },
  { id: 2, text: 'Develop comprehensive assessment rubrics for all programs', priority: 'high' },
  { id: 3, text: 'Implement online student feedback system', priority: 'medium' },
  { id: 4, text: 'Create faculty development program for quality enhancement', priority: 'medium' },
];

export default function GapAnalysisPage() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold">{t('gap.title')}</h1>
          <p className="text-muted-foreground">Last updated: December 5, 2024</p>
        </div>
        <Button className="gap-2">
          <Download className="w-4 h-4" />
          {t('gap.exportReport')}
        </Button>
      </motion.div>

      {/* Overall Score */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="gradient-primary text-primary-foreground overflow-hidden relative">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
          <CardContent className="py-8 relative">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <h2 className="text-lg font-medium opacity-90">{t('gap.overallScore')}</h2>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-6xl font-bold">72%</span>
                  <div className="flex items-center gap-1 text-success">
                    <TrendingUp className="w-5 h-5" />
                    <span className="text-sm">+8%</span>
                  </div>
                </div>
                <p className="text-sm opacity-80 mt-2">Compared to last assessment</p>
              </div>
              <div className="grid grid-cols-3 gap-6 text-center">
                <div>
                  <p className="text-3xl font-bold">24</p>
                  <p className="text-sm opacity-80">Standards</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">18</p>
                  <p className="text-sm opacity-80">Met</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">6</p>
                  <p className="text-sm opacity-80">Gaps</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Radar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle>{t('gap.byCategory')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid className="stroke-border" />
                    <PolarAngleAxis dataKey="category" className="text-sm" />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} />
                    <Radar
                      name="Score"
                      dataKey="score"
                      stroke="hsl(var(--primary))"
                      fill="hsl(var(--primary))"
                      fillOpacity={0.3}
                      strokeWidth={2}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Bar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Standards Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis type="number" domain={[0, 100]} />
                    <YAxis dataKey="name" type="category" width={60} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                      }}
                    />
                    <Bar dataKey="score" radius={[0, 4, 4, 0]}>
                      {barData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Strengths, Weaknesses, Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Strengths */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-success">
                <TrendingUp className="w-5 h-5" />
                {t('gap.strengths')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {strengths.map((item) => (
                  <li key={item.id} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />
                    <span className="text-sm">{item.text}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>

        {/* Weaknesses */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-destructive">
                <TrendingDown className="w-5 h-5" />
                {t('gap.weaknesses')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {weaknesses.map((item) => (
                  <li key={item.id} className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                    <span className="text-sm">{item.text}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-warning">
                <Lightbulb className="w-5 h-5" />
                {t('gap.recommendations')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {recommendations.map((item) => (
                  <li key={item.id} className="flex items-start gap-3">
                    <Badge
                      variant={item.priority === 'high' ? 'destructive' : 'secondary'}
                      className="shrink-0 mt-0.5"
                    >
                      {item.priority}
                    </Badge>
                    <span className="text-sm">{item.text}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
