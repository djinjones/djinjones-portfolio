// One entry per project. featured: true shows it on the home page.
// To link a new repo later, add { label: 'Source code', url: 'https://github.com/djinjones/REPO' } to its links.
window.PROJECTS = [
  { title: 'Dane’s Garage Door Services website', featured: true,
    stack: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages', 'Cloudflare'],
    description: 'A responsive four-page website for a new garage door company in the Denver metro area, with local SEO, a mobile menu, and a quote form.',
    ai: 'AI wrote the HTML and CSS, since front end isn’t my focus. I reviewed and customized it and handled the domain, DNS, and email routing.',
    links: [{ label: 'Source code', url: 'https://github.com/djinjones/Dane-s-GD-services' }] },
  { title: 'This portfolio site', featured: true,
    stack: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    description: 'A static site with no build step. Posts, projects, and homelab status come from small data files, so adding content takes a few lines.',
    ai: 'Generated with AI assistance, then customized and maintained by me.',
    links: [{ label: 'GitHub profile', url: 'https://github.com/djinjones' }] },
  { title: 'Homelab', featured: false,
    stack: ['Proxmox', 'WireGuard', 'VLANs', 'Linux'],
    description: 'A home server I use to learn virtualization, networking, and self-hosting, documented as I build it.',
    ai: 'AI helped me determine the best way to set up the proxmox server and helped me diagnose networking issues.',
    links: [{ label: 'Read the journal', url: 'homelab.html' }] },
];
