import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Upload, Save, ChevronLeft, ChevronRight, Check, FileText, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const questions = [
  {
    id: 1,
    text: 'Does the institution have a clear vision and mission statement?',
    textAr: 'هل لدى المؤسسة رؤية ورسالة واضحة؟',
    options: [
      { value: '4', label: 'Fully Implemented', labelAr: 'مطبق بالكامل' },
      { value: '3', label: 'Largely Implemented', labelAr: 'مطبق إلى حد كبير' },
      { value: '2', label: 'Partially Implemented', labelAr: 'مطبق جزئياً' },
      { value: '1', label: 'Not Implemented', labelAr: 'غير مطبق' },
    ],
  },
  {
    id: 2,
    text: 'Is there a strategic plan aligned with the mission?',
    textAr: 'هل توجد خطة استراتيجية متوافقة مع الرسالة؟',
    options: [
      { value: '4', label: 'Fully Implemented', labelAr: 'مطبق بالكامل' },
      { value: '3', label: 'Largely Implemented', labelAr: 'مطبق إلى حد كبير' },
      { value: '2', label: 'Partially Implemented', labelAr: 'مطبق جزئياً' },
      { value: '1', label: 'Not Implemented', labelAr: 'غير مطبق' },
    ],
  },
  {
    id: 3,
    text: 'Does the institution have documented quality assurance policies?',
    textAr: 'هل لدى المؤسسة سياسات ضمان الجودة الموثقة؟',
    options: [
      { value: '4', label: 'Fully Implemented', labelAr: 'مطبق بالكامل' },
      { value: '3', label: 'Largely Implemented', labelAr: 'مطبق إلى حد كبير' },
      { value: '2', label: 'Partially Implemented', labelAr: 'مطبق جزئياً' },
      { value: '1', label: 'Not Implemented', labelAr: 'غير مطبق' },
    ],
  },
  {
    id: 4,
    text: 'Are there regular reviews of academic programs?',
    textAr: 'هل هناك مراجعات دورية للبرامج الأكاديمية؟',
    options: [
      { value: '4', label: 'Fully Implemented', labelAr: 'مطبق بالكامل' },
      { value: '3', label: 'Largely Implemented', labelAr: 'مطبق إلى حد كبير' },
      { value: '2', label: 'Partially Implemented', labelAr: 'مطبق جزئياً' },
      { value: '1', label: 'Not Implemented', labelAr: 'غير مطبق' },
    ],
  },
  {
    id: 5,
    text: 'Is there a system for collecting and analyzing student feedback?',
    textAr: 'هل يوجد نظام لجمع وتحليل آراء الطلاب؟',
    options: [
      { value: '4', label: 'Fully Implemented', labelAr: 'مطبق بالكامل' },
      { value: '3', label: 'Largely Implemented', labelAr: 'مطبق إلى حد كبير' },
      { value: '2', label: 'Partially Implemented', labelAr: 'مطبق جزئياً' },
      { value: '1', label: 'Not Implemented', labelAr: 'غير مطبق' },
    ],
  },
];

export default function AssessmentPage() {
  const { t } = useTranslation();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [notes, setNotes] = useState<Record<number, string>>({});
  const [uploadedFiles, setUploadedFiles] = useState<Record<number, File[]>>({});

  const progress = ((Object.keys(answers).length) / questions.length) * 100;
  const question = questions[currentQuestion];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      setUploadedFiles((prev) => ({
        ...prev,
        [question.id]: [...(prev[question.id] || []), ...Array.from(files)],
      }));
      toast.success('File uploaded successfully');
    }
  };

  const removeFile = (index: number) => {
    setUploadedFiles((prev) => ({
      ...prev,
      [question.id]: prev[question.id]?.filter((_, i) => i !== index) || [],
    }));
  };

  const handleSave = () => {
    toast.success(t('assessment.autoSaved'));
  };

  const handleSubmit = () => {
    toast.success(t('common.success'), {
      description: 'Assessment submitted successfully',
    });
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
          <h1 className="text-3xl font-bold">{t('assessment.title')}</h1>
          <p className="text-muted-foreground">
            {t('assessment.question')} {currentQuestion + 1} {t('assessment.of')} {questions.length}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={handleSave}>
            <Save className="w-4 h-4 mr-2" />
            {t('assessment.saveProgress')}
          </Button>
        </div>
      </motion.div>

      {/* Progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card>
          <CardContent className="py-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">{t('assessment.progress')}</span>
              <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
            <div className="flex gap-1 mt-3">
              {questions.map((q, i) => (
                <button
                  key={q.id}
                  onClick={() => setCurrentQuestion(i)}
                  className={cn(
                    'flex-1 h-2 rounded-full transition-colors',
                    i === currentQuestion
                      ? 'bg-primary'
                      : answers[q.id]
                      ? 'bg-success'
                      : 'bg-muted'
                  )}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Question Card */}
      <motion.div
        key={currentQuestion}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <span className="text-primary font-bold">{currentQuestion + 1}</span>
              </div>
              <CardTitle className="text-xl leading-relaxed">{question.text}</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Options */}
            <RadioGroup
              value={answers[question.id] || ''}
              onValueChange={(value) => setAnswers({ ...answers, [question.id]: value })}
              className="space-y-3"
            >
              {question.options.map((option) => (
                <div
                  key={option.value}
                  className={cn(
                    'flex items-center space-x-3 p-4 rounded-xl border transition-all cursor-pointer',
                    answers[question.id] === option.value
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  )}
                  onClick={() => setAnswers({ ...answers, [question.id]: option.value })}
                >
                  <RadioGroupItem value={option.value} id={`option-${option.value}`} />
                  <Label htmlFor={`option-${option.value}`} className="flex-1 cursor-pointer">
                    {option.label}
                  </Label>
                  {answers[question.id] === option.value && (
                    <Check className="w-5 h-5 text-primary" />
                  )}
                </div>
              ))}
            </RadioGroup>

            {/* Notes */}
            <div className="space-y-2">
              <Label>Additional Notes</Label>
              <Textarea
                placeholder="Add any additional notes or comments..."
                value={notes[question.id] || ''}
                onChange={(e) => setNotes({ ...notes, [question.id]: e.target.value })}
                className="min-h-[100px]"
              />
            </div>

            {/* File Upload */}
            <div className="space-y-3">
              <Label>{t('assessment.uploadEvidence')}</Label>
              <div className="border-2 border-dashed border-border rounded-xl p-6 text-center hover:border-primary/50 transition-colors">
                <input
                  type="file"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground">{t('assessment.dragDropFiles')}</p>
                </label>
              </div>

              {/* Uploaded Files */}
              {uploadedFiles[question.id]?.length > 0 && (
                <div className="space-y-2">
                  {uploadedFiles[question.id].map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">{file.name}</span>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => removeFile(index)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Navigation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex items-center justify-between"
      >
        <Button
          variant="outline"
          onClick={() => setCurrentQuestion((prev) => Math.max(0, prev - 1))}
          disabled={currentQuestion === 0}
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          {t('common.previous')}
        </Button>

        {currentQuestion === questions.length - 1 ? (
          <Button
            className="gradient-primary"
            onClick={handleSubmit}
            disabled={Object.keys(answers).length < questions.length}
          >
            {t('assessment.submitAssessment')}
          </Button>
        ) : (
          <Button
            onClick={() => setCurrentQuestion((prev) => Math.min(questions.length - 1, prev + 1))}
          >
            {t('common.next')}
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        )}
      </motion.div>
    </div>
  );
}
