const articles = [
  {
    title: 'Reset your PBM password',
    keywords: ['password', 'reset', 'account', 'locked', 'login'],
    body: '1. Open the PBM self-service password portal.\n2. Choose Reset password and enter your work email.\n3. Complete the identity check without sharing your password or codes.\n4. Set a new password that meets PBM requirements.\n5. Sign in again after the portal confirms the reset.',
    link: '#kb-reset-password',
  },
  {
    title: 'VPN will not connect',
    keywords: ['vpn', 'connect', 'remote', 'tunnel', 'network'],
    body: '1. Confirm your laptop has an internet connection outside the VPN.\n2. Open the PBM VPN app and sign out if an old session is shown.\n3. Reopen the app and choose the PBM profile.\n4. Wait for Connected before opening internal sites.\n5. If it still fails, note the error message and contact the Service Desk.',
    link: '#kb-vpn',
  },
  {
    title: 'Wi-Fi keeps dropping',
    keywords: ['wifi', 'wi-fi', 'wireless', 'dropping', 'internet'],
    body: '1. Move closer to the office access point if possible.\n2. Turn Wi-Fi off, wait ten seconds, and turn it on again.\n3. Forget the PBM network, then reconnect with the approved sign-in flow.\n4. Check whether another device has the same problem.\n5. Record the location and time of each drop before contacting support.',
    link: '#kb-wifi',
  },
  {
    title: 'Printer shows offline',
    keywords: ['printer', 'printing', 'offline', 'print', 'queue'],
    body: '1. Check that the printer is powered on and shows no warning light.\n2. Confirm your laptop is on the PBM office network.\n3. Open the print queue and remove any stuck document.\n4. Select the printer again in the print dialog.\n5. Print a test page. If it remains offline, contact the Service Desk with the printer name.',
    link: '#kb-printer',
  },
  {
    title: 'Laptop is running slow',
    keywords: ['laptop', 'slow', 'performance', 'memory', 'startup'],
    body: '1. Save your work and restart the laptop.\n2. Close applications and browser tabs you are not using.\n3. Check that at least 10 GB of storage is available.\n4. Install any approved updates waiting in the company update tool.\n5. If the problem continues, note when it started and contact the Service Desk.',
    link: '#kb-slow-laptop',
  },
  {
    title: 'Outlook not syncing mail',
    keywords: ['outlook', 'email', 'mail', 'sync', 'calendar'],
    body: '1. Check that your laptop has an internet connection.\n2. Look for Working Offline in Outlook and select Work Offline to reconnect.\n3. Send a test message to yourself.\n4. Close and reopen Outlook after saving your work.\n5. If new mail still does not appear, contact the Service Desk with the last time sync worked.',
    link: '#kb-outlook',
  },
]

function findRelevantArticles(query) {
  const question = query.toLowerCase()
  return articles
    .map((article) => ({
      article,
      score: article.keywords.filter((keyword) => question.includes(keyword.toLowerCase())).length,
    }))
    .filter(({ score }) => score > 0)
    .sort((first, second) => second.score - first.score)
    .slice(0, 2)
    .map(({ article }) => article)
}

export { articles, findRelevantArticles }