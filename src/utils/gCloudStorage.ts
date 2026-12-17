import { Storage } from "@google-cloud/storage";

// Reuse one client: creating a Storage instance per download is expensive
let storage: Storage | undefined;

export async function getFileFromBucket(bucketName: string, fileName: string) {
  storage ??= new Storage();

  try {
    const contents = await storage.bucket(bucketName).file(fileName).download();
    return contents.toString();
  } catch (err) {
    console.error(
      `Error fetching file: ${fileName} from bucket: ${bucketName}. Error: ${err}`,
    );
    return;
  }
}
