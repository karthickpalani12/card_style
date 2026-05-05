import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/login")({ component: Login });

function Login() {
  return <AuthForm mode="login" />;
}

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const isLogin = mode === "login";
  return (
    <div className="mx-auto grid min-h-[80vh] max-w-md place-items-center px-4 py-16">
      <div className="w-full">
        <h1 className="font-display text-4xl font-semibold">{isLogin ? "Welcome back" : "Create account"}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {isLogin ? "Sign in to continue your edit." : "Join Lumière Circle for member perks."}
        </p>
        <div className="mt-8 grid gap-2">
          <button className="flex items-center justify-center gap-2 rounded-full border border-border bg-background py-3 text-sm font-medium hover:bg-secondary">
            <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            Continue with Google
          </button>
          <button className="flex items-center justify-center gap-2 rounded-full border border-border bg-foreground py-3 text-sm font-medium text-background hover:opacity-90">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 12.04c-.03-2.4 1.96-3.55 2.05-3.61-1.12-1.64-2.86-1.86-3.48-1.89-1.48-.15-2.89.87-3.64.87-.76 0-1.92-.85-3.16-.83-1.62.02-3.13.95-3.97 2.4-1.7 2.94-.43 7.29 1.21 9.68.81 1.17 1.77 2.49 3.03 2.44 1.22-.05 1.68-.79 3.16-.79 1.47 0 1.89.79 3.18.76 1.31-.02 2.14-1.19 2.95-2.37.93-1.36 1.31-2.69 1.34-2.76-.03-.01-2.57-.99-2.6-3.92zM14.74 4.97c.67-.81 1.13-1.94.99-3.07-.97.04-2.14.65-2.84 1.46-.62.72-1.18 1.87-1.03 2.97 1.08.08 2.19-.55 2.88-1.36z"/></svg>
            Continue with Apple
          </button>
        </div>
        <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" />OR<span className="h-px flex-1 bg-border" />
        </div>
        <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); window.location.href = "/profile"; }}>
          {!isLogin && <input placeholder="Full name" className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-foreground" />}
          <input type="email" placeholder="Email" className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-foreground" />
          <input type="password" placeholder="Password" className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-foreground" />
          <button type="submit" className="w-full rounded-full bg-foreground py-3.5 text-sm font-medium text-background hover:opacity-90">
            {isLogin ? "Sign in" : "Create account"}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          {isLogin ? (
            <>New to Lumière? <Link to="/signup" className="font-medium text-foreground underline">Create account</Link></>
          ) : (
            <>Already a member? <Link to="/login" className="font-medium text-foreground underline">Sign in</Link></>
          )}
        </p>
      </div>
    </div>
  );
}
