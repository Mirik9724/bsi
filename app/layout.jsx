import '../css/normalize.css';
import '../css/styles.css';
import '../css/mlg-v1.css';
import AgreementPanel from "@/app/AgreementModal";

export const metadata = {
    title: 'Brawl Stars: Огуречный Спайк',
    description: 'Brawl Stars: Огуречный Спайк - новый ивент в игре',
    icons: {
        icon: '/img/logo/logo.png',
    }
};

export default function RootLayout({ children }) {
    return (
        <html lang="ru">
        <head>
            <meta name="theme-color" content="#4287f5" />
        </head>
        <body>
        <AgreementPanel />
        {children}
        </body>
        </html>
    );
}
