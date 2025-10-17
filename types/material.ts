
export type Material = {
  id: string;
  title: string;
  type: "audio" | "video" | "text" | "link";
  source_url?: string;
  storage_path?: string;
  transcript?: string;
  summary?: string;
  topics?: string[];
  tags?: string[];
  entities?: any[];
  uploaded_at: string;
};
