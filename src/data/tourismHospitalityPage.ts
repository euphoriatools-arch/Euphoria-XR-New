export const tourismHospitalitySlug = 'industries/tourism-hospitality';

export function isTourismHospitalityPage(slug: string) {
	return slug === tourismHospitalitySlug;
}

export const tourismHospitalityPage = {
	heroTitle: 'Custom AR VR Solutions for Tourism and Hospitality',
	summary:
		'Bring destinations, hotels and attractions closer to travelers with immersive experiences built for discovery, booking and on-site engagement. EuphoriaXR develops custom virtual tours, location-based AR, interactive 3D experiences and hospitality training for tourism boards, hotel groups and creative agencies.',
	heroCta: { href: '/contact/', label: 'Discuss your tourism project' },
	heroImage: '/tourism-hospitality/images/coastal-resort-destination.webp',
	capabilityStrip: {
		heading: 'Immersive technology, built for your audience.',
		body: 'Explore our published development capabilities.',
		items: [
			{
				title: 'Destination marketing',
				icon: '/tourism-hospitality/icons/globe-icon.svg',
			},
			{
				title: 'Hospitality experiences',
				icon: '/tourism-hospitality/icons/hotel-icon.svg',
			},
			{
				title: 'Custom XR development',
				icon: '/tourism-hospitality/icons/headset-icon.svg',
			},
			{
				title: 'Agency partnerships',
				icon: '/tourism-hospitality/icons/handshake-icon.svg',
			},
		],
	},
	why: {
		eyebrow: 'The industry',
		title: 'How AR and VR are transforming tourism and hospitality',
		lead: 'Give travelers a better understanding of a place before they arrive, then enrich their experience when they get there.',
		cards: [
			{
				title: 'AR & VR in tourism',
				body: 'Virtual reality lets travelers explore destinations remotely. Augmented reality adds location-specific interpretation, interactive maps and digital stories to the physical visit. Tourism boards can use both to connect campaign audiences with official visitor information.',
				icon: '/tourism-hospitality/icons/globe-icon.svg',
				image: '/tourism-hospitality/images/webar-destination-marketing.webp',
				imageAlt: 'Traveler exploring a destination preview on a tablet',
			},
			{
				title: 'AR & VR in hospitality',
				body: 'Hotel and resort experiences make room layouts, views, amenities and event spaces easier to understand. Interactive previews can link to booking pages, while VR training helps teams rehearse guest-service scenarios without disrupting daily operations.',
				icon: '/tourism-hospitality/icons/hotel-icon.svg',
				image: '/tourism-hospitality/images/360-virtual-hotel-suite.webp',
				imageAlt: 'Illustrative luxury hotel suite for virtual tour previews',
			},
		],
	},
	challenges: {
		eyebrow: 'The challenge',
		title: 'Solving tourism and hospitality challenges',
		lead: 'Practical XR starts with a real traveler or operations problem — the moments where immersive experiences support discovery, booking confidence and on-site engagement.',
		items: [
			{
				title: 'Limited destination awareness',
				body: 'Show what makes a destination distinctive through guided immersive stories.',
				icon: '/tourism-hospitality/icons/globe-icon.svg',
			},
			{
				title: 'Booking uncertainty',
				body: 'Give guests a representative look at accommodation and facilities before choosing.',
				icon: '/tourism-hospitality/icons/hotel-icon.svg',
			},
			{
				title: 'Static travel marketing',
				body: 'Turn campaigns into interactive experiences with relevant calls to action.',
				icon: '/tourism-hospitality/icons/chart-icon.svg',
			},
			{
				title: 'Language barriers',
				body: 'Offer approved translations, captions and localized visitor information.',
				icon: '/tourism-hospitality/icons/language-icon.svg',
			},
			{
				title: 'Visitor accessibility',
				body: 'Provide alternative formats and clear access information for different needs.',
				icon: '/tourism-hospitality/icons/access-icon.svg',
			},
			{
				title: 'Training consistency',
				body: 'Help hospitality teams practice repeatable scenarios and review performance.',
				icon: '/tourism-hospitality/icons/headset-icon.svg',
			},
		],
	},
	solutions: {
		eyebrow: 'Our solutions',
		title: 'Innovative AR & VR solutions for tourism and hospitality',
		lead: 'Custom development for the traveler journey, from first discovery to a memorable visit.',
		items: [
			{
				title: 'Virtual reality destination tours',
				body: 'Let prospective travelers explore landscapes, city highlights and attractions before they plan a visit. Combine panoramic footage or interactive 3D scenes with guided narration and points of interest, then connect the experience to official itineraries and travel information.',
				image: '/tourism-hospitality/images/virtual-reality-destination-tour.webp',
			},
			{
				title: '360° virtual hotel and resort tours',
				body: 'Show guests representative rooms, suites, restaurants, pools and event spaces using panoramic media and interactive hotspots. Link each room category to relevant booking information, and keep the tour current when facilities change.',
				image: '/tourism-hospitality/images/360-virtual-hotel-suite.webp',
			},
			{
				title: 'Location-based AR tourist guides',
				body: 'Add contextual information to physical places through compatible mobile devices. Visitors can discover landmarks, hear stories and explore nearby points of interest — with tracking accuracy, safe stopping points and offline map alternatives evaluated at each location.',
				image: '/tourism-hospitality/images/augmented-reality-tourist-guide.webp',
			},
			{
				title: 'Cultural heritage and historical reconstruction',
				body: 'Recreate vanished architectural features or interpret archaeological sites through 3D models and AR overlays. Work with local historians and heritage authorities to verify interpretations, label uncertain reconstructions and respect cultural permissions.',
				image: '/tourism-hospitality/images/cultural-heritage-reconstruction.webp',
			},
			{
				title: 'Interactive destination experiences',
				body: 'Create discovery challenges, interactive exhibits and family-friendly digital trails that give visitors a reason to explore. Design routes and rewards around approved locations, with clear instructions and an option to enjoy the story without completing every challenge.',
				image: '/tourism-hospitality/images/interactive-visitor-attraction.webp',
			},
			{
				title: 'WebAR and WebVR tourism marketing',
				body: 'Turn a QR code, campaign landing page or advertisement into an immersive browser experience on supported devices. Lightweight assets and a conventional landing-page fallback help visitors engage without a mandatory app installation.',
				image: '/tourism-hospitality/images/webar-destination-marketing.webp',
			},
			{
				title: 'Immersive visitor centers and attractions',
				body: 'Create interactive touchscreens, panoramic displays or headset stations that introduce destinations and attractions. Plan for visitor throughput, accessible controls, staff operation, hardware maintenance and content updates.',
				image: '/tourism-hospitality/images/immersive-visitor-center.webp',
			},
			{
				title: 'Virtual travel exhibitions and trade shows',
				body: 'Help tourism boards and exhibition agencies showcase a destination in a compact booth with interactive displays and VR previews. Plan for short sessions, simple reset controls and follow-up links after the event.',
				image: '/tourism-hospitality/images/tourism-trade-show-exhibition.webp',
			},
			{
				title: 'Interactive resort and venue visualization',
				body: 'Show resort layouts, room categories, wedding venues and conference facilities through a navigable 3D model. Event planners can compare spaces and request details — with proposed facilities clearly marked as concepts.',
				image: '/tourism-hospitality/images/interactive-resort-visualization.webp',
			},
			{
				title: 'Accessible and multilingual visitor experiences',
				body: 'Build visitor experiences with translated text, captions, audio descriptions, adjustable controls and non-headset alternatives according to audience needs. Test with representative users and avoid treating a virtual preview as proof that a physical location is accessible.',
				image: '/tourism-hospitality/images/webar-destination-marketing.webp',
			},
			{
				title: 'VR hospitality staff training',
				body: 'Give hotel teams a repeatable environment to practice check-in, guest communication, complaint handling and operational procedures. Define expected decisions and assessment criteria with hospitality supervisors, then validate learning transfer on the job.',
				image: '/tourism-hospitality/images/vr-hospitality-staff-training.webp',
			},
			{
				title: 'AI-enabled tourist and guest assistance',
				body: 'Develop a visitor assistant that answers common questions from an approved destination or hotel knowledge base. Plan language support, source updates, escalation to staff and privacy safeguards — with live data used for hours, availability and prices.',
				image: '/tourism-hospitality/images/digital-guest-concierge.webp',
			},
		],
	},
	tech: {
		eyebrow: 'Technology selection',
		title: 'Choose the right immersive travel technology',
		lead: 'Match the content format to the audience, business objective and available source assets.',
		items: [
			{
				icon: '/tourism-hospitality/icons/film-icon.svg',
				title: '360° media',
				body: 'For existing hotels and destinations. Use panoramic capture and hotspots; viewers look around from recorded positions.',
			},
			{
				icon: '/tourism-hospitality/icons/cube-icon.svg',
				title: 'Real-time 3D',
				body: 'For reconstructed places and proposed resorts. Use optimized 3D assets and allow movement through a modeled space.',
			},
			{
				icon: '/tourism-hospitality/icons/phone-icon.svg',
				title: 'Augmented reality',
				body: 'For on-site interpretation. Use compatible mobile cameras, location or image tracking and digital assets.',
			},
			{
				icon: '/tourism-hospitality/icons/headset-icon.svg',
				title: 'Virtual reality',
				body: 'For immersive previews and training. Use supported headsets, with a desktop or mobile alternative when practical.',
			},
			{
				icon: '/tourism-hospitality/icons/globe-icon.svg',
				title: 'WebXR',
				body: 'For browser-based campaigns. Test browser support, loading time and conventional fallback pages.',
			},
			{
				icon: '/tourism-hospitality/icons/monitor-icon.svg',
				title: 'Mixed reality',
				body: 'For visitor centers and installations. Match spatial content, devices and physical interaction boundaries.',
			},
		],
		cta: {
			heading: 'Let travelers experience your destination before they arrive.',
			body: 'Create an immersive preview that helps audiences decide what to explore and where to learn more.',
			href: '/contact/',
			label: 'Plan your immersive experience',
			image: '/tourism-hospitality/images/virtual-reality-destination-tour.webp',
			imageAlt: 'Traveler smiling in a VR headset with a coastal destination on screen behind her',
		},
	},
	sectors: {
		eyebrow: 'Industries we serve',
		title: 'Tourism and hospitality sectors we serve',
		lead: 'We tailor the experience to your audience, site and operating model.',
		items: [
			{
				title: 'Tourism boards & government',
				body: 'Destination storytelling, travel campaigns, visitor information and multilingual digital trails.',
				icon: '/tourism-hospitality/icons/landmark-icon.svg',
				image: '/tourism-hospitality/images/coastal-resort-destination.webp',
			},
			{
				title: 'Hotels & resorts',
				body: 'Virtual room tours, amenity previews, guest assistance and staff training.',
				icon: '/tourism-hospitality/icons/hotel-icon.svg',
				image: '/tourism-hospitality/images/360-virtual-hotel-suite.webp',
			},
			{
				title: 'Cultural & heritage sites',
				body: 'Interpretive AR, reconstructed environments and inclusive learning experiences.',
				icon: '/tourism-hospitality/icons/cube-icon.svg',
				image: '/tourism-hospitality/images/cultural-heritage-reconstruction.webp',
			},
			{
				title: 'Attractions & theme parks',
				body: 'Interactive visitor experiences, wayfinding concepts and immersive exhibits.',
				icon: '/tourism-hospitality/icons/compass-icon.svg',
				image: '/tourism-hospitality/images/interactive-visitor-attraction.webp',
			},
			{
				title: 'Travel & cruise operators',
				body: 'Destination previews, itinerary storytelling and shore-experience introductions.',
				icon: '/tourism-hospitality/icons/ship-icon.svg',
				image: '/tourism-hospitality/images/webar-destination-marketing.webp',
			},
			{
				title: 'Convention centers & venues',
				body: 'Interactive venue layouts, exhibition booths and event-planning presentations.',
				icon: '/tourism-hospitality/icons/monitor-icon.svg',
				image: '/tourism-hospitality/images/tourism-trade-show-exhibition.webp',
			},
		],
	},
	journey: {
		eyebrow: 'The traveler journey',
		title: 'From destination discovery to on-site engagement',
		steps: [
			{
				n: '01',
				title: 'Discover',
				body: 'Reach audiences with destination stories and interactive campaigns.',
				icon: '/tourism-hospitality/icons/compass-icon.svg',
			},
			{
				n: '02',
				title: 'Explore',
				body: 'Offer previews of places, rooms and experiences.',
				icon: '/tourism-hospitality/icons/headset-icon.svg',
			},
			{
				n: '03',
				title: 'Book',
				body: 'Link visitors to official booking or inquiry channels.',
				icon: '/tourism-hospitality/icons/calendar-icon.svg',
			},
			{
				n: '04',
				title: 'Experience',
				body: 'Deliver contextual on-site content and guidance.',
				icon: '/tourism-hospitality/icons/pin-icon.svg',
			},
			{
				n: '05',
				title: 'Remember',
				body: 'Offer opt-in shareable stories and post-visit feedback.',
				icon: '/tourism-hospitality/icons/film-icon.svg',
			},
		],
	},
	agencies: {
		eyebrow: 'For agencies',
		title: 'Your immersive tourism technology production partner',
		lead: 'Bring your campaign concept, brand assets and audience brief. We can help shape the technology, interactive content and deployment plan.',
		items: [
			{
				title: 'Creative agencies',
				body: 'Collaborate on experience design, spatial storytelling, 3D asset production and prototypes for destination campaigns.',
				icon: '/tourism-hospitality/icons/cube-icon.svg',
			},
			{
				title: 'Advertising agencies',
				body: 'Develop campaign-specific WebAR and interactive previews with branded content and measurable referral events.',
				icon: '/tourism-hospitality/icons/phone-icon.svg',
			},
			{
				title: 'Event & exhibition agencies',
				body: 'Plan destination booths, visitor installations and immersive showcases with practical hardware and throughput requirements.',
				icon: '/tourism-hospitality/icons/calendar-icon.svg',
			},
		],
		links: [
			{ label: 'Creative agencies', href: '/ar-vr-development-solutions-for-creative-agencies/' },
			{ label: 'Government agencies', href: '/ar-vr-development-solutions-for-government-agencies/' },
		],
	},
	caseStudies: {
		eyebrow: 'Project concepts',
		title: 'Start with a focused tourism & hospitality XR pilot',
		lead: 'Proposed applications for discussion, not completed client projects.',
		items: [
			{
				title: 'Destination marketing pilot',
				body: 'Build one guided destination preview with approved points of interest and referral tracking. Validate tour completion before expanding to other locations.',
				image: '/tourism-hospitality/images/webar-destination-marketing.webp',
				icon: '/tourism-hospitality/icons/globe-icon.svg',
				href: '/contact/',
			},
			{
				title: 'Virtual resort experience',
				body: 'Capture a representative room category and key amenities. Test the experience on mobile and track referrals to official booking pages.',
				image: '/tourism-hospitality/images/360-virtual-hotel-suite.webp',
				icon: '/tourism-hospitality/icons/hotel-icon.svg',
				href: '/contact/',
			},
			{
				title: 'Interactive heritage trail',
				body: 'Prototype a small set of stops with verified historical content, translations and safe access guidance. Test with visitors before wider rollout.',
				image: '/tourism-hospitality/images/augmented-reality-tourist-guide.webp',
				icon: '/tourism-hospitality/icons/landmark-icon.svg',
				href: '/contact/',
			},
		],
	},
	benefits: {
		eyebrow: 'Business outcomes',
		title: 'Business benefits of AR & VR in tourism and hospitality',
		lead: 'Define the baseline before launch. Evaluate results against the intended business objective, not just impressions.',
		note: 'Engagement does not prove incremental bookings or tourism revenue. Compare conversion data with a suitable baseline and account for other marketing activity.',
		items: [
			{
				title: 'Destination awareness',
				body: 'Measure campaign reach, tour starts and referrals to official destination pages.',
				icon: '/tourism-hospitality/icons/globe-icon.svg',
			},
			{
				title: 'Booking confidence',
				body: 'Track booking-engine referrals and guest feedback on room and amenity understanding.',
				icon: '/tourism-hospitality/icons/calendar-icon.svg',
			},
			{
				title: 'Visitor engagement',
				body: 'Measure interaction events, trail completions and time spent with meaningful content.',
				icon: '/tourism-hospitality/icons/people-icon.svg',
			},
			{
				title: 'Accessibility',
				body: 'Test alternative formats, translated content and task completion with diverse users.',
				icon: '/tourism-hospitality/icons/access-icon.svg',
			},
			{
				title: 'Campaign measurement',
				body: 'Use consent-aware analytics to compare cost per engaged visitor or qualified inquiry.',
				icon: '/tourism-hospitality/icons/chart-icon.svg',
			},
			{
				title: 'Reusable assets',
				body: 'Track approved 3D and panoramic assets reused across websites, exhibitions and marketing.',
				icon: '/tourism-hospitality/icons/cube-icon.svg',
			},
		],
	},
	process: {
		eyebrow: 'Our development process',
		title: 'Our tourism and hospitality XR development process',
		steps: [
			{
				n: '01',
				title: 'Discovery & destination research',
				body: 'Define the audiences, locations, business goals, constraints and success measures.',
				tag: 'Project brief and scope',
			},
			{
				n: '02',
				title: 'Content planning & asset production',
				body: 'Audit existing assets, plan permissions and capture, and prepare the approved story and translations.',
				tag: 'Asset plan and content inventory',
			},
			{
				n: '03',
				title: 'Experience design & prototyping',
				body: 'Map visitor interactions and validate the experience flow with an early prototype.',
				tag: 'Prototype and design specification',
			},
			{
				n: '04',
				title: 'Development & integration',
				body: 'Build the approved experience and connect agreed websites, data sources and tracking.',
				tag: 'Functional build',
			},
			{
				n: '05',
				title: 'Testing & visitor validation',
				body: 'Review content accuracy, device performance, accessibility and representative user tasks.',
				tag: 'QA and acceptance checklist',
			},
			{
				n: '06',
				title: 'Deployment & ongoing support',
				body: 'Release the experience, document staff operations and agree on ownership and update schedules.',
				tag: 'Launch package and support plan',
			},
		],
	},
	enterprise: {
		eyebrow: 'Technical architecture',
		title: 'From destination assets to immersive experiences',
		lead: 'Build a pipeline that supports both campaign launch and content maintenance. Integration depends on provider permissions, available APIs, security review and device support.',
		flow: [
			{
				n: '01 / Input',
				title: 'Source assets',
				items: ['Permissions / panoramic media', 'Maps / approved stories'],
			},
			{
				n: '02 / Application',
				title: 'XR production',
				items: ['3D optimization / interaction', 'Localization / development'],
			},
			{
				n: '03 / Delivery',
				title: 'Deployment',
				items: ['Web / mobile / headsets', 'Public installations'],
			},
		],
		integrations:
			'Optional integrations: destination websites · booking APIs · analytics    Consent · update ownership · device management · versioning',
		pillars: [
			{
				title: 'Destination websites',
				body: 'Embed tours or launch a branded experience from existing pages without disrupting the booking journey.',
				icon: '/tourism-hospitality/icons/globe-icon.svg',
			},
			{
				title: 'Booking & analytics',
				body: 'Scope links, APIs and consent-aware measurement with the booking provider before confirming integration.',
				icon: '/tourism-hospitality/icons/chart-icon.svg',
			},
			{
				title: 'Visitor centers',
				body: 'Plan hardware, reset workflows, device management and updates for busy public environments.',
				icon: '/tourism-hospitality/icons/monitor-icon.svg',
			},
		],
		note: 'Test on typical mobile devices, weak networks and bright outdoor environments. Provide readable information without requiring immersive interaction. Agree on content ownership, update permissions and analytics retention before deployment.',
	},
	planning: {
		eyebrow: 'Project planning',
		title: 'What determines tourism XR development cost and timeline?',
		lead: 'A single hotel preview and a multilingual destination platform require very different production plans. Scope these factors before requesting a quote. Start with a defined pilot, confirm the source assets and acceptance criteria, then request a scoped estimate.',
		items: [
			{
				title: 'Destination coverage',
				body: 'Number of sites, rooms, scenes and visitor routes included in the first release.',
				icon: '/tourism-hospitality/icons/pin-icon.svg',
			},
			{
				title: 'Content capture & licensing',
				body: 'Existing footage, location permissions, travel logistics and usage rights.',
				icon: '/tourism-hospitality/icons/film-icon.svg',
			},
			{
				title: 'Interactive features',
				body: 'Hotspots, 3D movement, gamification and visitor assistance requirements.',
				icon: '/tourism-hospitality/icons/cube-icon.svg',
			},
			{
				title: 'Platforms & integrations',
				body: 'Mobile, browser, headsets, booking APIs and analytics connections.',
				icon: '/tourism-hospitality/icons/monitor-icon.svg',
			},
			{
				title: 'Language & accessibility',
				body: 'Translation, narration, captions and alternative interfaces for wider audiences.',
				icon: '/tourism-hospitality/icons/language-icon.svg',
			},
			{
				title: 'Deployment scale',
				body: 'Public installations, device management, maintenance and content updates.',
				icon: '/tourism-hospitality/icons/chart-icon.svg',
			},
		],
	},
	whyChoose: {
		eyebrow: 'Why EuphoriaXR',
		title: 'Why choose EuphoriaXR for tourism and hospitality?',
		image: '/tourism-hospitality/images/virtual-reality-destination-tour.webp',
		imageAlt: 'Traveler smiling in a VR headset with a coastal destination preview on screen',
		items: [
			{
				title: 'Custom AR and VR engineering',
				body: 'Select a format that fits your traveler journey rather than forcing a headset or app.',
				icon: '/tourism-hospitality/icons/check-icon.svg',
			},
			{
				title: '360° production and 3D content',
				body: 'Plan capture, interactive hotspots and optimized spatial assets.',
				icon: '/tourism-hospitality/icons/check-icon.svg',
			},
			{
				title: 'Cross-platform development',
				body: 'Build for the agreed browser, mobile or immersive hardware requirements.',
				icon: '/tourism-hospitality/icons/check-icon.svg',
			},
			{
				title: 'Agency collaboration',
				body: 'Translate creative concepts into technical scopes and production deliverables.',
				icon: '/tourism-hospitality/icons/check-icon.svg',
			},
			{
				title: 'Business-first measurement',
				body: 'Define trackable outcomes before development and review them after launch.',
				icon: '/tourism-hospitality/icons/check-icon.svg',
			},
			{
				title: 'Lifecycle planning',
				body: 'Document device operation, content ownership and update requirements.',
				icon: '/tourism-hospitality/icons/check-icon.svg',
			},
		],
	},
	bottomCta: {
		heading: 'Transform your destination into an immersive experience',
		body: 'Share your audience, location and project goals. We will help define the right format, production requirements and measurement plan.',
		cta: { href: '/contact/', label: 'Plan your immersive experience' },
		image: '/tourism-hospitality/images/interactive-resort-visualization.webp',
		imageAlt: 'Illustrative interactive resort visualization',
	},
	faqs: [
		{
			question: 'How are AR and VR used in tourism and hospitality?',
			answer:
				'AR adds digital information and interactions to physical locations. VR provides simulated or panoramic environments for remote exploration and training. Tourism boards and hotels use these formats for destination promotion, accommodation previews, visitor interpretation and staff learning.',
		},
		{
			question: 'What are the benefits of virtual reality for destination marketing?',
			answer:
				'VR helps communicate the atmosphere, layout and attractions of a destination in a more immersive format than static photos. Evaluate effectiveness through engagement, visitor feedback and referrals to official travel information or booking channels.',
		},
		{
			question: 'How can hotels and resorts use virtual tours to support bookings?',
			answer:
				'Virtual tours let guests explore room categories, amenities and event spaces before making a decision. Accurate, current imagery and links to the hotel booking engine can support informed choices. Measure actual booking referrals rather than assuming higher sales.',
		},
		{
			question: 'What is the difference between a 360° virtual tour and an interactive VR experience?',
			answer:
				'A panoramic tour shows recorded views from specific camera positions. A real-time 3D VR experience can allow movement and interaction within a modeled environment. Choose based on source assets, freedom of exploration and device requirements.',
		},
		{
			question: 'Do travelers need a VR headset to access immersive tourism experiences?',
			answer:
				'Not always. Many panoramic tours and compatible WebAR experiences work on ordinary phones or desktop browsers. Headsets provide a more immersive option for certain experiences. Define device support and non-headset alternatives during planning.',
		},
		{
			question: 'Can augmented reality be used for tourist navigation and cultural heritage sites?',
			answer:
				'Yes. AR can display contextual information, points of interest and reconstructed historical features. Location accuracy varies with tracking conditions, and a conventional map or signage should remain available. Historical interpretations need approval from relevant heritage experts.',
		},
		{
			question: 'Can tourism experiences support multiple languages and accessibility requirements?',
			answer:
				'Yes, when planned as part of the scope. Options include translated content, captioning, audio descriptions, adjustable controls and non-immersive alternatives. Accessibility should be tested with representative users and should not imply that the physical location itself is accessible.',
		},
		{
			question: 'Can AR and VR integrate with existing tourism websites and hotel booking systems?',
			answer:
				'An experience can be embedded or linked from a website, and booking referrals can be tracked. Deeper integration depends on API availability, provider approval, authentication and privacy requirements. We assess those dependencies before confirming scope.',
		},
		{
			question: 'How much does custom tourism AR and VR development cost?',
			answer:
				'Cost depends on the number of locations, capture and licensing needs, 3D detail, interaction complexity, device targets and integrations. A small pilot usually has fewer requirements than a multi-site platform. A scoped brief is needed for a reliable estimate.',
		},
		{
			question: 'How long does it take to develop an immersive tourism experience?',
			answer:
				'Delivery depends on asset readiness, permissions, interaction scope, integrations, localization and review cycles. Agree on milestones and acceptance criteria after discovery. A focused prototype can validate the approach before a larger deployment.',
		},
		{
			question: 'Can EuphoriaXR work with tourism boards and creative or advertising agencies?',
			answer:
				'Yes. For a tourism project, we can discuss campaign objectives, creative ownership, technical deliverables, procurement requirements and the intended deployment. Commercial terms should be agreed during scoping.',
		},
		{
			question: 'How can tourism and hospitality businesses measure the ROI of immersive experiences?',
			answer:
				'Set measurable goals such as destination referrals, booking-engine visits, qualified inquiries, visitor engagement or training competency. Compare results against an appropriate baseline, include production and maintenance costs, and avoid attributing all downstream sales to the immersive experience.',
		},
	],
	faqLead:
		'Practical answers for tourism boards, hotels and agencies about AR VR in tourism and hospitality, virtual hotel tours, cost and measurement.',
	talk: {
		title: "Let's Build Your Tourism XR Experience",
		subRest: ' on tourism and hospitality AR/VR development.',
	},
} as const;
