export type IdNameDto = {
  id: number;
  name: string;
  uniqueName?: string; // stable key the API matches on (e.g. "fat_loss")
};

export type IdNameDescriptionDto = {
  id: number;
  name: string;
  uniqueName?: string;
  description: string;
};
