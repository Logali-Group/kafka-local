import cds from "@sap/cds";
import startKafkaConsumer from "./kafka-consumer.js";

cds.on("bootstrap", async (app) => {
  await startKafkaConsumer();
});

export default cds.server;
