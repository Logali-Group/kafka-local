import  kafka  from "./kafka/client.js";

async function startKafkaConsumer() {

  const consumer = kafka.consumer({ groupId: "sales-orders-group-local" });
  await consumer.connect();
  await consumer.subscribe({ topic: "sales-orders", fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      if (!message.value || message.value.toString().trim() === "") {
        console.warn("Received an empty or invalid message, skipping.");
        return;
      }

      try {
        console.log(`Received message: ${message.value.toString()}`);
      } catch (error) {
        throw new Error(`Error processing message: ${error.message}`);
      }
    },
  });
}

export default startKafkaConsumer;
