import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api, { img } from "../services/api";
import { useApp } from "../context/AppContext";
import WatchProviders from "../components/WatchProviders";

export default function MovieDetail() {
  const { t, loc, genre, country } = useApp();
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setMovie(null);
    setNotFound(false);

    api
      .get(`/movies/${id}`)
      .then((res) => setMovie(res.data))
      .catch(() => setNotFound(true));
  }, [id]);

  if (notFound) {
    return <p className="p-20 text-center text-tx2">{t("detail.notFound")}</p>;
  }

  if (!movie) {
    return <div className="skel m-[5vw] h-96 rounded-2xl" />;
  }

  const text = loc(movie);
  const backdrop = img(movie.backdropPath, "w1280");
  const poster = movie.posterUrl || img(movie.posterPath, "w500");
  const na = t("detail.na");

  const places = movie.countryCodes?.length
    ? movie.countryCodes.map(country).join(", ")
    : movie.countries?.join(", ") || na;

  const genres = movie.genres?.map((g) => genre(g.name)).join(", ");
  const runtime = movie.runtime
    ? `${t("detail.minutes", { n: movie.runtime })} · `
    : "";

  return (
    <main>
      <div
        className="h-64 sm:h-96"
        style={{
          background: `linear-gradient(transparent 30%, var(--bg)), ${
            backdrop ? `url(${backdrop}) center/cover` : "var(--bur)"
          }`,
        }}
      />

      <div className="mx-auto -mt-40 grid max-w-5xl gap-8 px-[5vw] pb-16 md:grid-cols-[260px_1fr]">
        <div className="mx-auto w-56 md:w-full">
          {poster && (
            <img
              src={poster}
              alt={text.title}
              className="rounded-2xl border border-bd shadow-2xl"
            />
          )}
        </div>

        <div className="rise">
          <h1 className="font-display text-4xl font-bold">{text.title}</h1>

          {movie.originalTitle && movie.originalTitle !== text.title && (
            <p className="text-tx2">{movie.originalTitle}</p>
          )}

          {text.tagline && <p className="mt-2 italic text-gold">{text.tagline}</p>}

          <p className="mt-3 font-mono text-sm text-tx2">
            {movie.releaseYear} · {runtime}
            {genres} · ★ {movie.voteAverage?.toFixed(1)} (
            {t("detail.votes", { n: movie.voteCount })})
          </p>

          <p className="mt-5 max-w-prose leading-relaxed">{text.overview}</p>
          {text.fallback && (
            <p className="mt-1 text-xs text-tx2">{t("detail.fallback")}</p>
          )}

          <dl className="mt-6 grid gap-1 text-sm">
            <dt className="text-tx2">{t("detail.director")}</dt>
            <dd>{movie.director || na}</dd>
            <dt className="mt-2 text-tx2">{t("detail.country")}</dt>
            <dd>{places}</dd>
          </dl>

          {movie.trailerKey && (
            <a
              className="btn mt-6 inline-block"
              href={`https://www.youtube.com/watch?v=${movie.trailerKey}`}
              target="_blank"
              rel="noreferrer"
            >
              {t("detail.trailer")}
            </a>
          )}

          <WatchProviders
            providers={movie.providers}
            syncedAt={movie.providersSyncedAt}
          />

          {movie.cast?.length > 0 && (
            <>
              <h2 className="mb-3 mt-10 font-display text-2xl font-bold">
                {t("detail.cast")}
              </h2>

              <div className="flex gap-4 overflow-x-auto pb-2">
                {movie.cast.map((person) => (
                  <div
                    key={person.name + person.character}
                    className="w-24 shrink-0 text-center text-xs"
                  >
                    <div className="mb-1 aspect-square overflow-hidden rounded-full bg-bg2">
                      {person.profilePath && (
                        <img
                          loading="lazy"
                          src={img(person.profilePath, "w185")}
                          alt={person.name}
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>
                    <b>{person.name}</b>
                    <br />
                    <span className="text-tx2">{person.character}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
