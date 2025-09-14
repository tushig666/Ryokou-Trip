
'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import Image from 'next/image';
import { useLanguage } from '@/app/language-context';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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


const teamMembers = [
  {
    name: 'Haruki Tanaka',
    role: 'Founder & CEO',
    bio: "With a passion for exploration and a vision for luxury, Haruki founded Ryokou to share the world's wonders.",
    avatar: 'https://picsum.photos/seed/team1/200/200',
    imageHint: 'portrait man',
  },
  {
    name: 'Isabella Rossi',
    role: 'Head of Experiences',
    bio: 'Isabella travels the globe to curate the unique, once-in-a-lifetime experiences that define our journeys.',
    avatar: 'https://picsum.photos/seed/team2/200/200',
    imageHint: 'portrait woman',
  },
  {
    name: 'Chen Wei',
    role: 'Lead Travel Designer',
    bio: "Wei's meticulous planning and deep cultural knowledge ensure every itinerary is seamless and enriching.",
    avatar: 'https://picsum.photos/seed/team3/200/200',
    imageHint: 'portrait person',
  },
];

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


export default function AboutPage() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { toast } = useToast();
  const [state, formAction] = useActionState(sendContactMessage, contactInitialState);

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: t('Error' as any),
        description: state.error,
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
            src="https://picsum.photos/seed/about-hero/1920/1080"
            alt="A diverse group of happy people traveling"
            fill
            className="object-cover"
            priority
            data-ai-hint="people traveling"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
            <h1 className="font-headline text-4xl font-bold md:text-6xl">
              {t('About Ryokou')}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-white/80">
              {t('We believe travel is more than just seeing new places; it\'s about creating lasting memories.')}
            </p>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="container mx-auto max-w-4xl">
            <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
              <div className="space-y-6">
                <h2 className="font-headline text-3xl font-bold">
                  {t('Our Mission')}
                </h2>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  {t('At Ryokou, our mission is to craft extraordinary travel experiences that go beyond the ordinary. We specialize in creating personalized journeys that are as unique as our clients. We handle every detail, so you can immerse yourself in the adventure.')}
                </p>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  {t('From luxury escapes to rugged adventures, we are committed to sustainable and responsible tourism, ensuring that our journeys are not only unforgettable but also respectful of the cultures and environments we visit.')}
                </p>
              </div>
              <div className="relative h-96 w-full">
                <Image
                  src="https://picsum.photos/seed/mission-img/800/600"
                  alt="A compass on a map"
                  fill
                  className="rounded-lg object-cover shadow-lg"
                  data-ai-hint="travel planning"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-secondary/50 py-16 md:py-24">
          <div className="container mx-auto max-w-5xl">
            <div className="text-center">
              <h2 className="font-headline text-3xl font-bold">
                {t('Meet Our Team')}
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-muted-foreground">
                {t('The passionate travelers and expert planners behind your next great adventure.')}
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
              {teamMembers.map((member) => (
                <Card key={member.name} className="text-center">
                  <CardHeader>
                    <Avatar className="mx-auto h-24 w-24 border-4 border-accent">
                      <AvatarImage
                        src={member.avatar}
                        alt={member.name}
                        data-ai-hint={member.imageHint}
                      />
                      <AvatarFallback>
                        {member.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <CardTitle className="mt-4 font-headline text-xl">
                      {t(member.name as any)}
                    </CardTitle>
                    <p className="text-sm font-medium text-accent">
                      {t(member.role as any)}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {t(member.bio as any)}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="py-16 md:py-24">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center">
              <h2 className="font-headline text-3xl font-bold">
                {t('Contact Us' as any)}
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-muted-foreground">
                {t('Have questions? We\'d love to hear from you. Drop us a line and we\'ll get back to you.' as any)}
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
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
