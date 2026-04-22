# zeroski-studio

Local web playground for Zero. API playground, Claude Code config
wizard, apikey management UI.

Status: **v0.0.1 placeholder**. Real UI lands post-RFC.

## Run (planned)

```bash
zeroski studio
# or standalone
npm run dev
```

Studio runs entirely **on your laptop**. It opens a local web page
and talks HTTP to the Zero Worker. Your apikey never leaves the
machine except as an `Authorization: Bearer` header over TLS.

## What you can do here (planned)

- Paste an apikey, explore `/@<cmd>` endpoints interactively
- Generate a Claude Code / Claude Desktop config for the MCP bridge
- Rotate, name, and scope your apikeys
- Replay a trace envelope you received over email or Telegram

## What this is NOT

Studio is a local client. It is **not**:

- bundled with the Zero kernel
- a hosted service
- a place where Zero trace storage, capability logic, or router
  decisions happen

Those live in the Zero cloud and are not redistributed.

## Contributing

UI surface proposals go through
[`tokencube/zeroski-rfcs`](https://github.com/tokencube/zeroski-rfcs)
(coming soon). PRs for UI/UX improvements are welcome against
published RFCs.

## License

MIT. See [LICENSE](./LICENSE).
