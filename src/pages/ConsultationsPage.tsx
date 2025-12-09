import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Calendar, MessageSquare, Send, User } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const consultants = [
  { id: '1', name: 'Dr. Ahmed Hassan', specialty: 'Quality Management', available: true },
  { id: '2', name: 'Dr. Sarah Ali', specialty: 'Academic Assessment', available: true },
];

export default function ConsultationsPage() {
  const { t } = useTranslation();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, sender: 'consultant', text: 'Hello! How can I help you today?', time: '10:30 AM' },
  ]);

  const sendMessage = () => {
    if (message.trim()) {
      setMessages([...messages, { id: Date.now(), sender: 'user', text: message, time: 'Now' }]);
      setMessage('');
    }
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold">{t('consultations.title')}</h1>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader><CardTitle>{t('consultations.bookSession')}</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {consultants.map((c) => (
              <div key={c.id} className="flex items-center gap-3 p-3 rounded-lg border hover:border-primary transition-colors cursor-pointer">
                <Avatar><AvatarFallback>{c.name[0]}</AvatarFallback></Avatar>
                <div className="flex-1">
                  <p className="font-medium">{c.name}</p>
                  <p className="text-sm text-muted-foreground">{c.specialty}</p>
                </div>
                <div className="w-2 h-2 rounded-full bg-success" />
              </div>
            ))}
            <Button className="w-full gradient-primary"><Calendar className="w-4 h-4 mr-2" />{t('consultations.bookSession')}</Button>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader><CardTitle className="flex items-center gap-2"><MessageSquare className="w-5 h-5" />{t('consultations.chat')}</CardTitle></CardHeader>
          <CardContent>
            <div className="h-[300px] overflow-y-auto space-y-4 mb-4 p-4 bg-muted/30 rounded-lg">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[70%] p-3 rounded-xl ${msg.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-card border'}`}>
                    <p className="text-sm">{msg.text}</p>
                    <p className="text-xs opacity-70 mt-1">{msg.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <Input value={message} onChange={(e) => setMessage(e.target.value)} placeholder={t('consultations.typeMessage')} onKeyDown={(e) => e.key === 'Enter' && sendMessage()} />
              <Button onClick={sendMessage}><Send className="w-4 h-4" /></Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
