import AuthSessionProvider from "./components/SessionProvider";
import NavBar from "./components/Navbar";

export default function RootLayout({ children }: { children: React.ReactNode }) {

  return (
    <html lang="es">
      <body>
        <AuthSessionProvider>
        <NavBar />
        {children}
        </AuthSessionProvider>
      </body>
    </html>
  );
}
