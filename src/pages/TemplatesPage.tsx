import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Search, Download, Eye, FileText, FolderOpen } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const templates = [
  { id: '1', name: 'Quality Manual Template', category: 'Quality', downloads: 234 },
  { id: '2', name: 'Self-Study Report', category: 'Assessment', downloads: 189 },
  { id: '3', name: 'Program Review Form', category: 'Academic', downloads: 156 },
  { id: '4', name: 'Faculty Evaluation Form', category: 'HR', downloads: 142 },
  { id: '5', name: 'Student Survey Template', category: 'Feedback', downloads: 198 },
  { id: '6', name: 'Strategic Plan Template', category: 'Planning', downloads: 167 },
];

export default function TemplatesPage() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold">{t('templates.title')}</h1>
        <p className="text-muted-foreground">{t('templates.allTemplates')}</p>
      </motion.div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input placeholder={t('templates.searchPlaceholder')} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {templates.filter(t => t.name.toLowerCase().includes(searchQuery.toLowerCase())).map((template, i) => (
          <motion.div key={template.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/10"><FileText className="w-6 h-6 text-primary" /></div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{template.name}</h3>
                    <Badge variant="secondary" className="mt-2">{template.category}</Badge>
                    <p className="text-sm text-muted-foreground mt-2">{template.downloads} downloads</p>
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button variant="outline" size="sm" className="flex-1"><Eye className="w-4 h-4 mr-1" />{t('templates.preview')}</Button>
                  <Button size="sm" className="flex-1"><Download className="w-4 h-4 mr-1" />{t('templates.download')}</Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
