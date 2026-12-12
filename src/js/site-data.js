/** The facts behind the Home, Work, Builds and Archive pages. */

export const SITE = {
  name: 'William Cagas',
  university: { name: 'University of Waterloo', url: 'https://uwaterloo.ca/' },

  // In display order; `icon` is a simple-icons slug
  links: [
    { name: 'Email', url: 'mailto:wcagas@uwaterloo.ca', icon: 'gmail' },
    { name: 'GitHub', url: 'https://github.com/willcagas', icon: 'github' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/william-cagas/', icon: 'linkedin' },
    { name: 'Twitter', url: 'https://x.com/williamcagas', icon: 'x' }
  ],

  // 88×31 web buttons, in display order
  buttons: [
    { name: 'William Cagas', url: 'https://www.wcagas.com/', image: '/assets/buttons/button.gif' },
    { name: 'Ethan Tran', url: 'https://www.ethantran.ca', image: 'https://www.ethantran.ca/button.gif' },
    { name: 'Mikael Gomez', url: 'https://mikael.codes', image: 'https://www.mikael.codes/button.gif' },
    { name: 'Oscar Zhao', url: 'https://www.oscarzhao.ca', image: 'https://www.oscarzhao.ca/button.gif' },
    { name: 'Chayanth', url: 'https://chayanth.me', image: 'https://chayanth.me/button.gif' },
    { name: 'Selena', url: 'https://possiblyselena.vercel.app', image: 'https://possiblyselena.vercel.app/buttons/possiblyselena.gif' }
  ],

  // `detail` may contain HTML
  roles: [
    {
      company: 'Darwin (YC F25)',
      url: 'https://darwinrobotics.ai/',
      role: 'Member of Technical Staff (Intern)',
      detail: 'δ Helped develop an autoresearch system that hillclimbs to the frontier for scientific discovery.'
    },
    {
      company: 'WAT.ai',
      url: 'https://watai.ca',
      role: 'Technical PM',
      detail: 'Lead a cross-functional team building AI systems for pesticide regulatory approval for <span class="nowrap">Bindwell (YC W25)</span>.'
    },
    {
      company: 'CMU Xu Lab',
      url: 'https://xulabs.github.io/',
      role: 'ML Researcher',
      detail: 'Researched DDPMs for medical image synthesis to accelerate rare disease clinical trials.'
    },
    {
      company: 'Algoverse AI Research',
      url: 'https://algoverseairesearch.org/',
      role: 'ML Researcher',
      detail: 'Lead author on GAN-based medical imaging research published at ACCV 2024 workshop.'
    }
  ],

  community: [
    {
      company: 'HammerHacks',
      url: 'https://hammerhacks2024.wcagas.com',
      role: 'Co-Founder & Lead Organizer',
      detail: '140+ participants and $12K in sponsorships from McMaster Engineering, Hack Club, and more.'
    },
    {
      company: 'Stanford Code in Place',
      url: 'https://codeinplace.stanford.edu/',
      role: 'Coding Instructor',
      detail: 'Taught CS106A Python fundamentals 2x to classes of international students.'
    }
  ],

  // Builds, in display order. `media` is the card's picture: an image, a looping
  // video (its poster shows until it plays), a logo on a background, or a chat
  projects: [
    {
      title: 'DeepSeek-V3 From Scratch',
      url: 'https://github.com/willcagas/mini-deepseek',
      year: '2026',
      detail: 'A miniature DeepSeek-V3 built in PyTorch, pretrained on 10B tokens and fine-tuned to chat.',
      stat: '212.6M params, MLA + MoE + MTP',
      media: { video: '/assets/projects/deepseek-v3.mp4', poster: '/assets/projects/deepseek-v3.jpg' }
    },
    {
      title: 'Zentro',
      url: 'https://joinzentro.com',
      year: '2026',
      detail: 'An AI real estate agent that scans listings, ranks them and books tours for you.',
      stat: '300K+ views in 24h, inbound VC interest',
      media: { video: '/assets/projects/zentro.mp4', poster: '/assets/projects/zentro.jpg' }
    },
    {
      title: 'Goose Trials',
      url: 'https://goosetrials.com',
      year: '2026',
      detail: 'Quick cognitive games for university students, on one leaderboard.',
      stat: '~1K players, 8K games in 24h',
      media: { video: '/assets/projects/goosetrials.mp4', poster: '/assets/projects/goosetrials.jpg' }
    },
    {
      title: 'spotify-mcp',
      url: 'https://github.com/willcagas/spotify-mcp',
      year: '2026',
      detail: 'An MCP server that lets Claude or Codex control your Spotify in plain English.',
      stat: '54 tools, TypeScript',
      media: { chat: { ask: 'play something for a rainy drive', call: 'spotify_search → spotify_play', reply: '▶ Now playing' } }
    },
    {
      title: 'AViD',
      url: 'https://github.com/willcagas/avid',
      year: '2026',
      detail: 'Push-to-talk dictation for macOS. Whisper transcribes on-device and GPT-4o cleans it up.',
      stat: 'whisper.cpp + GPT-4o, Python',
      media: { logo: '/assets/projects/avid.png', background: 'linear-gradient(135deg, #1b1d2a, #2c2f45)' }
    },
    {
      title: 'AcneCura',
      url: 'https://acnecura.io',
      year: '2025',
      detail: 'An app that detects acne, grades severity and suggests treatment.',
      stat: '300K+ views, Global News',
      media: { image: '/assets/projects/acnecura.jpg' }
    },
    {
      title: 'Sword Power Tycoon',
      url: 'https://www.roblox.com/games/6937615628/Sword-Power-Tycoon',
      detail: 'A Roblox tycoon game. Built sword powers and abilities.',
      stat: '19M+ plays, 36K+ favourites',
      media: { image: '/assets/projects/sword-power-tycoon.jpg' }
    }
  ],

  press: [
    {
      outlet: 'UW Imprint',
      url: 'https://uwimprint.ca/first-year-engineering-students-launch-goose-trials-a-competitive-game-platform/',
      title: 'First-year engineering students launch Goose Trials, a competitive game platform',
      date: 'Jan. 2026',
      // Our own launch photo: the Imprint's site blocks fetching theirs
      image: '/assets/pictures/goosetrials-launch.jpg',
      imagePosition: '60% 40%'
    },
    {
      outlet: 'Global News',
      url: 'https://globalnews.ca/video/11330376/hamilton-teen-develops-app-to-detect-diagnose-acne/',
      title: 'Hamilton teen develops app to detect, diagnose acne',
      date: 'Aug. 2025',
      image: '/assets/press/global-news.jpg'
    },
    {
      outlet: 'HWCDSB',
      url: 'https://www.hwcdsb.ca/news/2024-2025/hammer_hacks_empowers_hamilton_youth_in_s_t_e_m',
      title: 'HammerHacks Empowers Hamilton Youth in STEM',
      date: 'Jan. 2025',
      image: '/assets/press/hammerhacks.jpg',
      imagePosition: '50% 30%'
    },
    {
      outlet: 'The Hamilton Spectator',
      url: 'https://www.thespec.com/news/hamilton-region/hamilton-high-schooler-uses-tech-to-solve-problems-from-gaps-in-medical-data-to-teen/article_35dcda17-4b96-5079-90d5-84625c65f254.html',
      title: 'Hamilton high schooler uses tech to solve problems, from gaps in medical data to teen acne',
      date: 'Jan. 2025',
      image: '/assets/press/spectator.jpg',
      imagePosition: '50% 35%'
    }
  ]
};
