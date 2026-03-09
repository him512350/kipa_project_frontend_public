import Link from 'next/link';

interface LogoProps {
    className?: string;
}

export default function Logo({ className }: LogoProps) {
    return (
        <Link href="/" className={className}>
            <span className="sr-only">Kipa</span>
            <h1 className="text-2xl font-bold tracking-wide underline decoration-4">K i p a</h1>
        </Link>
    );
}
