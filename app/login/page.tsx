export default function LoginPage() {
  return (
    <main className="min-h-screen bg-black flex items-center justify-center text-white">
      <div className="bg-zinc-900 p-10 rounded-2xl w-full max-w-md">
        <h1 className="text-4xl font-bold text-red-600 mb-8">
          STREAMX LOGIN
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-4 rounded-xl bg-zinc-800 mb-4 outline-none"
        />

        <input
          type="password"
          placeholder="Senha"
          className="w-full p-4 rounded-xl bg-zinc-800 mb-6 outline-none"
        />

        <button className="w-full bg-red-600 hover:bg-red-700 p-4 rounded-xl font-bold">
          Entrar
        </button>
      </div>
    </main>
  );
}