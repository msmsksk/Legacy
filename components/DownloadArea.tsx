import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { hasAccess } from "@/lib/access";
import { LoginButton, LogoutButton } from "./AuthButtons";

export default async function DownloadArea() {
  const user = (await getServerSession(authOptions))?.user;
  const allowed = user ? await hasAccess(user.id) : false;

  return (
    <section id="download" className="rounded-2xl border-2 border-indigo-500/60 bg-indigo-950/40 p-6 text-center sm:p-10">
      <h2 className="text-2xl font-bold">Download</h2>
      {!user ? (
        <>
          <p className="mx-auto my-4 max-w-md text-slate-300">
            O acesso é restrito. Entre com sua conta do Discord para verificarmos a permissão.
          </p>
          <LoginButton />
        </>
      ) : (
        <div className="mt-5 flex flex-col items-center gap-4">
          <div className="flex items-center gap-3">
            {user.image && <img src={user.image} alt="" className="h-12 w-12 rounded-full" />}
            <span className="font-semibold">{user.name}</span>
          </div>
          {allowed ? (
            <a href="/api/download" className="btn bg-amber-400 text-slate-950 shadow-[0_5px_0_#a16207]">
              Baixar ROM (.sfc)
            </a>
          ) : (
            <p className="max-w-md text-slate-300">
              Seu acesso ainda não foi liberado. Fale com a equipe no Discord e informe seu ID:{" "}
              <code className="text-cyan-300">{user.id}</code>
            </p>
          )}
          <LogoutButton />
        </div>
      )}
    </section>
  );
}
