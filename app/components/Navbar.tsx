"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function NavBar() {
  const { data: session } = useSession();

  return (
    <nav>
      <ul>
        <Link href="/">Inicio</Link> {" | "}
        <Link href="/blogs">Blogs</Link> {" | "}
        <Link href="/users">Usuarios</Link> {" | "}
        {session ? (
          <>
            <Link href="/blogs/new">Nuevo Blog</Link> {" | "}
            <em>{session.user?.name} logged in</em>{" "}
            <button onClick={() => signOut()}>logout</button>
          </>
        ) : (
          <Link href="/login">login</Link>
        )}
      </ul>
    </nav>
  );
}