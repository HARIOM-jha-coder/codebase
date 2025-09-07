
import { SignupForm } from '@/components/signup-form';
import { Icons } from '@/components/icons';
import Link from 'next/link';

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
        <div className="mx-auto flex w-full max-w-[350px] flex-col justify-center gap-6">
            <div className="flex flex-col items-center gap-4 text-center">
                <Link href="/" className="flex items-center gap-2">
                    <Icons.logo className="h-8 w-8 text-primary" />
                    <span className="font-headline text-2xl font-bold text-primary">Codebase</span>
                </Link>
                <div className="flex flex-col gap-1">
                    <h1 className="text-2xl font-semibold tracking-tight">Create an account</h1>
                    <p className="text-sm text-muted-foreground">
                        Enter your details below to create your account.
                    </p>
                </div>
            </div>
            <SignupForm />
            <p className="px-8 text-center text-sm text-muted-foreground">
                <Link
                    href="/login"
                    className="underline underline-offset-4 hover:text-primary"
                >
                    Already have an account? Login
                </Link>
            </p>
        </div>
    </div>
  );
}
