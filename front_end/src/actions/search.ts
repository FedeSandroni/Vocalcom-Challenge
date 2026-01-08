"use server";

import type {
  WordSearchRequest,
  ApiWordSearchResponse,
  SearchWordsResult,
} from "@/types";
import { mapApiResponse } from "@/utils/transformers/search";
import { axiosInstance } from "@/utils/axios-instance";

export const searchWords = async (
  request: WordSearchRequest
): Promise<SearchWordsResult> => {
  try {
    const data = await axiosInstance.post<
      ApiWordSearchResponse,
      ApiWordSearchResponse
    >("/wordsearch", request);

    return { ok: true, data: mapApiResponse(data) };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    return { ok: false, message: error?.message ?? "Error" };
  }
};
