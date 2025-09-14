import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { PackageCard } from '@/components/package-card';
import { RecommendationTool } from '@/components/recommendation-tool';
import { getPackages } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowDown, BedDouble, Briefcase, Plane } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function Home() {
  const packages = getPackages();
  const heroImage = PlaceHolderImages.find((p) => p.id === 'main-hero');

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="relative flex h-[60vh] w-full items-center justify-center text-center text-white md:h-[80vh]">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 mx-auto max-w-4xl p-4">
            <h1 className="font-headline text-4xl font-bold !leading-tight tracking-tighter md:text-6xl lg:text-7xl">
              Unforgettable Journeys, Crafted for You
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
              Discover bespoke travel experiences that transcend the ordinary.
              Your next adventure awaits.
            </p>
            <div className="mt-8 flex justify-center">
              <Button
                asChild
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90"
              >
                <a href="#packages">
                  Explore Packages <ArrowDown className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section id="recommendations" className="bg-secondary py-16 md:py-24">
          <div className="container max-w-4xl">
            <RecommendationTool />
          </div>
        </section>

        <section id="packages" className="py-16 md:py-24">
          <div className="container">
            <Tabs defaultValue="packages" className="w-full">
              <TabsList className="grid w-full grid-cols-3 md:mx-auto md:w-1/2">
                <TabsTrigger value="packages">
                  <Briefcase className="mr-2" /> Packages
                </TabsTrigger>
                <TabsTrigger value="flights">
                  <Plane className="mr-2" /> Flights
                </TabsTrigger>
                <TabsTrigger value="hotels">
                  <BedDouble className="mr-2" /> Hotels
                </TabsTrigger>
              </TabsList>
              <TabsContent value="packages">
                <div className="py-12">
                  <h2 className="mb-4 text-center font-headline text-3xl font-bold md:text-4xl">
                    Curated Travel Packages
                  </h2>
                  <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
                    Explore our hand-picked selection of luxury travel
                    packages. Use the search below to find your perfect getaway.
                  </p>
                  <div className="mx-auto mb-8 max-w-lg">
                    <Input
                      type="search"
                      placeholder="Search by destination, tag, or name..."
                      className="h-12 text-base"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {packages.map((pkg) => (
                      <PackageCard key={pkg.id} packageData={pkg} />
                    ))}
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="flights">
                <Card className="mt-12">
                  <CardHeader>
                    <CardTitle>Flights</CardTitle>
                    <CardDescription>
                      This feature is coming soon!
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p>
                      We are working hard to bring you a seamless flight booking
                      experience. Stay tuned!
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="hotels">
                <Card className="mt-12">
                  <CardHeader>
                    <CardTitle>Hotels</CardTitle>
                    <CardDescription>
                      This feature is coming soon!
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p>
                      Soon you will be able to book from our curated list of
                      luxury hotels.
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
