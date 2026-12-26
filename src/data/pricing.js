export const pricingGroups = [
  {
    label: 'Monthly partnership',
    blurb: 'A senior team working alongside yours, month to month. Stop with one month’s notice.',
    unit: '/ month',
    plans: [
      {
        tab: 'Lead',
        badge: 'Most popular',
        price: '€6,000',
        cta: 'Start with a call',
        features: [
          'A senior product or tech lead, about two days a week',
          'Advice on strategy, roadmap and hiring',
          'Weekly call and a shared board',
          'Reviews of design, code and architecture',
          'Replies within 24 hours',
        ],
      },
      {
        tab: 'Team',
        price: '€12,000',
        cta: 'Start with a call',
        features: [
          'A lead plus design, engineering and AI',
          'Weekly planning on a shared board',
          'A working demo every Friday',
          'A monthly roadmap review',
          'Scale up or down each month',
        ],
      },
    ],
  },
  {
    label: 'Project',
    blurb: 'A fixed price for every sprint, agreed before we start.',
    unit: '/ sprint',
    plans: [
      {
        tab: 'Sprint',
        price: '€8,000',
        cta: 'Book a sprint',
        features: [
          'One week to test one big idea',
          'A market and user check',
          'A clickable prototype, tested with users',
          'Feasibility and a cost estimate',
          'A go, pivot or stop decision',
        ],
      },
      {
        tab: 'Build',
        from: true,
        price: '€8,000',
        cta: 'Scope a build',
        features: [
          'Typically one to five sprints',
          'A working demo every Friday',
          'Clean, tested, documented code',
          'Your code in your repository',
          'Analytics from day one',
        ],
      },
    ],
  },
]
