// Everything that changes at launch, and after it, lives here.
const SITE = {
  contract: '0xb2000000000000000000008a87392e8650999911',   // $JAIL address on Base. Shows a Copy contract button once it is set.
  buy: '',        // https://... the $JAIL page on crimepad. Shows a Buy button once it is set.
  chart: '',      // https://... price chart (hidden while empty)
  x: '',          // https://x.com/... jailcat's own account (hidden while empty)
  telegram: '',   // https://t.me/... (hidden while empty)
  crimepad: 'https://x.com/crimepadwtf',

  // One bar of his cell per milestone, in order. While the list is empty the cell shows five blank bars.
  milestones: [],      // e.g. ['$250K', '$1M', '$5M']
  milestonesHit: 0,    // how many have been reached. Those bars are already gone when the page opens.
};
