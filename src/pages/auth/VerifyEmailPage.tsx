import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Loader2, Mail } from 'lucide-react';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';

export default function VerifyEmailPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [code, setCode] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      toast.success(t('common.success'), {
        description: 'Email verified successfully',
      });
      
      navigate('/login');
    } catch (error) {
      toast.error(t('common.error'), {
        description: 'Invalid verification code',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    toast.success('Code resent', {
      description: 'A new verification code has been sent',
    });
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto"
      >
        <Mail className="w-8 h-8 text-primary" />
      </motion.div>

      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-foreground">{t('auth.verifyEmail')}</h1>
        <p className="text-muted-foreground">{t('auth.enterCode')}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex justify-center"
        >
          <InputOTP
            maxLength={6}
            value={code}
            onChange={setCode}
          >
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Button
            type="submit"
            className="w-full h-12 text-base gradient-primary hover:opacity-90 transition-opacity"
            disabled={isLoading || code.length < 6}
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              t('auth.verify')
            )}
          </Button>
        </motion.div>
      </form>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center text-sm text-muted-foreground"
      >
        Didn't receive the code?{' '}
        <button
          onClick={handleResend}
          className="text-primary font-medium hover:underline"
        >
          {t('auth.resendCode')}
        </button>
      </motion.p>
    </div>
  );
}
