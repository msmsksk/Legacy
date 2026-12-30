"use client";
import { signIn, signOut } from "next-auth/react";

export function LoginButton() {
  return (
    <button onClick={() => signIn("discord")} className="btn bg-[#5865F2] text-white shadow-[0_5px_0_#3a43a8]">
      Entrar com Discord
    </button>
  );
}

export function LogoutButton() {
  return (
    <button onClick={() => signOut()} className="text-sm text-slate-400 underline underline-offset-4 hover:text-white">
      Sair
    </button>
  );
}
