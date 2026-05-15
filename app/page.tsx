"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Movie {
  id: number;
  title: string;
  poster_path: string;
}

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    async function fetchMovies() {
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/popular?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&language=pt-BR`
        );

        const data = await response.json();

        setMovies(data.results || []);
      } catch (error) {
        console.log("Erro ao carregar filmes", error);
      }
    }

    fetchMovies();
  }, []);

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <header className="flex items-center justify-between mb-10">
        <h1 className="text-5xl font-bold text-red-600">
          STREAMX
        </h1>

        <nav className="flex gap-6 text-zinc-300">
          <a href="/">Home</a>
          <a href="/contact">Contato</a>
          <a href="/terms">Termos</a>
        </nav>
      </header>

      <section className="mb-16">
        <div className="bg-zinc-900 rounded-3xl p-10 flex flex-col justify-center h-[400px]">
          <h2 className="text-6xl font-bold mb-6">
            STREAMX
          </h2>

          <p className="text-zinc-300 text-xl max-w-2xl">
            Assista trailers, descubra filmes populares
            e explore o melhor do entretenimento.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-4xl font-bold mb-8">
          Filmes Populares
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {movies.map((movie) => (
            <Link
              href={`/movie/${movie.id}`}
              key={movie.id}
            >
              <div className="bg-zinc-900 rounded-2xl overflow-hidden hover:scale-105 transition cursor-pointer">
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                  className="w-full h-80 object-cover"
                />

                <div className="p-4">
                  <h3 className="font-bold">
                    {movie.title}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <footer className="border-t border-zinc-800 mt-20 p-10 text-zinc-400 flex gap-6">
        <a href="/privacy">Privacidade</a>
        <a href="/terms">Termos</a>
        <a href="/contact">Contato</a>
      </footer>
    </main>
  );
}