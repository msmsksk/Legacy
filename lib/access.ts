import "server-only";

export async function hasAccess(userId: string): Promise<boolean> {
  if (!/^\d{15,22}$/.test(userId)) return false;

  const ids = (process.env.ALLOWED_DISCORD_IDS ?? "").split(",").map((s) => s.trim());
  if (ids.includes(userId)) return true;

  const { DISCORD_BOT_TOKEN: bot, DISCORD_GUILD_ID: guild, ALLOWED_ROLE_ID: role } = process.env;
  if (!bot || !guild || !role) return false;

  try {
    const res = await fetch(`https://discord.com/api/v10/guilds/${guild}/members/${userId}`, {
      headers: { Authorization: `Bot ${bot}` },
      cache: "no-store",
    });
    if (!res.ok) return false; // fora do servidor ou erro: nega
    const member: { roles: string[] } = await res.json();
    return member.roles.includes(role);
  } catch {
    return false;
  }
}
