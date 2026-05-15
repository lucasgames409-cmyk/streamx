export default function AdminPage() {
  return (
    <main className="min-h-screen bg-black text-white p-10">
      <h1 className="text-5xl font-bold text-red-600 mb-10">
        Painel Admin
      </h1>

      <div className="bg-zinc-900 p-8 rounded-2xl max-w-xl">
        <input
          type="text"
          placeholder="Nome do filme"
          className="w-full p-4 rounded-xl bg-zinc-800 mb-4"
        />

        <input
          type="file"
          className="w-full p-4 rounded-xl bg-zinc-800 mb-6"
        />

        <button className="bg-red-600 px-6 py-3 rounded-xl">
          Upload
        </button>
      </div>
    </main>
  );
}