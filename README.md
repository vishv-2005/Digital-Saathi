# Digital Shaathi · Knowledge-grounded chatbot

The `chat-bot` branch implements the assistant that answers digital literacy and cyber-safety questions using a reviewed knowledge collection. It supports English, Hindi and Gujarati. The chatbot uses an Express API; the browser sends the question to the server.

## How a question becomes an answer

1. The [chat route](backend/src/routes/ai.routes.js) accepts `POST /api/ai/chat`, applies rate limiting and requires a message.
2. The [AI service](backend/src/services/ai.service.js) handles the request and calls [hybrid retrieval](backend/src/services/retrieval.service.js). Retrieval combines text matches and embedding similarity, ranks passages and checks document eligibility.
3. When the available evidence supports an answer, the service passes the retrieved context to the configured answer provider and validates citation IDs against the retrieved documents. When evidence is insufficient, it returns an abstention. Clients can distinguish that outcome from an answer with sources.

## Where the evidence comes from

[Ingestion](backend/src/services/ingestion.service.js), [parsers](backend/src/services/parsers.service.js) and the [embedding service](backend/src/services/embedding.service.js) prepare material for retrieval. The [knowledge model](backend/src/models/knowledge.model.js) and [database migrations](backend/src/db/migrations) define storage. Review and administration use separate protected routes. Configure provider selection, database access and backend-only credentials through [the example environment](backend/.env.example).

## Run and verify

```sh
npm ci
npm --prefix backend ci
cp -n backend/.env.example backend/.env
npm --prefix backend run dev
```

In another terminal, run `npm run dev` and open the chat widget. Try a question covered by the knowledge collection and inspect its sources, then ask an unrelated question and check the abstention. Run `npm --prefix backend test` for the retrieval and answer tests. Use fictional questions when testing because conversations go to the API.

[Live site](https://digitalshaathi.com/) · [Integrated project guide](https://github.com/vishv-2005/Digital-Saathi/blob/main/README.md) · [Earlier project constitution](https://github.com/vishv-2005/Digital-Saathi/blob/03e4592d44a22f3dc61c58acba4e23226a2b500c/README.md)
