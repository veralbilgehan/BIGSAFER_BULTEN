export interface GazetteSection {
  status: "published" | "empty";
  title: string;
  summary: string;
  details?: string;
}

export interface GazetteDetails {
  kanun: GazetteSection;
  kararname: GazetteSection;
  yonetmelikTuzuk: GazetteSection;
  tebligKarar: GazetteSection;
  yargitay: GazetteSection;
  kvkk: GazetteSection;
  rekabet: GazetteSection;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  content: string;
}

export interface ToolItem {
  name: string;
  description: string;
  url: string;
  category: string;
}

export interface Bulletin {
  date: string;
  gazetteTitle: string;
  gazetteSummary: string;
  news: NewsItem[];
  tool: ToolItem;
  gazetteDetails?: GazetteDetails;
  customPrompt?: string; // If generated dynamically
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: string;
}
