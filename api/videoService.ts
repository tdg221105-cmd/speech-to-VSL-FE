import axiosClient from "./axiosClient";

export interface ProcessVideoResponse {
  success: boolean;
  video_url: string;
  filename: string;
  transcription?: any;
  statistics?: {
    total_found: number;
    unique_words: number;
    direct_matches: number;
    synonym_matches: number;
    coverage_percentage: number;
    total_vocabulary: number;
  };
}

export const videoService = {
  /**
   * Gửi video để xử lý và nhận về video đã được xử lý
   */
  processVideo: async (file: File): Promise<ProcessVideoResponse> => {
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axiosClient.post(
        `${process.env.NEXT_PUBLIC_API_URL}/process-video`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          timeout: 300001, // 60 seconds timeout cho video processing
        }
      );

      return response.data || response;
    } catch (error) {
      console.error("Error processing video:", error);
      throw new Error("Không thể xử lý video. Vui lòng thử lại.");
    }
  },
};
