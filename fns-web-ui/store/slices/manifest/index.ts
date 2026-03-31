import { containersApi } from "@/store/slices/containers";

interface ResultResponse<T> {
  succeeded: boolean;
  data: T;
  messages: string[];
}

export const {
  useUploadManifestMutation,
  useLazyGetManifestDownloadUrlQuery,
} = containersApi.injectEndpoints({
  endpoints: (builder) => ({
    uploadManifest: builder.mutation<string, { file: File; containerId: number }>({
      query: ({ file, containerId }) => {
        const formData = new FormData();
        formData.append("ManifestFile", file);
        formData.append("ContainerId", String(containerId));
        return {
          url: "/Manifest/Upload",
          method: "POST",
          body: formData,
        };
      },
      transformResponse: (response: ResultResponse<string>) => {
        if (!response.succeeded) {
          throw new Error(response.messages?.[0] ?? "Upload failed");
        }
        return response.data ?? "";
      },
      invalidatesTags: (_result, _error, { containerId }) => [
        { type: "Container", id: containerId },
      ],
    }),
    getManifestDownloadUrl: builder.query<string, number>({
      query: (containerId) => `/Manifest/Download?containerId=${containerId}`,
      transformResponse: (response: ResultResponse<string>) => {
        if (!response.succeeded || !response.data) {
          throw new Error(response.messages?.[0] ?? "Failed to get download URL");
        }
        return response.data;
      },
    }),
  }),
});
