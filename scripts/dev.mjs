import { createServer } from "node:http";
import worker from "../server/index.js";

const port = Number(process.env.PORT || 4177);

createServer(async (request, response) => {
  const body = [];
  for await (const chunk of request) body.push(chunk);
  const url = `http://127.0.0.1:${port}${request.url}`;
  const webRequest = new Request(url, {
    method: request.method,
    headers: request.headers,
    body: body.length ? Buffer.concat(body) : undefined
  });
  const webResponse = await worker.fetch(webRequest, process.env);
  response.writeHead(webResponse.status, Object.fromEntries(webResponse.headers));
  response.end(Buffer.from(await webResponse.arrayBuffer()));
}).listen(port, "127.0.0.1", () => {
  console.log(`TaxFlow AI running at http://127.0.0.1:${port}`);
});
