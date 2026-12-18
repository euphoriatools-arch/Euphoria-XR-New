export const realEstateSlug = 'industries/real-estate';

export function isRealEstatePage(slug: string) {
	return slug === realEstateSlug;
}

export const realEstatePage = {
	heroTitle: 'Custom AR VR Solutions for Real Estate',
	summary:
		'Custom AR and VR solutions for real estate: virtual property tours, pre-construction visualization, interactive 3D, and immersive sales experiences. EuphoriaXR builds browser, headset, and gallery experiences for developers, agencies, and sales teams.',
	heroCta: { href: '/contact/', label: 'Discuss your real estate project' },
	heroImage: '/real-estate/images/hero.webp',
	why: {
		eyebrow: 'Real estate',
		title: 'How AR and VR are used in real estate',
		body: 'Augmented reality adds digital property models, furniture, or information to a view of the physical world. Virtual reality lets people explore simulated or captured spaces through a headset. Browser-based 3D and panoramic tours extend access to buyers on phones and computers. For property teams, the choice depends on whether the space exists, how much freedom buyers need, and how the experience fits the sales journey.',
		image: '/real-estate/images/intro.webp',
		imageAlt: 'Illustrative completed-property interior',
	},
	challenges: {
		eyebrow: 'Challenges',
		title: 'Solve real property marketing challenges',
		lead: 'Practical XR starts with a real sales or marketing problem — the property workflows where controlled digital experiences help buyers understand space before they visit.',
		items: [
			{
				title: 'Selling unbuilt spaces',
				body: 'Translate approved plans into navigable environments rather than asking buyers to imagine them.',
				icon: '/real-estate/icons/interactive-3d-cube.svg',
			},
			{
				title: 'Reaching remote buyers',
				body: 'Offer a digital viewing route for prospects who cannot attend in person.',
				icon: '/real-estate/icons/global-access.svg',
			},
			{
				title: 'Static marketing assets',
				body: 'Turn passive brochures into explorable, measurable digital experiences.',
				icon: '/real-estate/icons/campaign-performance.svg',
			},
			{
				title: 'Complex layouts',
				body: 'Make room relationships, circulation, and unit options easier to understand.',
				icon: '/real-estate/icons/floor-plan-layout.svg',
			},
			{
				title: 'Limited access',
				body: 'Give prospects a preview when construction or occupancy limits physical visits.',
				icon: '/real-estate/icons/property-location.svg',
			},
			{
				title: 'Unclear expectations',
				body: 'Show approved finishes and options with visible labels for proposed features.',
				icon: '/real-estate/icons/verified-check.svg',
			},
		],
	},
	solutions: {
		eyebrow: 'Solutions',
		title: 'Immersive real estate development solutions',
		lead: 'Custom AR, VR, and interactive 3D for property marketing, sales presentations, and agency-led campaigns.',
		items: [
			{
				title: 'Virtual reality property tours',
				body: 'Let prospects explore a residential or commercial space at their own pace. We design navigation, points of interest, and viewing modes around the property, with headset or desktop delivery selected for the audience.',
				image: '/real-estate/images/sol-vr-tours.webp',
			},
			{
				title: 'Pre-construction visualization',
				body: 'Convert approved architectural drawings into explorable 3D environments for off-plan sales. Show apartment layouts, amenities, and proposed finishes, with clear labeling of illustrative elements and a review stage for design changes.',
				image: '/real-estate/images/sol-preconstruction.webp',
			},
			{
				title: 'Augmented reality property visualization',
				body: 'Place a scaled 3D building model in a real-world setting using compatible mobile devices. Buyers can rotate the model, inspect key features, and access approved information without relying solely on printed brochures.',
				image: '/real-estate/images/sol-ar-property.webp',
			},
			{
				title: '360° virtual property walkthroughs',
				body: 'Create linked panoramic viewpoints for completed properties using captured media. Add room labels and navigation hotspots to help prospects understand the space. Movement is limited to captured viewpoints, unlike a free-roaming 3D model.',
				image: '/real-estate/images/sol-360.webp',
			},
			{
				title: 'Interactive 3D floor plans',
				body: 'Allow prospects to select units, explore room relationships, and compare approved layouts in an interactive model. Connect floor selection to property information so the experience supports practical comparison.',
				image: '/real-estate/images/sol-floor-plans.webp',
			},
			{
				title: 'Virtual staging and interior configurators',
				body: 'Present furniture, material, and finish options within an approved property model. Let users compare combinations and save preferences where scope allows. Distinguish digitally staged images from the actual condition of the property.',
				image: '/real-estate/images/sol-staging.webp',
			},
			{
				title: 'Real estate WebAR and WebVR',
				body: 'Deliver browser-based property experiences through a listing page, campaign URL, or QR code. We plan a compatible device matrix and a non-immersive fallback, so headset ownership is not required for every visitor.',
				image: '/real-estate/images/sol-webar.webp',
			},
			{
				title: 'Immersive property sales galleries',
				body: 'Design interactive presentations for sales centers and exhibitions, with large displays, touch interfaces, or headsets selected for the visitor journey. Give sales teams an organized way to demonstrate units, amenities, and configuration options.',
				image: '/real-estate/images/sol-sales-gallery.webp',
			},
			{
				title: 'Interactive masterplan visualization',
				body: 'Show how buildings, public spaces, roads, and amenities relate within a proposed development. Users can explore neighborhoods or building clusters, with approved phasing and unit information added as the project evolves.',
				image: '/real-estate/images/sol-masterplan.webp',
			},
			{
				title: 'Property launch and marketing activations',
				body: 'Give agencies a digital experience that connects event visitors to property information. QR-led WebAR, interactive kiosks, and branded walkthroughs can support launch campaigns, with tracking and lead capture planned around campaign objectives.',
				image: '/real-estate/images/sol-launch.webp',
			},
			{
				title: 'Digital property models and twins',
				body: 'Create navigable spatial models for presentations or operational context. A connected digital twin additionally needs agreed data feeds, update frequency, and integration design. A static property model alone is not a live twin.',
				image: '/real-estate/images/sol-twins.webp',
			},
			{
				title: 'Remote guided property presentations',
				body: 'Scope agent-led digital walkthroughs that help remote prospects explore a property alongside a representative. Shared navigation, communications, or booking connections can be specified where required.',
				image: '/real-estate/images/sol-remote.webp',
			},
		],
	},
	tech: {
		eyebrow: 'Technology selection',
		title: 'Choose the right immersive technology',
		lead: 'Start with the buyer’s task, not a headset. The right format depends on your available assets, distribution channels, and required interactions.',
		items: [
			{
				abbr: '360°',
				title: 'Completed property',
				hook: 'Show the actual condition of a finished space',
				body: 'Captured panoramic media delivered in browsers. Choose when showing the real condition of a finished space.',
			},
			{
				abbr: '3D / VR',
				title: 'Unbuilt development',
				hook: 'Free movement and design comparison',
				body: 'Approved CAD/BIM or 3D assets on desktop, browser, or headset. Choose when buyers need to move freely or compare options.',
			},
			{
				abbr: 'AR',
				title: 'Spatial preview',
				hook: 'Place a model in a real environment',
				body: 'Optimized 3D assets on compatible mobile devices. Choose when placing a model or finish in a real setting matters.',
			},
			{
				abbr: 'WebXR',
				title: 'Accessible campaign',
				hook: 'Online reach with a browser fallback',
				body: 'Web-ready assets on supported browsers and devices. Choose for campaign reach without requiring a headset.',
			},
			{
				abbr: 'MR',
				title: 'Sales gallery',
				hook: 'On-site demonstrations with real surroundings',
				body: 'Spatial assets on supported MR devices. Choose for interactive sales-center demonstrations.',
			},
			{
				abbr: 'Twin',
				title: 'Data-enabled model',
				hook: 'Only when live property data is essential',
				body: 'Spatial model plus authorized, maintained data feeds. Choose only if current property data is essential to the experience.',
			},
		],
		cta: {
			heading: 'Let buyers explore before they visit.',
			body: 'Tell us what you are selling, who needs to see it, and what property assets you have.',
			href: '/contact/',
			label: 'Plan your immersive experience',
		},
	},
	sectors: {
		eyebrow: 'Property sectors',
		title: 'Real estate sectors we serve',
		lead: 'Sector-specific property experiences designed around approved plans, sales workflows, and the buyer journey.',
		items: [
			{
				title: 'Residential developments',
				body: 'Apartment and home walkthroughs, unit comparison, and sales previews.',
				icon: '/real-estate/icons/property-building.svg',
				image: '/real-estate/images/sector-residential.webp',
			},
			{
				title: 'Commercial real estate',
				body: 'Office, industrial, and commercial space presentations for leasing teams.',
				icon: '/real-estate/icons/property-building.svg',
				image: '/real-estate/images/sector-commercial.webp',
			},
			{
				title: 'Luxury properties',
				body: 'High-detail interiors and guided remote presentations for private viewings.',
				icon: '/real-estate/icons/property-location.svg',
				image: '/real-estate/images/sector-luxury.webp',
			},
			{
				title: 'Mixed-use developments',
				body: 'Explore the relationship between residential, retail, and shared amenities.',
				icon: '/real-estate/icons/floor-plan-layout.svg',
				image: '/real-estate/images/sector-mixed-use.webp',
			},
			{
				title: 'Retail properties',
				body: 'Interactive space previews and tenant-facing leasing presentations.',
				icon: '/real-estate/icons/campaign-performance.svg',
				image: '/real-estate/images/sector-retail.webp',
			},
			{
				title: 'Master-planned communities',
				body: 'Neighborhood layouts, amenity locations, and approved development phases.',
				icon: '/real-estate/icons/interactive-3d-cube.svg',
				image: '/real-estate/images/sector-masterplan.webp',
			},
		],
	},
	agencies: {
		eyebrow: 'For agencies',
		title: 'Your immersive technology production partner',
		image: '/real-estate/images/property-agency-collaboration.webp',
		imageAlt: 'Property team reviewing a 3D building visualization on a laptop',
		body: [
			'We collaborate with property marketing teams and creative agencies to translate a campaign brief into an interactive experience. Agree the audience, creative ownership, deliverables, approvals, technical responsibilities and launch channels before production begins.',
			'Working with a specialist development partner lets the agency retain creative direction while the technical work is scoped around the campaign.',
		],
		highlight: 'creative agencies',
		items: [
			{
				title: 'Creative agencies',
				body: 'Bring your creative direction and brand assets. We can scope interactive 3D production, experience design and engineering around your approved concept.',
				icon: '/real-estate/icons/augmented-reality-image.svg',
			},
			{
				title: 'Advertising agencies',
				body: 'Connect a campaign message to an interactive property experience, with placement, audience access and measurable interactions agreed before production.',
				icon: '/real-estate/icons/campaign-performance.svg',
			},
			{
				title: 'Event and exhibition agencies',
				body: 'Plan a launch experience around venue constraints, device availability, visitor throughput and the on-site sales workflow.',
				icon: '/real-estate/icons/browser-experience.svg',
			},
		],
	},
	caseStudies: {
		eyebrow: 'Project planning',
		title: 'Start with a focused real estate XR pilot',
		lead: 'These are proposed project concepts, not completed client projects. Each pilot has a defined audience, deliverable, and evaluation plan.',
		items: [
			{
				title: 'Off-plan property sales pilot',
				body: 'Start with one approved apartment type or a representative floor. Build a navigable 3D experience with selected finish options and clear labels for illustrative details — then evaluate accuracy, navigation, and buyer feedback.',
				image: '/real-estate/images/pilot-offplan.webp',
				href: '/contact/',
			},
			{
				title: 'Interactive property launch pilot',
				body: 'Start with one campaign landing page or exhibition touchpoint. Build a browser-based property preview with approved project information, an accessible fallback, and a clear route to a viewing inquiry.',
				image: '/real-estate/images/pilot-campaign.webp',
				href: '/contact/',
			},
		],
	},
	benefits: {
		eyebrow: 'Business outcomes',
		title: 'Business benefits of AR & VR in real estate',
		lead: 'Use a pre-launch baseline and track results through the sales funnel. Engagement alone does not prove an increase in closed sales.',
		items: [
			{
				title: 'Remote access',
				body: 'Track viewing sessions by channel and device for prospects who cannot visit in person.',
			},
			{
				title: 'Buyer understanding',
				body: 'Measure task completion and feedback about layouts, circulation, and unit options.',
			},
			{
				title: 'Qualified engagement',
				body: 'Track tours, feature interactions, and inquiries against campaign objectives.',
			},
			{
				title: 'Sales readiness',
				body: 'Compare appointment conversion against your existing baseline for similar listings.',
			},
			{
				title: 'Reusable 3D assets',
				body: 'Document assets reused across approved marketing and sales channels.',
			},
			{
				title: 'Campaign measurement',
				body: 'Connect QR visits and CTA clicks to campaign reports where tracking is approved.',
			},
		],
	},
	ctaAr: {
		heading: 'Your immersive technology production partner',
		body: 'We collaborate with property marketing teams and creative agencies to translate a campaign brief into an interactive experience — with audience, deliverables, approvals, and launch channels agreed before production begins.',
		cta: { href: '/contact/', label: 'Discuss agency collaboration' },
		image: '/real-estate/images/sol-launch.webp',
		imageAlt: 'Property agency collaboration on immersive campaign',
	},
	process: {
		eyebrow: 'Development process',
		title: 'How we develop your real estate XR experience',
		steps: [
			{
				n: '01',
				title: 'Discover',
				body: 'Agree audience, business goals, platforms and success measures.',
				tag: 'Brief and scope',
			},
			{
				n: '02',
				title: 'Model',
				body: 'Audit approved source assets and build a representative spatial model.',
				tag: 'Asset review',
			},
			{
				n: '03',
				title: 'Design',
				body: 'Define navigation, user controls, visual direction and accessibility options.',
				tag: 'Prototype',
			},
			{
				n: '04',
				title: 'Develop',
				body: 'Implement interactions, optimize 3D assets and connect agreed systems.',
				tag: 'Testable build',
			},
			{
				n: '05',
				title: 'Validate',
				body: 'Review property accuracy, device support, usability and performance.',
				tag: 'Acceptance review',
			},
			{
				n: '06',
				title: 'Launch',
				body: 'Deploy to agreed channels and document operations and future updates.',
				tag: 'Handover',
			},
		],
	},
	enterprise: {
		eyebrow: 'Technical architecture',
		title: 'From property assets to interactive experiences',
		lead: 'A useful immersive experience begins with reliable source information. We define the asset pipeline, target platforms, and required integrations before committing to the final scope.',
		flow: [
			{
				n: '01 / Input',
				title: 'Property inputs',
				items: ['Approved CAD / BIM', 'Floor plans / finishes'],
			},
			{
				n: '02 / Application',
				title: 'Experience production',
				items: ['Model optimization', 'Interaction / rendering'],
			},
			{
				n: '03 / Delivery',
				title: 'Delivery channels',
				items: ['Website / mobile browser', 'Headset / sales gallery'],
			},
		],
		integrations:
			'Optional integrations: listing feeds · CRM · booking · analytics    Consent · permissions · event tracking · versioning',
		pillars: [
			{
				title: 'Asset accuracy',
				body: 'Validate room dimensions, scale, and approved finish choices. Keep a versioned review record so illustrative elements stay clearly labeled.',
				icon: '/real-estate/icons/verified-check.svg',
			},
			{
				title: 'Performance and accessibility',
				body: 'Test asset loading, mobile controls, keyboard alternatives, and fallback content on the intended devices before launch.',
				icon: '/real-estate/icons/browser-experience.svg',
			},
			{
				title: 'Data and analytics',
				body: 'Define CRM or listing data connections, consent, and event tracking only after API access is confirmed. Integration is not automatic.',
				icon: '/real-estate/icons/campaign-performance.svg',
			},
		],
		note: 'Technology options include real-time 3D engines, WebGL and WebXR, optimized 3D formats, and mobile AR. A property listing feed may use RESO data standards if the provider supports them.',
	},
	planning: {
		eyebrow: 'Project planning',
		title: 'What affects development cost and timeline?',
		lead: 'A project estimate follows discovery and asset review. Begin with a representative unit or viewing route to validate quality and scope before expanding. Agree change approvals, hosting, and ongoing maintenance in the proposal.',
		items: [
			{
				title: 'Property scope',
				body: 'Number of units, spaces, and approved design variations included in the first release.',
			},
			{
				title: 'Asset readiness',
				body: 'Usable CAD/BIM or 3D models versus new modeling work from drawings and references.',
			},
			{
				title: 'Interaction depth',
				body: 'Panoramic viewing versus real-time navigation, configuration, and guided presentation features.',
			},
			{
				title: 'Delivery and integration',
				body: 'Device targets, hosting, analytics, and third-party system access for listings or CRM.',
			},
		],
	},
	whyChoose: {
		eyebrow: 'Why EuphoriaXR',
		title: 'A development partner for property experiences',
		lead: 'Choose a team that can turn an approved property concept into an interactive application and plan the delivery channel around your audience.',
		items: [
			{
				title: 'Interactive 3D, not just rendered images',
				body: 'Spatial models, interactive objects, and navigable environments planned around exploration and meaningful choices.',
				icon: '/real-estate/icons/interactive-3d-cube.svg',
			},
			{
				title: 'Platform selection built around the buyer',
				body: 'Native VR, AR, and browser-based experiences chosen for accessibility, interaction, and available hardware.',
				icon: '/real-estate/icons/virtual-reality-headset.svg',
			},
			{
				title: 'One production workflow',
				body: 'Concept, 3D assets, interface design, programming, testing, and deployment covered in a defined project scope.',
				icon: '/real-estate/icons/browser-experience.svg',
			},
			{
				title: 'Agency collaboration',
				body: 'Support for campaign teams with ownership, review milestones, and launch responsibilities aligned at the start.',
				icon: '/real-estate/icons/campaign-performance.svg',
			},
		],
	},
	bottomCta: {
		heading: 'Bring your next property development to life',
		body: 'Share your property plans, campaign concept, or existing digital assets. We will discuss the audience, delivery format, development scope, and the next step toward an immersive experience.',
		cta: { href: '/contact/', label: 'Request a project consultation' },
		image: '/real-estate/images/bottom-cta.webp',
		imageAlt: 'Illustrative master-planned development visualization',
	},
	stats: [
		{ value: '300+', label: 'Successful Projects' },
		{ value: '98%', label: 'Success Rate' },
		{ value: '90+', label: 'Pro Team Members' },
		{ value: '10+', label: 'Years of Experience' },
	],
	faqs: [
		{
			question: 'How are AR and VR used in real estate?',
			answer:
				'AR overlays digital property models, furniture, or information on real environments. VR lets users explore simulated or captured spaces. Developers and agencies use both for property marketing, remote viewing, interactive presentations, and off-plan sales.',
		},
		{
			question: 'What is the difference between AR and VR property experiences?',
			answer:
				'AR preserves a view of the physical world while adding digital content. VR presents a virtual environment. AR is useful for placing models or furniture; VR is useful for experiencing a space at scale.',
		},
		{
			question: 'Can VR showcase a property before construction begins?',
			answer:
				'Yes. Approved architectural drawings, CAD or BIM files, and finish schedules can be used to build an interactive proposed property. Clearly disclose that the experience represents a planned design and may change.',
		},
		{
			question: 'How is a 360° tour different from a real-time 3D walkthrough?',
			answer:
				'A 360° tour uses panoramic images or video captured from fixed viewpoints. A real-time 3D walkthrough renders a model as the user moves, allowing greater freedom of navigation and, when developed, interactive configuration.',
		},
		{
			question: 'Do buyers need a VR headset?',
			answer:
				'Not necessarily. Panoramic tours and many interactive 3D experiences can run on standard browsers. Immersive headset modes and mobile AR require compatible devices. We recommend a fallback viewing option for unsupported devices.',
		},
		{
			question: 'Can buyers visualize furniture and interior finishes with AR?',
			answer:
				'Yes. Optimized models and accurate scale can support furniture previews or material choices. The experience must distinguish proposed or virtually staged features from the property’s actual condition.',
		},
		{
			question: 'What files are required to start a project?',
			answer:
				'Useful inputs include approved floor plans, CAD or BIM models, elevations, finish schedules, reference photos, and brand guidelines. For completed-property tours, panoramic photography may be needed. An asset audit identifies missing information.',
		},
		{
			question: 'Can virtual tours integrate with existing real estate websites?',
			answer:
				'Yes, browser-based experiences can often be embedded or linked from a property website. Listing feeds, CRM, and booking integrations depend on API access, permissions, and site architecture. We define these requirements during discovery.',
		},
		{
			question: 'How much does custom real estate AR/VR development cost?',
			answer:
				'Cost depends on property size, asset readiness, visual detail, interaction requirements, device targets, and integrations. A single panoramic tour has a different scope from a multi-building interactive configurator. Request a scoped estimate based on your assets.',
		},
		{
			question: 'How long does immersive property development take?',
			answer:
				'Timing depends on the availability and quality of approved assets, number of spaces, platform requirements, and review cycles. A representative prototype can clarify effort before full production.',
		},
		{
			question: 'Can EuphoriaXR work with creative and advertising agencies?',
			answer:
				'Yes. We can scope technical production around an approved campaign concept, including interaction design, 3D content, and development. Agree delivery responsibilities and commercial terms at the start.',
		},
		{
			question: 'How can we measure the ROI of immersive property experiences?',
			answer:
				'Establish a baseline for qualified inquiries, appointments, or campaign engagement. Then measure experience starts, interactions, and conversion events. Engagement metrics alone cannot establish incremental property sales.',
		},
	],
	faqLead:
		'Practical answers for property developers, marketing teams, and agencies about AR VR in real estate, tours, cost, and measurement.',
	talk: {
		title: "Let's Build Your Real Estate XR Experience",
		subRest: ' on real estate AR/VR development.',
	},
} as const;
