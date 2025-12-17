import { Kafka } from "kafkajs";
import "dotenv/config";

const kafka = new Kafka({
  clientId: "cap-kafka-cloud",
  brokers: [process.env.KAFKA_BROKER],
});

export default kafka;
