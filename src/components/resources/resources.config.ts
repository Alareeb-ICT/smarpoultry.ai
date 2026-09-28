/**
 * Single place to configure every Resources page asset.
 * - video: paste a standard YouTube URL (watch?v=, youtu.be/, or /embed/).
 * - PDFs: placed directly in public/docs/ and served as static assets.
 *   Leaving a value as null shows a polished "coming soon" state.
 */

export const RESOURCES_VIDEO_PLACEHOLDER = "YOUR_YOUTUBE_URL_HERE";

export const resources: {
  video: string;
  successStory: { en: string | null; ar: string | null };
  solutionBrief: { en: string | null; ar: string | null };
} = {
  video: "https://youtube.com/watch?v=G9fnvFSYzac",
  successStory: {
    en: "/docs/SmartPoultry-Success-Story-English.pdf",
    ar: "/docs/SmartPoultry-Success-Story-Arabic.pdf",
  },
  solutionBrief: {
    en: "/docs/SmartPoultry-Solution-Brief-English.pdf",
    ar: "/docs/SmartPoultry-Solution-Brief-Arabic.pdf",
  },
};

export function toYouTubeEmbed(url: string): string | null {
  if (!url || url === RESOURCES_VIDEO_PLACEHOLDER) return null;
  const m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}?rel=0` : null;
}