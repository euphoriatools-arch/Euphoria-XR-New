export const eventsExhibitionsSlug = 'industries/events-exhibitions';

export function isEventsExhibitionsPage(slug: string) {
	return slug === eventsExhibitionsSlug;
}

export const eventsExhibitionsPage = {
	heroTitle: 'Custom AR VR Solutions for Events and Exhibitions',
	summary:
		'We design and develop immersive event experiences for brands, creative agencies and exhibition organizers. From augmented reality activations and virtual reality demos to interactive trade show exhibits, we build custom experiences around your audience, venue and campaign goals.',
	heroCta: { href: '/contact/', label: 'Discuss your event project' },
	heroImage: '/events-exhibitions/images/ar-vr-events-exhibitions-hero.webp',
	capabilityStrip: {
		heading: 'Immersive technology, built for live events.',
		body: 'Explore our published development capabilities.',
		items: [
			{
				title: 'Augmented reality',
				icon: '/events-exhibitions/icons/interactive-digital-display.svg',
			},
			{
				title: 'Virtual reality',
				icon: '/events-exhibitions/icons/virtual-reality.svg',
			},
			{
				title: 'Interactive exhibits',
				icon: '/events-exhibitions/icons/creative-experience.svg',
			},
			{
				title: 'Event-ready delivery',
				icon: '/events-exhibitions/icons/event-readiness.svg',
			},
		],
	},
	why: {
		eyebrow: 'Live events',
		title: 'Custom AR and VR Experiences for Live Events',
		paragraphs: [
			'Looking for an AR and VR development company to create an interactive experience for your next event? EuphoriaXR develops custom augmented reality, virtual reality, mixed reality and AI-powered event activations for trade shows, exhibitions, product launches, conferences and experiential marketing campaigns.',
			'We combine creative concept development, 3D content production and XR software engineering to deliver a complete digital experience. Whether your brief calls for a mobile AR interaction, a headset-based demonstration or an interactive installation, we plan for visitor throughput, device compatibility, the booth footprint and your production deadline.',
		],
		image: '/events-exhibitions/images/interactive-trade-show-exhibition.webp',
		imageAlt: 'Visitors exploring an interactive trade show exhibition booth',
	},
	challenges: {
		eyebrow: 'Event goals',
		title: 'Make Your Event Booth a Destination, Not Just a Display',
		lead: 'Interactive event technology should serve a measurable campaign goal. We design the experience around how attendees discover, participate and connect with your brand.',
		items: [
			{
				title: 'Attract the right visitors',
				body: 'Give attendees a reason to stop at your exhibition stand with a visible invitation to participate in an interactive brand experience.',
				icon: '/events-exhibitions/icons/visitor-engagement.svg',
			},
			{
				title: 'Demonstrate complex products',
				body: 'Use 3D visualization, AR product overlays or virtual demonstrations to communicate scale, features and functionality that static displays cannot show.',
				icon: '/events-exhibitions/icons/3d-product-visualization.svg',
			},
			{
				title: 'Increase active participation',
				body: 'Replace one-way presentations with branded games, challenges and guided interactions that let attendees experience the message themselves.',
				icon: '/events-exhibitions/icons/audience-participation.svg',
			},
			{
				title: 'Maximize limited booth space',
				body: 'Present oversized equipment, multiple configurations or remote locations digitally without transporting every product to the show floor.',
				icon: '/events-exhibitions/icons/interactive-digital-display.svg',
			},
			{
				title: 'Extend campaign reach',
				body: 'Offer QR-accessible content and optional branded digital keepsakes that guests can revisit or share after the live activation.',
				icon: '/events-exhibitions/icons/social-sharing.svg',
			},
			{
				title: 'Measure attendee engagement',
				body: 'Plan interaction tracking, voluntary lead capture and agreed reporting from the outset, aligned with event goals and privacy requirements.',
				icon: '/events-exhibitions/icons/event-analytics.svg',
			},
		],
	},
	solutions: {
		eyebrow: 'Our solutions',
		title: 'AR VR Event Solutions and Immersive Experience Development',
		lead: 'Commission a complete experiential marketing activation or partner with us for the specialist XR development your production team needs.',
		items: [
			{
				title: 'Augmented reality for events and exhibitions',
				body: 'We develop custom AR event activations that place interactive 3D product models, animated brand content and contextual overlays in real exhibition spaces. Attendees can interact with digital content using phones, tablets or compatible AR devices. Suitable for product demonstrations, branded campaigns, interactive exhibits and location-based experiences.',
				image: '/events-exhibitions/images/augmented-reality-exhibition-activation.webp',
			},
			{
				title: 'Virtual reality experiences for events',
				body: 'Our VR development team creates immersive environments for virtual product launches, branded simulations, virtual tours and interactive storytelling. Visitors can experience products in context, enter a digital venue or complete a hands-on demonstration using compatible VR headsets. We design session length and interaction complexity around live-event throughput.',
				image: '/events-exhibitions/images/virtual-reality-event-experience.webp',
			},
			{
				title: 'AI and AR photo booth experiences',
				body: 'Commission a branded photo booth experience with custom AR effects, AI-generated visual treatments or personalized digital souvenirs. We design an intuitive guest journey from capture to delivery, accounting for image consent, sharing options, content moderation requirements and on-site hardware.',
				image: '/events-exhibitions/images/ai-photo-booth-brand-activation.webp',
			},
			{
				title: 'Immersive games and gamified brand activations',
				body: 'We develop interactive games for events using branded challenges, scoring, multiplayer participation and simulation-based experiences. Game mechanics are shaped around audience profile, campaign messaging and how many guests the activation must accommodate.',
				image: '/events-exhibitions/images/interactive-event-gamification.webp',
			},
			{
				title: 'Interactive 3D product demonstrations',
				body: 'Present products at life scale, compare variations and reveal internal components with real-time 3D models. Ideal when physical equipment is expensive, oversized or unavailable.',
				image: '/events-exhibitions/images/interactive-3d-product-demonstration-exhibition.webp',
			},
			{
				title: 'WebAR experiences for events',
				body: 'Guests scan a QR code or open a link to access supported augmented reality content through a mobile browser. We build app-free event experiences for invitations, booth discovery and post-event campaigns, subject to device compatibility.',
				image: '/events-exhibitions/images/webar-qr-code-event-activation.webp',
			},
			{
				title: 'Interactive digital installations',
				body: 'We develop software for responsive exhibition walls, multi-touch displays and interactive kiosks. These installations support group participation, brand storytelling and product discovery without requiring a headset.',
				image: '/events-exhibitions/images/interactive-digital-exhibition-installation.webp',
			},
			{
				title: 'Mixed reality event experiences',
				body: 'Blend virtual content with the real venue using supported spatial computing headsets. Deliver guided product walkthroughs and immersive presentations where digital elements respond to the guest and surrounding space.',
				image: '/events-exhibitions/images/mixed-reality-event-product-experience.webp',
			},
		],
	},
	tech: {
		eyebrow: 'Technology and platforms',
		title: 'Technology and Platforms for XR Event Development',
		lead: 'We select platforms based on audience throughput, visual requirements, deployment environment and the devices available.',
		items: [
			{
				icon: '/events-exhibitions/icons/3d-product-visualization.svg',
				title: 'Real-time 3D and development',
				body: 'Unity, Unreal Engine, and 3D modeling and animation for event-ready interactive content.',
			},
			{
				icon: '/events-exhibitions/icons/virtual-reality.svg',
				title: 'AR and VR platforms',
				body: 'ARKit, ARCore, Meta Quest and supported spatial headsets matched to the activation.',
			},
			{
				icon: '/events-exhibitions/icons/interactive-digital-display.svg',
				title: 'Interactive hardware',
				body: 'Touchscreens, kiosks, sensors and venue displays for group participation on the show floor.',
			},
			{
				icon: '/events-exhibitions/icons/event-analytics.svg',
				title: 'Web and AI integration',
				body: 'WebAR, WebXR, AI content workflows and event analytics scoped to the campaign.',
			},
		],
		cta: {
			heading: 'Planning an AR or VR Activation for Your Next Event?',
			body: 'Send us your brief, event date, audience and venue requirements. We will recommend suitable technology, production scope and a practical delivery plan.',
			href: '/contact/',
			label: 'Discuss your event concept',
			image: '/events-exhibitions/images/immersive-product-launch-event.webp',
			imageAlt: 'Audience gathered around an immersive product launch activation',
		},
	},
	sectors: {
		eyebrow: 'Event formats',
		title: 'Immersive Technology for Every Event Format',
		lead: 'Our custom solutions support in-person and hybrid events, with creative direction and delivery adapted to each audience and venue.',
		items: [
			{
				title: 'Trade shows and exhibitions',
				body: 'Create interactive trade show experiences that attract prospects, communicate product value and help booth staff qualify interest through meaningful demonstrations.',
				icon: '/events-exhibitions/icons/visitor-engagement.svg',
				image: '/events-exhibitions/images/interactive-trade-show-exhibition.webp',
			},
			{
				title: 'Product launches and demonstrations',
				body: 'Introduce new products using AR visualization, VR product experiences or virtual reveal sequences that make features and differentiators tangible.',
				icon: '/events-exhibitions/icons/3d-product-visualization.svg',
				image: '/events-exhibitions/images/immersive-product-launch-event.webp',
			},
			{
				title: 'Corporate events and conferences',
				body: 'Support conferences, sales meetings and corporate showcases with immersive presentations, VR breakout activities and interactive branded content.',
				icon: '/events-exhibitions/icons/audience-participation.svg',
				image: '/events-exhibitions/images/immersive-corporate-conference.webp',
			},
			{
				title: 'Brand activations and pop-ups',
				body: 'Build temporary immersive marketing experiences that connect the physical campaign with memorable digital interactions and optional social sharing.',
				icon: '/events-exhibitions/icons/social-sharing.svg',
				image: '/events-exhibitions/images/ai-photo-booth-brand-activation.webp',
			},
			{
				title: 'International expos and pavilions',
				body: 'Present destinations, investment opportunities, cultural stories and organizational capabilities with multilingual content and interactive digital displays.',
				icon: '/events-exhibitions/icons/global-exhibition.svg',
				image: '/events-exhibitions/images/immersive-projection-mapping-event.webp',
			},
			{
				title: 'Festivals and cultural events',
				body: 'Deliver audience-led storytelling, guided AR discovery and collaborative installations adapted to public spaces and visitor accessibility.',
				icon: '/events-exhibitions/icons/creative-experience.svg',
				image: '/events-exhibitions/images/interactive-exhibition-digital-wall.webp',
			},
			{
				title: 'Educational exhibitions',
				body: 'Help universities, museums and research organizations communicate complex subjects through interactive models, guided VR and digital exhibits.',
				icon: '/events-exhibitions/icons/educational-exhibition.svg',
				image: '/events-exhibitions/images/interactive-digital-exhibition-installation.webp',
			},
			{
				title: 'Sports and entertainment events',
				body: 'Create branded fan experiences, interactive challenges and immersive demonstrations that fit game-day activity and venue logistics.',
				icon: '/events-exhibitions/icons/sports-fan-activation.svg',
				image: '/events-exhibitions/images/interactive-event-gamification.webp',
			},
			{
				title: 'Corporate experience centers',
				body: 'Develop reusable immersive showrooms and interactive product demonstration systems for client visits, sales enablement and stakeholder education.',
				icon: '/events-exhibitions/icons/reusable-experience.svg',
				image: '/events-exhibitions/images/mixed-reality-event-product-experience.webp',
			},
		],
	},
	portfolio: {
		eyebrow: 'Portfolio',
		title: 'Real AR and VR Projects: Brand Experiences and Corporate Storytelling',
		lead: 'Selected EuphoriaXR portfolio work that demonstrates our approach to event-ready immersive development.',
		items: [
			{
				client: 'Total Parco',
				title: 'Interactive VR Product Launch',
				body: 'For the Quartz Robo automotive motor oil launch, EuphoriaXR collaborated with the brand and its agency to develop a gamified VR experience. Guests interacted with a virtual environment through a timed product narrative. The delivery included event support and training for the team operating the activation.',
				tags: 'VR brand activation · Gamified experience · Product launch',
				icon: '/events-exhibitions/icons/virtual-reality.svg',
				href: 'https://euphoriaxr.com/work/total-parco-virtual-reality-experience/',
				cta: 'View project',
			},
			{
				client: 'TTEC',
				title: 'Immersive 360° Corporate Experience',
				body: 'TTEC sought a clearer way to present its global operations to prospective employees and business customers. EuphoriaXR developed branded 360-degree video and a VR application with kiosk and presenter modes. Travel-ready VR kits supported controlled demonstrations in sales and event settings.',
				tags: '360° video · VR kiosk mode · Corporate presentation',
				icon: '/events-exhibitions/icons/virtual-reality.svg',
				href: '/portfolio/',
				cta: 'View project',
			},
		],
		cta: { href: '/portfolio/', label: 'View our full portfolio' },
	},
	caseStudies: {
		eyebrow: 'Activation ideas',
		title: 'Interactive Event Activation Ideas We Can Develop',
		lead: 'These are example concepts for a new brief, not photographs of completed client projects. We can adapt each experience to your brand, venue and audience.',
		items: [
			{
				title: 'AR scavenger hunts',
				body: 'Connect physical exhibition touchpoints with QR-triggered digital clues, branded rewards and a guided visitor journey.',
				icon: '/events-exhibitions/icons/visitor-engagement.svg',
			},
			{
				title: 'Interactive exhibition walls',
				body: 'Create responsive digital walls that let visitors reveal product details, interact with stories or collaborate on a shared visual experience.',
				icon: '/events-exhibitions/icons/interactive-digital-display.svg',
			},
			{
				title: 'Virtual product reveals',
				body: 'Build a VR environment for a product reveal, with interactive component views and guided demonstrations.',
				icon: '/events-exhibitions/icons/virtual-reality.svg',
			},
			{
				title: 'Personalized AI keepsakes',
				body: 'Offer guests an optional branded, AI-assisted visual souvenir with appropriate consent and delivery options.',
				icon: '/events-exhibitions/icons/creative-experience.svg',
			},
			{
				title: 'Multiplayer brand challenges',
				body: 'Use configurable scoring and short challenges for repeatable, group-friendly participation.',
				icon: '/events-exhibitions/icons/event-gamification.svg',
			},
			{
				title: 'Hybrid event experiences',
				body: 'Connect on-site activations with compatible browser-based interactions before or after the exhibition.',
				icon: '/events-exhibitions/icons/social-sharing.svg',
			},
		],
	},
	benefits: {
		eyebrow: 'Business outcomes',
		title: 'Business Benefits of Immersive Event Experiences',
		lead: 'Design for valuable interactions rather than novelty alone. Agree on the metrics that matter before development.',
		note: 'Track event performance by agreeing instrumentation before launch. Useful measures include booth visits, dwell time, completions, qualified leads, shares and cost per engagement. Reporting depends on the experience and available data.',
		items: [
			{
				title: 'Higher-quality attendee engagement',
				body: 'Give visitors a hands-on way to understand your offering rather than relying on a passive display or presentation.',
				icon: '/events-exhibitions/icons/visitor-engagement.svg',
			},
			{
				title: 'More relevant lead opportunities',
				body: 'Connect interactive demos with opt-in enquiry flows and qualifying questions where appropriate to your campaign.',
				icon: '/events-exhibitions/icons/lead-generation.svg',
			},
			{
				title: 'Clearer product communication',
				body: 'Show size, functionality and variants using real-time visualization or immersive demonstrations.',
				icon: '/events-exhibitions/icons/3d-product-visualization.svg',
			},
			{
				title: 'Memorable brand storytelling',
				body: 'Create interactions grounded in a coherent brand message and audience needs.',
				icon: '/events-exhibitions/icons/creative-experience.svg',
			},
			{
				title: 'Shareable campaign content',
				body: 'Provide guests with optional digital takeaways and sharing opportunities aligned with the activation.',
				icon: '/events-exhibitions/icons/social-sharing.svg',
			},
			{
				title: 'Reusable XR assets',
				body: 'Plan modular 3D assets and configurable experiences for future events, subject to technical and licensing requirements.',
				icon: '/events-exhibitions/icons/reusable-experience.svg',
			},
		],
	},
	process: {
		eyebrow: 'Our development process',
		title: 'Our AR VR Event Experience',
		titleLine2: 'Development Process',
		lead: 'From the initial creative brief to testing and deployment, we plan around your event date and production dependencies.',
		steps: [
			{
				n: '01',
				title: 'Event brief and discovery',
				body: 'Identify the event objective, visitor profile, location, budget, key stakeholders and expected number of participants. Define success criteria and the proposed interaction.',
				tag: 'Brief and success criteria',
			},
			{
				n: '02',
				title: 'Creative concept and experience design',
				body: 'Map the attendee journey, develop storyboards and define the visual treatment, accessibility considerations and brand guidelines.',
				tag: 'Journey and storyboards',
			},
			{
				n: '03',
				title: 'Prototyping and 3D production',
				body: 'Validate the core interaction and produce the required 3D assets, animations, interface designs and virtual environments using approved product references.',
				tag: 'Prototype and 3D assets',
			},
			{
				n: '04',
				title: 'Custom XR application development',
				body: 'Build the agreed AR, VR, WebAR, AI or interactive software, integrate any approved data workflows and optimize for the target hardware.',
				tag: 'Custom XR application',
			},
			{
				n: '05',
				title: 'Quality assurance and event readiness',
				body: 'Test device compatibility, tracking reliability, session duration, connectivity, performance and guest flow. Agree on operational fallbacks before deployment.',
				tag: 'Event-readiness checklist',
			},
			{
				n: '06',
				title: 'Deployment, support and measurement',
				body: 'Prepare the launch and handover, coordinate support within the agreed scope and review available engagement data to inform future activations.',
				tag: 'Launch, support and reporting',
			},
		],
	},
	enterprise: {
		eyebrow: 'Deployment',
		title: 'Event-Ready Deployment, Equipment and Technical Support',
		lead: 'A successful immersive activation depends on more than software. We plan for the real conditions of your exhibition venue and coordinate the agreed delivery responsibilities with your production partners.',
		image: '/events-exhibitions/images/event-xr-equipment-technical-support.webp',
		imageAlt: 'Event team preparing VR headsets, tablets and controllers for an exhibition activation',
		items: [
			'Hardware and platform selection for the agreed experience',
			'Booth footprint, power, display and AV integration planning',
			'Visitor throughput, staffing, queue management and easy reset flows',
			'Connectivity checks and offline fallback where technically feasible',
			'Device setup, accessibility, comfort and staff orientation',
			'On-site or remote technical support and asset handover by agreement',
		],
		rental: {
			label: 'AR and VR event equipment and rental services',
			href: '/ar-vr-rental-services-and-solutions-for-events/',
		},
	},
	whyChoose: {
		eyebrow: 'Why EuphoriaXR',
		title: 'Why Partner With EuphoriaXR for Immersive Events?',
		lead: 'Work with an XR development team that understands the creative and technical requirements of agency-led activations.',
		image: '/events-exhibitions/images/immersive-event-technology-partner.webp',
		imageAlt: 'Event technology partners reviewing an immersive activation',
		items: [
			{
				title: 'Creative and technical collaboration',
				body: 'Bring us an approved production brief or collaborate with us on the concept, audience journey and technical feasibility.',
				icon: '/events-exhibitions/icons/creative-experience.svg',
			},
			{
				title: 'Agency production workflows',
				body: 'We work alongside creative directors, advertising agencies, exhibition producers, AV teams and fabrication partners.',
				icon: '/events-exhibitions/icons/audience-participation.svg',
			},
			{
				title: 'Custom experience engineering',
				body: 'We develop purpose-built AR and VR applications instead of forcing your concept into a generic event template.',
				icon: '/events-exhibitions/icons/custom-development.svg',
			},
			{
				title: '3D content and visualization',
				body: 'We create product models, digital environments and animations for your specific campaign and interaction.',
				icon: '/events-exhibitions/icons/3d-product-visualization.svg',
			},
			{
				title: 'Event-first technical planning',
				body: 'We account for venue limitations, hardware configuration, attendee flow and the fixed launch date.',
				icon: '/events-exhibitions/icons/event-readiness.svg',
			},
			{
				title: 'Flexible activation scope',
				body: 'Plan a one-off activation, a touring exhibition or a reusable immersive campaign with configurable content.',
				icon: '/events-exhibitions/icons/reusable-experience.svg',
			},
		],
	},
	relatedServices: {
		eyebrow: 'Related services',
		title: 'Related AR, VR and Immersive Development Services',
		items: [
			{
				title: 'Augmented reality development',
				body: 'Custom interactive digital overlays for physical exhibits.',
				href: '/services/augmented-reality-development-company/',
			},
			{
				title: 'Virtual reality development',
				body: 'Purpose-built headset-based experiences and simulations.',
				href: '/services/virtual-reality-development-company/',
			},
			{
				title: 'WebAR and WebVR',
				body: 'Browser-accessible immersive interactions for compatible devices.',
				href: '/services/webar-development/',
			},
			{
				title: 'Artificial intelligence development',
				body: 'AI-powered branded interactions and personalized content.',
				href: '/services/ai-development-company/',
			},
			{
				title: '360° video production',
				body: 'Immersive video for corporate storytelling and virtual tours.',
				href: '/portfolio/360-videography/',
			},
			{
				title: 'AR and VR event rentals',
				body: 'Equipment and technical services for event activations.',
				href: '/ar-vr-rental-services-and-solutions-for-events/',
			},
		],
	},
	bottomCta: {
		heading: 'Bring Your Next Event to Life With Custom AR and VR',
		body: 'Tell us about your campaign, event schedule, venue and audience. We will discuss the right immersive technology and development scope for your activation.',
		cta: { href: '/contact/', label: 'Discuss your event project' },
		image: '/events-exhibitions/images/event-xr-equipment-technical-support.webp',
		imageAlt: 'XR equipment and technical support prepared for an exhibition',
	},
	faqs: [
		{
			question: 'What are AR and VR solutions for events and exhibitions?',
			answer:
				'They are interactive digital experiences designed for event audiences. AR adds digital content to the physical venue, while VR places visitors inside a virtual environment. EuphoriaXR develops custom activations, product demonstrations, branded games, interactive exhibits and digital installations.',
		},
		{
			question: 'Can you develop augmented reality for trade shows and exhibition booths?',
			answer:
				'Yes. We build custom mobile AR, WebAR, interactive product demonstrations and headset-based experiences around the booth footprint, product assets, visitor flow and commercial goals.',
		},
		{
			question: 'What does a custom AR or VR event activation cost?',
			answer:
				'Project cost depends on creative complexity, 3D production, application functionality, interactions, integrations, equipment, event duration and support. Share your brief and target budget so we can scope an appropriate proposal.',
		},
		{
			question: 'How long does immersive event experience development take?',
			answer:
				'The timeline depends on the complexity of the experience, availability of existing assets, creative approvals, technical integrations and hardware testing. We assess your fixed event date and agree on milestones and deliverables before production.',
		},
		{
			question: 'Do you work with experiential marketing and event production agencies?',
			answer:
				'Yes. We collaborate with creative agencies, advertising agencies, exhibition organizers and event producers as an XR technology partner or across the agreed creative and development scope.',
		},
		{
			question: 'Can AR and VR experiences run offline at exhibitions?',
			answer:
				'Some VR and kiosk applications can be built for offline operation. WebAR, cloud-based AI and live integrations may require connectivity. We test the intended venue conditions and plan fallbacks where feasible.',
		},
		{
			question: 'Can attendees use an AR experience without installing an app?',
			answer:
				'Supported WebAR experiences can launch from a QR code or link in a compatible mobile browser. Device support and tracking capabilities vary, so we test the planned visitor journey before launch.',
		},
		{
			question: 'Can you integrate event analytics and lead capture?',
			answer:
				'Yes. We can scope interaction analytics, completion tracking and opt-in lead capture around campaign objectives. Data collection should be transparent, consent-based when required and aligned with client privacy obligations.',
		},
	],
	faqLead: 'Answers to common questions from exhibitors, event agencies and brand marketing teams.',
	talk: {
		title: "Let's Build Your Event XR Experience",
		subRest: ' on events and exhibitions AR/VR development.',
	},
} as const;
