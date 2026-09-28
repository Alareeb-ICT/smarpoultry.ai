/**
 * Single place to configure every Resources page asset.
 * - video: paste a standard YouTube URL (watch?v=, youtu.be/, or /embed/).
 * - PDFs: import files from src/assets and assign them here, e.g.
 *     import successStoryEnglish from "@/assets/SmartPoultry-Success-Story-English.pdf";
 *   Leaving a value as null shows a polished "coming soon" state.
 */
export const RESOURCES_VIDEO_PLACEHOLDER = "YOUR_YOUTUBE_URL_HERE";

export const resources: {
  video: string;
  successStory: { en: string | null; ar: string | null };
  solutionBrief: { en: string | null; ar: string | null };
} = {
  video: RESOURCES_VIDEO_PLACEHOLDER,
  successStory: { en: null, ar: null },
  solutionBrief: { en: null, ar: null },
};

export function toYouTubeEmbed(url: string): string | null {
  if (!url || url === RESOURCES_VIDEO_PLACEHOLDER) return null;
  const m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}?rel=0` : null;
}
