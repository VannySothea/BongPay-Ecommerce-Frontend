'use client';
import { ThemeProvider as NextThemesProvider } from "next-themes";
import Header from "../layout.tsx/header";
import { usePathname } from "next/navigation";

export function ThemeProvider({
    children,
    ...props
} : React.ComponentProps<typeof NextThemesProvider>) {
    const pathname = usePathname();
    const isNotAuth = !pathname.includes("/auth/");

    return(
        <NextThemesProvider {...props}>
            {isNotAuth && <Header />}
            <main className={isNotAuth ? 'section-margin' : ''}>
                {children}
            </main>
        </NextThemesProvider>
    )
}