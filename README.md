# Boost make.fun's newest posts on X

[![make.fun · boost-x-daily-20261212-2000](https://make.fun/badge/boost-x-daily-20261212-2000.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261212-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261212-2000/chillboy67/mf-boost-x-1212/rank.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261212-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261212-2000/chillboy67/mf-boost-x-1212/reward.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261212-2000)

Four quote posts boosting make.fun's newest X posts, from the public account [@chillboy_67](https://x.com/chillboy_67).

`POSTS.json` lists the quote posts made for this bounty. `main.ts` reads it (located via `import.meta.url`, independent of the working directory) and writes `posts.counts.json` — `{"count": n, "posts": [...]}` — to `$MAKEFUN_OUTPUT_DIR` (default `/output`). Deterministic, no network, no dependencies.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/posts.counts.json
```

Each entry in `POSTS.json` records one quote post, so `count` in the output always matches the number of posts actually made — the file is updated as the posts go out, and the output stays byte-identical for a given `POSTS.json`.

## License

MIT
