import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Mail, Lock, Building2, Phone, Loader2, User } from 'lucide-react';

export default function RegisterPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    institutionName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast.error(t('common.error'), {
        description: 'Passwords do not match',
      });
      return;
    }

    if (formData.password.length < 6) {
      toast.error(t('common.error'), {
        description: 'Password must be at least 6 characters',
      });
      return;
    }

    setIsLoading(true);

    try {
      const redirectUrl = `${window.location.origin}/`;
      
      const { data, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          emailRedirectTo: redirectUrl,
          data: {
            name: formData.name,
            institution_name: formData.institutionName,
            phone: formData.phone,
          },
        },
      });

      if (error) {
        if (error.message.includes('already registered')) {
          toast.error(t('common.error'), {
            description: 'This email is already registered. Please login instead.',
          });
        } else {
          toast.error(t('common.error'), {
            description: error.message,
          });
        }
        return;
      }

      if (data.user) {
        toast.success(t('common.success'), {
          description: 'Account created successfully! You can now login.',
        });
        navigate('/login');
      }
    } catch (error) {
      toast.error(t('common.error'), {
        description: 'Registration failed. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const fields = [
    { id: 'name', icon: User, type: 'text', placeholder: 'Your Name', label: 'auth.institutionName' },
    { id: 'institutionName', icon: Building2, type: 'text', placeholder: 'Institution Name', label: 'auth.institutionName' },
    { id: 'email', icon: Mail, type: 'email', placeholder: 'name@company.com', label: 'auth.email' },
    { id: 'phone', icon: Phone, type: 'tel', placeholder: '+966 5XX XXX XXXX', label: 'auth.phone' },
    { id: 'password', icon: Lock, type: 'password', placeholder: '••••••••', label: 'auth.password' },
    { id: 'confirmPassword', icon: Lock, type: 'password', placeholder: '••••••••', label: 'auth.confirmPassword' },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-foreground">{t('auth.createAccount')}</h1>
        <p className="text-muted-foreground">{t('auth.registerInstitution')}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {fields.map((field, index) => (
          <motion.div
            key={field.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index }}
            className="space-y-2"
          >
            <Label htmlFor={field.id}>
              {t(`auth.${field.id}` as const)}
            </Label>
            <div className="relative">
              <field.icon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                id={field.id}
                type={field.type}
                placeholder={field.placeholder}
                className="pl-10"
                value={formData[field.id as keyof typeof formData]}
                onChange={(e) =>
                  setFormData({ ...formData, [field.id]: e.target.value })
                }
                required
              />
            </div>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Button
            type="submit"
            className="w-full h-12 text-base gradient-primary hover:opacity-90 transition-opacity"
            disabled={isLoading}
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              t('auth.signUp')
            )}
          </Button>
        </motion.div>
      </form>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="text-center text-sm text-muted-foreground"
      >
        {t('auth.haveAccount')}{' '}
        <Link to="/login" className="text-primary font-medium hover:underline">
          {t('auth.signIn')}
        </Link>
      </motion.p>
    </div>
  );
}
