// Homelab status. section "current" shows in the status panel; "roadmap" shows on the Homelab page.
// status options: running, done, progress, considering, planned, idea
window.LAB = [
  { section: 'current', name: 'Proxmox host', note: 'AMD Minisforum mini PC, 16 cores, 64 GB RAM', status: 'running' },
  { section: 'current', name: 'WireGuard', note: 'Private remote access to the lab', status: 'running' },
  { section: 'current', name: 'Server VLAN', note: 'Lab traffic isolated from the home network', status: 'running' },
  { section: 'current', name: 'Minecraft (vanilla)', note: 'Runs in a VM on Proxmox', status: 'running' },

  { section: 'roadmap', name: 'Containerize services', note: 'Right-size the Minecraft VM, or move to Docker Compose on Linux, so the hardware gets used more fully.', status: 'planned' },
  { section: 'roadmap', name: 'Jellyfin', note: 'Media server. Waiting for hard drive prices to come down.', status: 'planned' },
  { section: 'roadmap', name: 'Navidrome', note: 'Self-hosted music streaming.', status: 'planned' },
  { section: 'roadmap', name: 'Immich', note: 'Self-hosted photo library and backup.', status: 'planned' },
  // The next two are starter ideas. Edit or delete them.
  { section: 'roadmap', name: 'Monitoring', note: 'Track uptime and resource use for the host and services.', status: 'idea' },
  { section: 'roadmap', name: 'Backups', note: 'Scheduled backups with a tested restore.', status: 'idea' },
];
