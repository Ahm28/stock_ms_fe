import LoginForm from "./loginForm";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen w-screen justify-center">
      <div className="flex w-full items-center justify-center px-6 py-10 sm:px-10 lg:w-1/2 lg:px-16">
        <div className="w-full max-w-md space-y-8">
          <div>
            <p className="text-sm font-medium tracking-wide text-dark">
              Welcome back
            </p>
            <h1 className="mt-1.5 text-3xl font-semibold tracking-tight text-dark sm:text-4xl">
              Sign in to your account
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Enter your email and password to continue.
            </p>
          </div>

          <div className="space-y-4 shadow-black/40">
            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  );
}