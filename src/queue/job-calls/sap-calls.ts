import { sapQueue } from "@/src/queue/queue";

export async function addJobToSapQueue(
  sapId: string,
  sapData: Record<string, any>,
) {
  return await sapQueue.add("create-sap", {
    sapId: sapId,
    sapData: sapData,
  });
}
