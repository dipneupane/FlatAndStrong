export type AsyncStatus = "idle" | "loading" | "ready";

export interface AsyncItems<T> {
  items: T[];
  status: AsyncStatus;
  onOpen?: () => void;
}

export function readyItems<T>(items: T[]): AsyncItems<T> {
  return { items, status: "ready" };
}

export function fromQuery<T>(query: {
  data?: T[];
  isLoading: boolean;
}): AsyncItems<T> {
  return {
    items: query.data ?? [],
    status: query.isLoading ? "loading" : "ready",
  };
}

export const EMPTY_READY: AsyncItems<never> = { items: [], status: "ready" };
