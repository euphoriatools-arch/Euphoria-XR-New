export const sportsSlug = 'industries/sports';

export function isSportsPage(slug: string) {
	return slug === sportsSlug;
}

const asset = {
	icon: (name: string) => `/sports/icons/${name}.svg`,
	image: (name: string) => `/sports/images/${name}.webp`,
};

export const sportsPage = {
	heroTitle: 'AR VR Solutions for the Sports Industry',
	summary:
		'Turn matchday spectators into active participants, bring sports brands closer to their audiences and build immersive training experiences with custom AR, VR and XR development for sports teams, venues and agencies.',
	heroCta: { href: '/contact/', label: 'Discuss your sports XR project' },
	heroImage: asset.image('augmented-reality-sports-fan-engagement'),
	capabilityStrip: {
		heading: 'Immersive technology, built for sports.',
		body: 'Explore our published development capabilities.',
		items: [
			{
				title: 'Augmented reality',
				icon: asset.icon('sports-augmented-reality'),
			},
			{
				title: 'Virtual reality',
				icon: asset.icon('virtual-reality-headset'),
			},
			{
				title: 'Custom XR development',
				icon: asset.icon('custom-xr-development'),
			},
			{
				title: 'Fan engagement',
				icon: asset.icon('fan-participation'),
			},
		],
	},
	why: {
		eyebrow: 'The industry',
		title: 'Custom AR, VR & XR Development for Sports',
		titleLine1: 'Custom AR, VR & XR',
		titleLine2: 'Development for Sports',
		paragraphs: [
			'EuphoriaXR develops augmented reality (AR), virtual reality (VR) and extended reality (XR) applications for sports organizations, leagues, event agencies, sponsors, stadium operators and training teams. We build interactive stadium games, mobile AR campaigns, virtual sports environments, fan experiences and digital activations around your audience and business objectives.',
			'Our team combines creative strategy, real-time 3D production, experience design and custom software development. Whether you need a matchday activation, an interactive fan zone or a coach-guided simulation, we assess your content, venue, device requirements and measurable outcomes before choosing the appropriate technology. Our published Indianapolis 500 project demonstrates experience delivering audience participation at a major sporting event.',
		],
		image: asset.image('custom-sports-xr-development-studio'),
		imageAlt: 'Sports XR development studio reviewing an interactive fan engagement experience',
	},
	challenges: {
		eyebrow: 'Industry challenges',
		title: 'Sports Industry Challenges We Solve With Immersive Technology',
		lead: 'Build the right digital experience for your venue, audience, sponsor or sports training program.',
		items: [
			{
				title: 'Passive spectator engagement',
				body: 'Give fans opportunities to participate through interactive challenges, mobile experiences and shared game-day content.',
				icon: asset.icon('fan-participation'),
			},
			{
				title: 'Limited sponsorship formats',
				body: 'Offer partners digital activations that go beyond static signage and create measurable branded interactions.',
				icon: asset.icon('sports-brand-activation'),
			},
			{
				title: 'Limited training access',
				body: 'Recreate coach-defined scenarios in controlled virtual environments to support guided practice and review.',
				icon: asset.icon('sports-training-target'),
			},
			{
				title: 'Remote audience reach',
				body: 'Create virtual venue and behind-the-scenes experiences accessible to supported devices outside the stadium.',
				icon: asset.icon('remote-sports-audience'),
			},
			{
				title: 'Complex performance information',
				body: 'Communicate authorized sports data, tactical concepts and recorded scenarios with interactive visualization.',
				icon: asset.icon('interactive-3d-sports-content'),
			},
			{
				title: 'Merchandise discovery',
				body: 'Let customers explore product designs, customization options and selected merchandise in interactive 3D.',
				icon: asset.icon('sports-merchandise'),
			},
		],
	},
	solutions: {
		eyebrow: 'Our solutions',
		title: 'AR & VR Development Solutions for Sports',
		lead: 'Choose a focused fan activation, a stadium-wide interactive experience or a custom sports training application.',
		items: [
			{
				title: 'AR fan engagement solutions',
				body: 'Create mobile augmented reality experiences that give fans more ways to interact with their favorite teams and sports events. We develop QR-triggered content, animated player graphics, interactive posters, branded filters and location-aware experiences using approved brand assets. Projects can target mobile browsers or native applications, depending on tracking, interaction and device requirements. We plan the user journey around participation before, during and after a match.',
				image: asset.image('augmented-reality-sports-fan-engagement'),
			},
			{
				title: 'VR and 360° sports experiences',
				body: 'Bring the atmosphere of a venue to fans who cannot attend in person. We develop virtual courtside experiences, interactive behind-the-scenes tours, immersive storytelling and 360-degree video experiences for supported headsets or browsers. We work with your team to define the available footage, viewing perspective, content rights and distribution format. Real-time live feeds can be scoped separately where authorized capture, streaming infrastructure and latency allow.',
				image: asset.image('virtual-reality-360-sports-fan-experience'),
			},
			{
				title: 'Interactive stadium games and fan gamification',
				body: 'Turn breaks and pregame moments into opportunities for audience participation. We create mobile-first stadium games, crowd challenges, interactive trivia, team competitions and leaderboards that can connect individual actions to shared digital displays. The intended audience size, network availability, moderation, game mechanics and display integration are assessed before development. Our Indianapolis 500 experience demonstrates how a QR-based game can connect spectators with a shared racing experience.',
				image: asset.image('interactive-stadium-fan-engagement-game'),
			},
			{
				title: 'Immersive sports sponsorship and brand activations',
				body: 'Build distinctive campaigns for sponsors, creative agencies and sports event organizers. We develop branded AR games, product-led digital challenges, interactive photo experiences and personalized shareable content using permissioned assets. Our team helps translate the campaign concept into a practical experience, including user flows, visual design, optional opt-in lead capture and analytics. Deployment planning can support event dates, venue constraints and approved partner branding.',
				image: asset.image('immersive-sports-sponsorship-brand-activation'),
			},
			{
				title: 'VR sports training and athlete development',
				body: 'Develop immersive training applications for coach-defined tactical scenarios, decision-making exercises, play recognition and guided familiarization. Virtual environments can enable repeated exposure to selected situations and structured feedback, with difficulty and evaluation criteria defined by your coaching experts. We scope interaction fidelity, equipment, safe training space and data requirements. XR supplements physical practice and qualified coaching; improvement in athletic performance is not guaranteed.',
				image: asset.image('virtual-reality-sports-athlete-training'),
			},
			{
				title: 'AR sports analytics and performance visualization',
				body: 'Transform authorized tracking data, recorded plays and tactical concepts into interactive visual experiences for coaches, analysts and sports audiences. We can build 3D tactical boards, spatial overlays, replay interfaces and prototype broadcast graphics tailored to available data and your production workflow. Live information requires reliable licensed feeds, synchronized timing, validated display logic and compatible infrastructure. Static visualization and connected live systems are scoped separately.',
				image: asset.image('ar-sports-tactical-performance-visualization'),
			},
			{
				title: 'Virtual stadium tours and AR wayfinding',
				body: 'Show fans and potential hospitality buyers what a venue offers through interactive 3D tours, virtual seating previews and digital walkthroughs. We can also develop mobile AR navigation concepts highlighting selected destinations, amenities and visitor information. Location accuracy, venue mapping, accessibility and tracking feasibility are assessed during discovery. Wayfinding experiences should complement official signs and venue procedures, not replace them.',
				image: asset.image('augmented-reality-stadium-tour-wayfinding'),
			},
			{
				title: 'AR sports merchandise and 3D product visualization',
				body: 'Help sportswear and equipment brands present products in more interactive ways. We create browser-based 3D product viewers, customizable jersey presentations, virtual merchandise displays and AR product previews for compatible devices. We use approved product models, material references and configuration rules to build the experience. E-commerce integrations, product availability information and optional conversion analytics can be scoped around your existing platform.',
				image: asset.image('3d-sports-merchandise-product-configurator'),
			},
			{
				title: 'Immersive sports fan zones and heritage experiences',
				body: 'Create interactive exhibits for sports museums, team heritage centers, stadium concourses and fan festivals. Our development services include digital trophy experiences, multimedia displays, virtual player storytelling and interactive historical content using approved archive materials. We scope touchscreen, projection, spatial display or headset interactions around audience throughput, accessibility and venue requirements. Hardware installation and rights clearance are agreed with your project partners.',
				image: asset.image('immersive-sports-hall-of-fame-fan-zone'),
			},
		],
	},
	sectors: {
		eyebrow: 'Who we work with',
		title: 'Sports Organizations We Develop XR Solutions For',
		lead: 'We tailor the experience, platform and rollout to your organization, audience and project requirements.',
		items: [
			{
				title: 'Sports teams and leagues',
				body: 'Deliver branded fan experiences, interactive content and digital matchday participation for your community.',
				icon: asset.icon('sports-ball'),
			},
			{
				title: 'Stadiums and arenas',
				body: 'Develop venue-specific interactive games, wayfinding concepts, virtual tours and fan zone applications.',
				icon: asset.icon('sports-stadium'),
			},
			{
				title: 'Sports marketing and creative agencies',
				body: 'Extend your campaign capabilities with a development partner for AR, VR and interactive brand activations.',
				icon: asset.icon('sports-brand-activation'),
			},
			{
				title: 'Sports academies and universities',
				body: 'Build coach-guided simulation concepts and interactive learning experiences around your training objectives.',
				icon: asset.icon('sports-training-target'),
			},
			{
				title: 'Sports apparel and equipment brands',
				body: 'Present products through interactive 3D, customization experiences and supported augmented reality previews.',
				icon: asset.icon('sports-merchandise'),
			},
			{
				title: 'Broadcasters and event organizers',
				body: 'Scope digital audience interaction, visual storytelling and sport-themed immersive content for production environments.',
				icon: asset.icon('interactive-stadium-display'),
			},
		],
	},
	portfolio: {
		eyebrow: 'Portfolio',
		title: 'Real Sports XR Development: Indianapolis 500',
		lead: 'A completed fan engagement project from EuphoriaXR’s published portfolio.',
		items: [
			{
				client: 'Indianapolis 500',
				title: 'Stadium Fan Engagement Game',
				body: 'EuphoriaXR developed a mobile interactive racing experience to engage spectators during breaks at the Indianapolis 500. Fans joined by scanning a code on the venue display, selected a team and tapped their phones to influence the shared virtual race. The project combined an accessible mobile interface, immersive 360-degree content and real-time audience interaction. Our published case study reports participation by thousands of fans.',
				tags: 'Easy mobile participation · Shared real-time gameplay · Immersive fan experience',
				icon: asset.icon('fan-participation'),
				href: '/portfolio/',
				cta: 'View the case study',
			},
		],
		highlights: [
			{
				title: 'Easy mobile participation',
				body: 'A scan from the stadium display opened the interactive experience.',
				icon: asset.icon('sports-augmented-reality'),
			},
			{
				title: 'Shared real-time gameplay',
				body: 'Individual audience actions influenced the digital race as it unfolded.',
				icon: asset.icon('interactive-stadium-display'),
			},
			{
				title: 'Immersive fan experience',
				body: '360-degree content and interactive design supported the matchday experience.',
				icon: asset.icon('virtual-reality-headset'),
			},
		],
		cta: { href: '/portfolio/', label: 'Explore our full portfolio' },
	},
	midCta: {
		heading: 'Planning Your Next Immersive Sports Experience?',
		body: 'Share your campaign, matchday activation, training objective or venue concept. We will help scope the appropriate technology, content and delivery approach.',
		href: '/contact/',
		label: 'Discuss your sports XR project',
		image: asset.image('custom-sports-xr-development-studio'),
		imageAlt: 'Custom sports XR development for matchday and fan experiences',
	},
	benefits: {
		eyebrow: 'Business outcomes',
		title: 'Business Benefits of AR & VR in Sports',
		lead: 'Set the objectives and measurement plan before development so the experience supports your sports business goals.',
		items: [
			{
				title: 'Active fan participation',
				body: 'Give spectators a reason to interact with matchday content and shared experiences.',
				icon: asset.icon('fan-participation'),
			},
			{
				title: 'Sponsor visibility',
				body: 'Create additional branded touchpoints through interactive campaign formats.',
				icon: asset.icon('sports-brand-activation'),
			},
			{
				title: 'Audience reach',
				body: 'Extend selected experiences to compatible devices beyond the physical venue.',
				icon: asset.icon('remote-sports-audience'),
			},
			{
				title: 'Interactive storytelling',
				body: 'Communicate club history, player stories and brand content through immersive formats.',
				icon: asset.icon('sports-heritage-storytelling'),
			},
			{
				title: 'Repeatable learning',
				body: 'Support coach-defined scenario practice, familiarization and guided feedback.',
				icon: asset.icon('repeatable-athlete-training'),
			},
			{
				title: 'Personalized experiences',
				body: 'Build opt-in digital experiences around fan choices and approved brand assets.',
				icon: asset.icon('sports-augmented-reality'),
			},
			{
				title: 'Merchandise exploration',
				body: 'Let fans interact with selected products and configuration choices before buying.',
				icon: asset.icon('sports-merchandise'),
			},
			{
				title: 'Measurable engagement',
				body: 'Capture agreed interaction events, completion and campaign activity where appropriate.',
				icon: asset.icon('sports-engagement-analytics'),
			},
		],
		outcomes: {
			title: 'Track agreed project outcomes',
			lead: 'Set the measurement plan before development.',
			items: [
				{
					title: 'Fan activity',
					body: 'Starts, participation, game completion and repeat interactions.',
				},
				{
					title: 'Sponsor engagement',
					body: 'Content views, opt-in responses and approved share events.',
				},
				{
					title: 'Training insight',
					body: 'Scenario completion and coach-defined observations or criteria.',
				},
			],
		},
	},
	tech: {
		eyebrow: 'Technology and platforms',
		title: 'Sports XR Technologies and Platforms',
		lead: 'We select the development stack, device and interaction model based on your audience, project scope and deployment conditions.',
		items: [
			{
				icon: asset.icon('interactive-3d-sports-content'),
				title: 'Real-time 3D development',
				body: 'Unity, Unreal Engine, optimized models, animation and interactive environments.',
			},
			{
				icon: asset.icon('sports-augmented-reality'),
				title: 'Mobile AR and spatial computing',
				body: 'ARKit, ARCore and compatible spatial devices, including supported headset options.',
			},
			{
				icon: asset.icon('interactive-stadium-display'),
				title: 'Browser-based experiences',
				body: 'WebAR, WebXR, WebGL and Three.js on supported browsers and devices.',
			},
			{
				icon: asset.icon('virtual-reality-headset'),
				title: 'Virtual reality platforms',
				body: 'Meta Quest, OpenXR-compatible headsets and Apple Vision Pro where suited to the project.',
			},
		],
	},
	enterprise: {
		eyebrow: 'Enterprise integration',
		title: 'Stadium Integration & Enterprise Sports XR Deployment',
		lead: 'We plan the application around project scale, venue infrastructure, content rights, accessibility and the systems your organization needs to connect.',
		image: asset.image('enterprise-sports-xr-stadium-deployment'),
		imageAlt: 'Enterprise sports XR deployment across stadium displays and fan devices',
		items: [
			'Assess matchday network capacity, connected displays and target audience throughput',
			'Scope mobile apps, websites, screen synchronization and approved event-system integrations',
			'Define authorized sports data feeds, content rights, brand permissions and update responsibilities',
			'Plan privacy-conscious, consent-based registration, analytics and optional CRM integrations',
			'Review hardware, accessibility, safe use spaces, testing, onsite support and rollout requirements',
			'Agree on content management, monitoring, maintenance and incident escalation before launch',
		],
	},
	process: {
		eyebrow: 'Our development process',
		title: 'Our Sports XR',
		titleLine2: 'Development Process',
		lead: 'We take your sports concept from discovery and validated requirements to a tested immersive experience.',
		steps: [
			{
				n: '01',
				title: 'Discovery and strategy',
				body: 'Define your audience, project objective, venue, target devices, available assets, operating conditions and key measures.',
			},
			{
				n: '02',
				title: 'Concept and experience design',
				body: 'Develop the interaction flow, experience narrative, visual concepts and prototype requirements with your team.',
			},
			{
				n: '03',
				title: '3D assets and content production',
				body: 'Prepare approved sports environments, product models, graphics, animations and multimedia content for the chosen platform.',
			},
			{
				n: '04',
				title: 'Custom AR, VR and XR development',
				body: 'Build the application, gameplay, interaction logic, interface and agreed integrations around the intended user experience.',
			},
			{
				n: '05',
				title: 'Testing and performance optimization',
				body: 'Evaluate device compatibility, experience usability, venue conditions and expected load against agreed acceptance criteria.',
			},
			{
				n: '06',
				title: 'Deployment and ongoing support',
				body: 'Prepare launch, technical documentation and handover; scope event support, updates and ongoing maintenance as needed.',
			},
		],
	},
	whyChoose: {
		eyebrow: 'Why EuphoriaXR',
		title: 'Why Choose EuphoriaXR for Sports XR Development?',
		lead: 'Work with a custom immersive development partner that can collaborate with your sports, creative, event and technical teams.',
		agency: {
			label: 'XR development for creative agencies',
			href: '/ar-vr-development-solutions-for-creative-agencies/',
		},
		items: [
			{
				title: 'Relevant sports experience',
				body: 'Our Indianapolis 500 case study demonstrates custom immersive development for live sports fan participation.',
				icon: asset.icon('sports-ball'),
			},
			{
				title: 'End-to-end development',
				body: 'Combine experience strategy, design, 3D content production, development and agreed deployment support.',
				icon: asset.icon('custom-xr-development'),
			},
			{
				title: 'Creative agency collaboration',
				body: 'Work alongside your creative, marketing and event partners to bring the approved campaign concept to life.',
				icon: asset.icon('sports-brand-activation'),
			},
			{
				title: 'High-quality immersive content',
				body: 'Create optimized 3D assets, animations and digital environments around your brand and target platform.',
				icon: asset.icon('interactive-3d-sports-content'),
			},
			{
				title: 'Cross-platform capability',
				body: 'Choose mobile AR, immersive browsers, supported headsets or interactive displays for the intended audience.',
				icon: asset.icon('sports-augmented-reality'),
			},
			{
				title: 'Deployment planning',
				body: 'Define integrations, testing, content maintenance, event operations and the agreed support scope early.',
				icon: asset.icon('sports-xr-quality-validation'),
			},
		],
	},
	relatedServices: {
		eyebrow: 'Related services',
		title: 'Explore Related XR Services & Industries',
		items: [
			{
				title: 'Augmented reality development',
				body: 'Build mobile and spatial AR applications with interactive digital content.',
				href: '/services/augmented-reality-development-company/',
			},
			{
				title: 'Virtual reality development',
				body: 'Create immersive sports environments, simulations and virtual experiences.',
				href: '/services/virtual-reality-development-company/',
			},
			{
				title: 'WebAR and WebVR development',
				body: 'Deliver immersive experiences through supported browsers and devices.',
				href: '/services/webar-development/',
			},
			{
				title: 'VR simulator development',
				body: 'Develop interactive virtual scenarios around specified training or engagement objectives.',
				href: '/services/vr-simulators/',
			},
			{
				title: 'Spatial computing development',
				body: 'Present spatial data, content and interactive objects on compatible devices.',
				href: '/services/spatial-computing/',
			},
			{
				title: 'AR product visualization',
				body: 'Build interactive product previews and 3D presentations for sports merchandise.',
				href: '/services/product-configurator/',
			},
		],
	},
	bottomCta: {
		heading: "Let's Build Your Next Immersive Sports Experience",
		body: 'Tell us about your sports organization, campaign, event or training concept. We will help evaluate the right immersive solution, content requirements, technology and launch scope.',
		cta: { href: '/contact/', label: 'Discuss your project' },
		image: asset.image('enterprise-sports-xr-stadium-deployment'),
		imageAlt: 'Stadium-ready sports XR experience for fan engagement and activations',
	},
	faqs: [
		{
			question: 'What AR and VR solutions does EuphoriaXR develop for sports?',
			answer:
				'We develop custom mobile AR experiences, interactive stadium games, virtual and 360-degree sports experiences, branded activations, coach-guided simulations, interactive venue tours and merchandise visualization. The platform and features are selected around the project objective and deployment environment.',
		},
		{
			question: 'How can augmented reality improve sports fan engagement?',
			answer:
				'AR can add interactive digital content to a fan’s surroundings through supported devices. Teams and sponsors can use it for QR-triggered animations, interactive challenges, player content and product experiences that encourage participation. Engagement outcomes depend on the design, placement and audience.',
		},
		{
			question: 'Can you develop interactive stadium games?',
			answer:
				'Yes. We develop custom sports games that can connect mobile participants with shared venue displays, subject to network, venue and integration requirements. Our Indianapolis 500 case study documents an audience-driven virtual racing game designed for event breaks.',
		},
		{
			question: 'Do you develop VR sports training simulations?',
			answer:
				'Yes. We can scope virtual practice and tactical familiarization applications around coach-defined learning goals, sport-specific scenarios and compatible devices. They are intended to complement physical training and expert coaching, with content accuracy and safe-use requirements validated before use.',
		},
		{
			question: 'How can sports sponsors use AR and VR?',
			answer:
				'Sponsors can commission branded mobile AR experiences, immersive photo moments, digital product demonstrations and interactive games for fan zones or digital campaigns. We can incorporate approved sponsorship assets, sharing workflows and agreed analytics subject to rights and consent requirements.',
		},
		{
			question: 'Can fans access AR experiences without downloading an app?',
			answer:
				'Yes, on supported devices and browsers. A WebAR experience may launch from a link or QR code without an app-store installation. Device support, browser permissions, tracking and interaction requirements determine whether WebAR or native AR is more suitable.',
		},
		{
			question: 'Can you integrate XR experiences with existing stadium systems?',
			answer:
				'Yes, where the venue systems provide compatible interfaces and authorized access. We evaluate display synchronization, network capacity, data feeds, backend requirements and event operations before confirming the integration scope and testing plan.',
		},
		{
			question: 'Can you develop virtual sports merchandise experiences?',
			answer:
				'Yes. We build custom 3D product viewers, digital merchandise presentations and AR previews, depending on the product models, platform and configuration requirements. E-commerce connections and product data integrations are assessed during discovery.',
		},
		{
			question: 'How much does sports AR or VR development cost?',
			answer:
				'Pricing depends on the experience complexity, number of interactions, 3D content, target devices, venue requirements, integrations, rights, testing and support. Share your project objectives and budget range so we can prepare a tailored scope and proposal.',
		},
		{
			question: 'How long does it take to develop a sports XR application?',
			answer:
				'A timeline depends on the required content, technical complexity, platform, stakeholder approvals, testing and deployment date. We establish realistic milestones after reviewing the brief, approved assets and operational requirements rather than promising a universal delivery time.',
		},
	],
	faqLead:
		'Direct answers to common questions from sports organizations, sponsors, creative agencies and event teams.',
	talk: {
		title: "Let's Build Your Next Immersive Sports Experience",
		subRest: ' on sports AR/VR development.',
	},
} as const;
