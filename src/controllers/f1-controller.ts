import { FastifyRequest, FastifyReply } from "fastify";
import * as service from "../services/f1-service.js";

export const getDrivers = async (request: FastifyRequest, reply: FastifyReply) => {
  const drivers = await service.getDriversList();
  reply.status(200).send(drivers);
};

export const getDriverDetails = async (
  request: FastifyRequest<{ Params: { id: string } }>, 
  reply: FastifyReply
) => {
  const id = parseInt(request.params.id);
  const driver = await service.getDriverById(id);

  if (!driver) {
    reply.status(404).send({ message: "Driver Not Found" });
  } else {
    reply.status(200).send(driver);
  }
};

export const getTeams = async (request: FastifyRequest, reply: FastifyReply) => {
  const teams = await service.getTeamsList();
  reply.status(200).send(teams);
};