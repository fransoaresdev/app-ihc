import https from "node:https";
import { readFileSync } from "node:fs";
import { app } from "./app.ts";
const { PORT = "3000", TLS_KEY, TLS_CERT, NODE_ENV } = process.env;
if (TLS_KEY && TLS_CERT)
  https
    .createServer(
      { key: readFileSync(TLS_KEY), cert: readFileSync(TLS_CERT) },
      app,
    )
    .listen(Number(PORT));
else if (NODE_ENV === "development") app.listen(Number(PORT));
else throw Error("Configure TLS_KEY e TLS_CERT");
