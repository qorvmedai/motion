export interface ProjectDemo {
  id: string;
  fileName: string;
  title: string;
  category: 'Widescreen' | 'Social';
  aspect: '16:9' | '9:16';
  summary: string;
}

/**
 * 5 lightweight, high-impact original video files preserved in /public/projects/.
 * UI titles and descriptions remain anonymous to respect client confidentiality.
 */
export const projectDemos: ProjectDemo[] = [
  {
    id: 'demo-01',
    fileName: 'dmflux-brand-overview-16x9.mp4',
    title: 'Studio Brand Overview',
    category: 'Widescreen',
    aspect: '16:9',
    summary: 'Atmospheric brand showcase with neon accents and 3D-inspired depth.',
  },
  {
    id: 'demo-02',
    fileName: 'crescodb-intro-update-16x9.mp4',
    title: 'Platform Update Teaser',
    category: 'Widescreen',
    aspect: '16:9',
    summary: 'Crisp feature announcement reel with tight transition pacing.',
  },
  {
    id: 'demo-03',
    fileName: 'crescodb-lifecycle-launch.mp4',
    title: 'Launch Story Sequence',
    category: 'Social',
    aspect: '9:16',
    summary: 'Short-form vertical motion piece with clean typographic callouts.',
  },
  {
    id: 'demo-04',
    fileName: '80ca1dff-d1c8-419a-84e0-0def47f45f0b.mp4',
    title: 'Kinetic Visual Loop 01',
    category: 'Social',
    aspect: '9:16',
    summary: 'Compact motion loop designed for attention-grabbing social openers.',
  },
  {
    id: 'demo-05',
    fileName: '9a0868b0-9d80-494b-bc07-ac2f49ce2fd3.mp4',
    title: 'Kinetic Visual Loop 02',
    category: 'Social',
    aspect: '9:16',
    summary: 'Short-form motion graphic piece with sharp transitions.',
  },
];

export function getProjectVideoSrc(fileName: string): string {
  return `/projects/${encodeURIComponent(fileName)}`;
}
