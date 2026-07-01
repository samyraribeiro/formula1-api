import fastify from "fastify";
import cors from "@fastify/cors";
import { getDrivers, getDriverDetails, getTeams } from "./controllers/f1-controller.js";

const server = fastify({ logger: true });

// As rotas podem continuar no escopo global sem problemas
server.get("/api/drivers", getDrivers);
server.get("/api/drivers/:id", getDriverDetails);
server.get("/api/teams", getTeams);

const start = async () => {
  try {
    // Colocando o registro do CORS aqui dentro, onde o 'await' é 100% suportado por qualquer formato
    await server.register(cors, {
      origin: "*",
      methods: ["GET", "POST", "PUT", "DELETE", "PATCH"]
    });

    await server.listen({ port: 3333 });
    console.log("🏎️ Fastify F1 API rodando com CORS ativado em http://localhost:3333");
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();