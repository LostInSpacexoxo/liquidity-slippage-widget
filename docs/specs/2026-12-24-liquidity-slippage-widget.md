# Liquidity and slippage comparator v0.1.0

## Goal

Provide a public-data spot and perpetual L2 execution estimate for six venues through an ESM library, CLI, local server and single-tag browser widget.

## Decisions

- Request snapshots concurrently through the six pinned SDKs. Normalize levels to quote price and base quantity, including contract multipliers where required. Preserve numeric response literals through lossless parsing and decimal arithmetic.
- Spend or receive the requested quote notional on each side. Rank complete fills by VWAP and compare best and worst prices on a common base quantity. Treat USD, USDT and USDC at par, excluding fees and funding.
- Offer BTC, ETH and SOL in the selector and fixtures. Accept other live base tickers and explicit USD-family spot pairs, with venue-specific linear perp settlement. Report unavailable markets and venue failures independently.
- Serve a fixture containing normalized books so static embeds can change selection and size locally. Share the decimal calculation with the browser.
- Bound server cache lifetime, coalesce concurrent identical requests and build package artifacts during Git installs.

## Acceptance criteria

All six clients request public books for spot and perps. Both execution sides expose touch, mid, spread, depth, fills, impact and partial status. The CLI, HTTP and browser interfaces share comparable output. The browser supports themes, polling, filters, comparison bars and depth warnings. Built packages work on Node 20+.

## Test plan

Exercise SDK requests against loopback with external TCP blocked. Cover calculations, incomplete depth, error isolation, cache/CORS, CLI and linkedom interactions. Run typecheck, build, offline tests and package installs from tarball and Git HEAD. Provide an opt-in public live smoke script and exercise it against loopback during development.
