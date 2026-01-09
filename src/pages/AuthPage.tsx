import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import { LanguageToggle } from '@/components/LanguageToggle';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Smartphone, ArrowRight, Shield } from 'lucide-react';
import { toast } from 'sonner';

interface AuthPageProps {
  onComplete: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onComplete }) => {
  const { t } = useLanguage();
  const { login } = useAuth();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendOtp = () => {
    if (phone.length !== 10) {
      toast.error(t('validation.invalidPhone'));
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep('otp');
      toast.success(`${t('auth.otpSent')} +91 ${phone}`);
    }, 800);
  };

  const handleVerifyOtp = () => {
    if (otp !== '1234') {
      toast.error(t('validation.invalidOtp'));
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      login(phone);
      setIsLoading(false);
      onComplete();
    }, 500);
  };

  const handlePhoneKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && phone.length === 10) {
      handleSendOtp();
    }
  };

  const handleOtpKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && otp.length === 4) {
      handleVerifyOtp();
    }
  };

  return (
    <div className="min-h-screen flex flex-col gradient-hero">
      {/* Header */}
      <header className="container flex items-center justify-between py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-foreground/20 backdrop-blur">
            <MapPin className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="font-bold text-xl text-primary-foreground">{t('app.name')}</span>
        </div>
        <LanguageToggle />
      </header>

      {/* Content */}
      <main className="flex-1 flex items-center justify-center px-4 pb-8">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-primary-foreground mb-2">
              {t('auth.title')}
            </h1>
            <p className="text-primary-foreground/80">{t('app.tagline')}</p>
          </div>

          <Card className="shadow-lg">
            <CardContent className="p-6">
              {step === 'phone' ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary">
                    <Smartphone className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium">{t('auth.phone')}</span>
                  </div>

                  <div className="flex gap-2">
                    <div className="flex items-center justify-center w-16 rounded-lg border bg-muted text-sm font-medium">
                      +91
                    </div>
                    <Input
                      type="tel"
                      placeholder="9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      onKeyDown={handlePhoneKeyDown}
                      className="flex-1 text-lg"
                      maxLength={10}
                    />
                  </div>

                  <Button
                    className="w-full gradient-primary hover:opacity-90 text-lg h-12"
                    onClick={handleSendOtp}
                    disabled={isLoading || phone.length !== 10}
                  >
                    {isLoading ? t('common.loading') : t('auth.sendOtp')}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="text-center p-4 rounded-lg bg-success/10 border border-success/20">
                    <p className="text-sm text-success font-medium">
                      {t('auth.otpSent')} +91 {phone}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {t('auth.demoOtp')}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary">
                    <Shield className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium">{t('auth.enterOtp')}</span>
                  </div>

                  <Input
                    type="text"
                    placeholder="• • • •"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    onKeyDown={handleOtpKeyDown}
                    className="text-center text-2xl tracking-[0.5em] font-mono"
                    maxLength={4}
                  />

                  <Button
                    className="w-full gradient-primary hover:opacity-90 text-lg h-12"
                    onClick={handleVerifyOtp}
                    disabled={isLoading || otp.length !== 4}
                  >
                    {isLoading ? t('common.loading') : t('auth.verifyOtp')}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>

                  <button
                    onClick={() => setStep('phone')}
                    className="w-full text-sm text-primary hover:underline"
                  >
                    ← {t('auth.changeNumber')}
                  </button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};
