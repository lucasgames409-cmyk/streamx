interface Props {
  params: {
    id: string;
  };
}

async function getMovie(id: string) {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${id}?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&language=pt-BR`,
    { cache: "no-store" }
  );

  return res.json();
}

async function getTrailer(id: string) {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/${id}/videos?api_key=${process.env.NEXT_PUBLIC_TMDB_API_KEY}&language=pt-BR`,
    { cache: "no-store" }
  );

  return res.json();
}

export default async function MoviePage({ params }: Props) {
  const movie = await getMovie(params.id);

  const trailerData = await getTrailer(params.id);

  const trailer = trailerData.results?.find(
    (video: any) => video.type === "Trailer"
  );

  return (
    <main className="min-h-screen bg-black text-white">
      <div
        className="h-[70vh] bg-cover bg-center flex items-end"
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
        }}
      >
        <div className="bg-gradient-to-t from-black to-transparent w-full p-10">
          <h1 className="text-5xl font-bold mb-4">
            {movie.title}
          </h1>

          <p className="max-w-2xl text-zinc-300 mb-6">
            {movie.overview}
          </p>
        </div>
      </div>

      <section className="p-10">
        <h2 className="text-3xl font-bold mb-6">
          Trailer
        </h2>

        {trailer ? (
          <iframe
            width="100%"
            height="600"
            src={`https://www.youtube.com/embed/${trailer.key}`}
            title="Trailer"
            allowFullScreen
            className="rounded-2xl"
          />
        ) : (
          <p>Trailer não disponível.</p>
        )}
      </section>
    </main>
  );
}