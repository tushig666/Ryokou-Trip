
'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { useLanguage } from '@/app/language-context';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { useAuth } from '@/app/auth-context';
import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { sendContactMessage } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Instagram, Mail, Send } from 'lucide-react';
import Image from 'next/image';


const contactInitialState = {
  error: null,
  success: false,
};

function SubmitButton() {
  const { t } = useLanguage();
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? t('Sending...' as any) : t('Send Message' as any)}
      <Send className="ml-2 h-4 w-4" />
    </Button>
  );
}


export default function ContactPage() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { toast } = useToast();
  const [state, formAction] = useActionState(sendContactMessage, contactInitialState);

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: t('Error' as any),
        description: state.error as string,
      });
    }
    if (state.success) {
      toast({
        title: t('Message Sent!' as any),
        description: t('Thank you for contacting us. We will get back to you shortly.' as any),
      });
    }
  }, [state, t, toast]);


  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="relative h-[50vh]">
          <Image
            src="https://picsum.photos/seed/contact-hero/1920/1080"
            alt="A winding road through a beautiful landscape"
            fill
            className="object-cover"
            priority
            data-ai-hint="road landscape"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
            <h1 className="font-headline text-4xl font-bold md:text-6xl">
              {t('Contact Us' as any)}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-white/80">
              {t('Have questions? We\'d love to hear from you. Drop us a line and we\'ll get back to you.' as any)}
            </p>
          </div>
        </section>

        <section id="contact" className="py-16 md:py-24">
          <div className="container mx-auto max-w-4xl">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <Card className="flex flex-col justify-center p-8">
                <CardHeader>
                  <CardTitle>{t('Get in Touch' as any)}</CardTitle>
                  <CardDescription>{t('You can also reach us on social media.' as any)}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                   <a href="mailto:hello@ryokou.com" className="flex items-center gap-3 text-lg transition-colors hover:text-accent">
                    <Mail />
                    <span>hello@ryokou.com</span>
                  </a>
                  <a href="#" className="flex items-center gap-3 text-lg transition-colors hover:text-accent">
                    <Instagram />
                    <span>@ryokoutravel</span>
                  </a>
                </CardContent>
              </Card>
               <Card>
                <form action={formAction}>
                  <CardHeader>
                    <CardTitle>{t('Send a Message' as any)}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">{t('Name' as any)}</Label>
                      <Input id="name" name="name" defaultValue={user?.displayName ?? ''} required disabled={!!user} />
                    </div>
                     <div className="space-y-2">
                      <Label htmlFor="email">{t('Email' as any)}</Label>
                      <Input id="email" name="email" type="email" defaultValue={user?.email ?? ''} required disabled={!!user} />
                    </div>
                     <div className="space-y-2">
                      <Label htmlFor="message">{t('Message' as any)}</Label>
                      <Textarea id="message" name="message" rows={5} required />
                    </div>
                  </CardContent>
                  <CardFooter>
                    <SubmitButton />
                  </CardFooter>
                </form>
              </Card>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
