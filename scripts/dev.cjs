// The hosted preview passes Vite-style flags. Forward the corresponding Next options.
process.argv = process.argv.slice(0, 2).concat("dev", "--webpack",
  process.argv.slice(2).filter(arg => arg !== "--strictPort")
    .map(arg => arg === "--host" ? "--hostname" : arg)
)
require("next/dist/bin/next")
