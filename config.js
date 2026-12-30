// Edit this file to make the site yours. Leave a link as '' to hide it.
export const site = {
  name: 'Nihal',
  whatsapp: '',        // country code + number, digits only, e.g. 923001234567
  email: '',           // you@example.com
  instagram: '',       // full URL
  linkedin: '',        // full URL
  formEndpoint: '',    // optional: Formspree URL to receive form messages
};

export const categories = ['YouTube Long-Form Videos', 'Instagram Reels', 'YouTube Shorts', 'Promotional Videos', 'Cinematic Edits'];

// type: 'youtube' | 'vimeo' | 'instagram' | 'file'
// id: video ID (Instagram: the code after /reel/). For 'file', a path such as 'videos/demo.mp4'
// thumb: optional image path, e.g. 'thumbs/demo.jpg' (YouTube thumbnails load automatically)
// Add a video by copying one line.
export const projects = [
  { category: categories[0], title: 'Sample: Documentary Story', text: 'Long-form edit built around pacing and sound.', type: 'youtube', id: '', thumb: '' },
  { category: categories[1], title: 'Sample: Lifestyle Reel', text: 'Beat-matched cuts with clean captions.', type: 'instagram', id: '', thumb: '' },
  { category: categories[2], title: 'Sample: Creator Short', text: 'Strong opening hook and tight timing.', type: 'youtube', id: '', thumb: '' },
  { category: categories[3], title: 'Sample: Product Promo', text: 'Short promo with motion titles.', type: 'vimeo', id: '', thumb: '' },
  { category: categories[4], title: 'Sample: Travel Film', text: 'Colour-graded montage with layered sound.', type: 'youtube', id: '', thumb: '' },
];
