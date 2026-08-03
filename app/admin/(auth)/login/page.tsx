import { loginAction } from "@/lib/actions/auth";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="min-h-screen flex items-center justify-center bg-ink px-4">
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-3 mb-8 justify-center">
          <div className="w-10 h-10 rounded-lg bg-gold flex items-center justify-center">
            <span className="font-serif font-bold text-white text-sm">RE</span>
          </div>
          <div className="font-serif font-bold text-lg text-white">Royal Express</div>
        </div>

        <div className="bg-ink-panel border border-ink-border rounded-xl p-8">
          <h1 className="text-xl font-semibold text-white mb-1">Admin Sign In</h1>
          <p className="text-sm text-ink-muted mb-6">Sign in to manage shipments</p>

          {error && (
            <div className="mb-5 rounded-lg border border-red/30 bg-red/10 px-4 py-3 text-sm text-red">
              Invalid email or password.
            </div>
          )}

          <form action={loginAction} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-xs font-medium uppercase tracking-wide text-ink-muted mb-2">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="username"
                className="w-full rounded-lg bg-ink border border-ink-border px-4 py-2.5 text-sm text-white outline-none focus:border-gold transition-colors"
                placeholder="admin@royalexpress.com"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-xs font-medium uppercase tracking-wide text-ink-muted mb-2">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                className="w-full rounded-lg bg-ink border border-ink-border px-4 py-2.5 text-sm text-white outline-none focus:border-gold transition-colors"
                placeholder="********"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-gold hover:bg-gold-light transition-colors py-2.5 text-sm font-semibold text-white"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
