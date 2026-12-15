import {
  createClient,
  type CurriculumSdkClient,
} from "@oaknational/internal-curriculum-sdk";

import getServerConfig from "@/node-lib/getServerConfig";

/**
 * The internal curriculum SDK client, or null when
 * INTERNAL_CURRICULUM_API_URL and INTERNAL_CURRICULUM_API_KEY are not both
 * set. Queries fall back to curriculum-api-2023 when it is null.
 */
export const getInternalCurriculumClient = (): CurriculumSdkClient | null => {
  const endpoint = getServerConfig("internalCurriculumApiUrl");
  const apiKey = getServerConfig("internalCurriculumApiKey");

  if (!endpoint || !apiKey) {
    return null;
  }

  return createClient({ endpoint, apiKey });
};
