import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Code, Database, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/button';

const categories = [
  {
    title: 'Web Development',
    description: 'HTML, CSS, React & more',
    Icon: Code,
    href: '/courses/html', // Link to the first course in this category
    color: 'bg-orange-400',
  },
  {
    title: 'App Development',
    description: 'Python, Swift & more',
    Icon: Smartphone,
    href: '/courses/python',
    color: 'bg-purple-400',
  },
  {
    title: 'Databases',
    description: 'SQL, NoSQL & more',
    Icon: Database,
    href: '/courses/mongodb',
    color: 'bg-blue-400',
  },
  {
    title: 'More',
    description: 'Explore all courses',
    Icon: ArrowRight,
    href: '/courses/html', // A generic link, can be a dedicated page later
    color: 'bg-yellow-400',
  }
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">
          Let's learn something new
        </h1>
      </div>

      <div className="grid grid-cols-2 gap-4 md:gap-6">
        {categories.map((category) => (
          <Link href={category.href} key={category.title}>
            <Card className={`h-full ${category.color} text-white transition-all hover:scale-105 hover:shadow-lg`}>
              <CardContent className="flex h-full flex-col justify-between p-6">
                <category.Icon className="h-10 w-10" />
                <div>
                  <h3 className="font-headline text-xl font-bold">{category.title}</h3>
                  <p className="text-sm">{category.description}</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
            <h2 className="font-headline text-2xl font-semibold">Top Mentors</h2>
            <Button variant="link">Show all</Button>
        </div>
        <div className="space-y-4">
            <Card>
                <CardContent className="flex items-center gap-4 p-4">
                    <img src="https://picsum.photos/50/50" alt="Mentor" className="h-12 w-12 rounded-full" data-ai-hint="person avatar"/>
                    <div>
                        <p className="font-bold">Kali Momo</p>
                        <p className="text-sm text-muted-foreground">Lead UI/UX Designer</p>
                    </div>
                    <ArrowRight className="ml-auto h-5 w-5 text-muted-foreground" />
                </CardContent>
            </Card>
             <Card>
                <CardContent className="flex items-center gap-4 p-4">
                    <img src="https://picsum.photos/50/50?grayscale" alt="Mentor" className="h-12 w-12 rounded-full" data-ai-hint="person avatar"/>
                    <div>
                        <p className="font-bold">Alex Doe</p>
                        <p className="text-sm text-muted-foreground">Senior Software Engineer</p>
                    </div>
                     <ArrowRight className="ml-auto h-5 w-5 text-muted-foreground" />
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
