import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Building2, Users, Shield, Bell, Save, Plus, Edit2, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

const users = [
  { id: '1', name: 'Dr. Ahmed', email: 'ahmed@institution.edu', role: 'Admin' },
  { id: '2', name: 'Dr. Sarah', email: 'sarah@institution.edu', role: 'Quality Manager' },
  { id: '3', name: 'Mohammed Ali', email: 'mali@institution.edu', role: 'Viewer' },
];

export default function SettingsPage() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold">{t('settings.title')}</h1>
      </motion.div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="profile" className="gap-2"><Building2 className="w-4 h-4" />{t('settings.profile')}</TabsTrigger>
          <TabsTrigger value="users" className="gap-2"><Users className="w-4 h-4" />{t('settings.users')}</TabsTrigger>
          <TabsTrigger value="roles" className="gap-2"><Shield className="w-4 h-4" />{t('settings.roles')}</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card>
            <CardHeader><CardTitle>{t('settings.institutionInfo')}</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2"><Label>Institution Name</Label><Input defaultValue="Demo University" /></div>
                <div className="space-y-2"><Label>Email</Label><Input defaultValue="info@demo.edu" /></div>
                <div className="space-y-2"><Label>Phone</Label><Input defaultValue="+966 11 XXX XXXX" /></div>
                <div className="space-y-2"><Label>Website</Label><Input defaultValue="www.demo.edu" /></div>
              </div>
              <Button onClick={() => toast.success('Settings saved')} className="gradient-primary"><Save className="w-4 h-4 mr-2" />{t('settings.updateProfile')}</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>{t('settings.users')}</CardTitle>
              <Button size="sm" className="gap-2"><Plus className="w-4 h-4" />{t('settings.addUser')}</Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t('settings.userName')}</TableHead>
                    <TableHead>{t('settings.userEmail')}</TableHead>
                    <TableHead>{t('settings.userRole')}</TableHead>
                    <TableHead className="text-right">{t('settings.actions')}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.name}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell><Badge variant="secondary">{user.role}</Badge></TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon"><Edit2 className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="icon"><Trash2 className="w-4 h-4 text-destructive" /></Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="roles">
          <Card>
            <CardHeader><CardTitle>{t('settings.roles')}</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-4">
                {['Admin', 'Quality Manager', 'Assessor', 'Viewer'].map((role) => (
                  <div key={role} className="flex items-center justify-between p-4 border rounded-lg">
                    <div><p className="font-medium">{role}</p><p className="text-sm text-muted-foreground">Full access to all features</p></div>
                    <Button variant="outline" size="sm">Edit Permissions</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
