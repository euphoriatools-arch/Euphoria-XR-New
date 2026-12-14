export const museumsIndustrySlug = 'industries/museums';

export function isMuseumsPage(slug: string) {
	return slug === museumsIndustrySlug;
}

export const museumsPage = {
	heroLines: ['AR/VR in Museums'] as const,
	summary:
		'Interactive museum experiences with guided AR tours, virtual exhibits, and storytelling visitors remember.',
	heroCta: { href: '/contact/', label: 'Discuss Your Project' },
	heroImage: '/museums/images/hero-vr.webp',
	heroVideoId: 'koZinQ24Ons',
	logos: [
		{ src: '/museums/logos/ISO-27001.png', alt: 'ISO 27001' },
		{ src: '/museums/logos/Magyar-Nemzeti-Galeria.png', alt: 'Magyar Nemzeti Galeria' },
		{ src: '/museums/logos/Magyar-Nemzeti-Museum.png', alt: 'Magyar Nemzeti Museum' },
		{ src: '/museums/logos/Museum-of-Fine-Art-Budapest.png', alt: 'Museum of Fine Arts Budapest' },
		{ src: '/museums/logos/National-Gallery-of-Art.png', alt: 'National Gallery of Art' },
		{ src: '/museums/logos/Petofi-Literary-Museum.png', alt: 'Petofi Literary Museum' },
		{ src: '/museums/logos/Royal-Ontario-Museum.png', alt: 'Royal Ontario Museum' },
		{ src: '/museums/logos/Smithsonian.png', alt: 'Smithsonian' },
		{ src: '/museums/logos/VA.png', alt: 'V&A' },
	],
	why: {
		title: 'Why Museums Need AR VR Innovation?',
		body: 'Museums are not only about looking at objects behind glass; nowadays, visitors require interactivity, engrossment, and narration. AR VR innovation makes a museum that is centuries old into an Interactive & Immersive Museum that allows history, art, and culture to be alive. By overlapping virtual stories on physical displays, an interactive museum is able to entice consumers with time travel experiences, artist reconstructions, and dynamic 3D reconstructions. Such immersive museums mesmerize young generations, making learning more than a fixed display, and help cultural institutions stay involved, hooked, and memorable in the age of the Internet.',
		videoId: 'pwFBACFDOXs',
	},
	ideas: {
		title: 'Ready Made AR VR Ideas: Bringing Art, Culture & History to Life',
		images: [
			{ src: '/museums/images/dragon.webp', alt: 'AR Dragon Experience' },
			{ src: '/museums/images/exhibition.webp', alt: 'AR Exhibition Experience' },
			{ src: '/museums/images/history-man.webp', alt: 'AR History Culture Experience' },
			{ src: '/museums/images/museum.webp', alt: 'AR Museum Experience' },
			{ src: '/museums/images/artifacts.webp', alt: 'AR Object Preservation of Artifacts' },
			{ src: '/museums/images/sculpture.webp', alt: 'AR Sculpture Experience' },
			{ src: '/museums/images/wall.webp', alt: 'AR Wall Decor Painting Experience' },
			{ src: '/museums/images/guide.webp', alt: 'AR Museum Guide' },
			{ src: '/museums/images/create-ar.webp', alt: 'Create AR for museums' },
			{ src: '/museums/images/ar-museum-exp.webp', alt: 'Augmented reality museum experience' },
			{ src: '/museums/images/artworks.webp', alt: 'Bring world-famous artworks to your museum' },
		],
	},
	caseStudies: {
		title: 'Our Latest AR VR Interactive Museum Case Studies',
		items: [
			{
				label: 'CASE STUDY 01',
				title: 'History Museum Tour by City of Virginia Beach',
				body: 'EuphoriaXR redesigned the History Museum of Virginia Beach through an interactive and immersive AR VR museum walk-through. It takes the visitors through the colonial-era artifacts using realistic 3-D narrative, dynamic images, and voice-activated narration, incorporating history into an interactive and compelling experience.',
				videoId: 'aXXIMnUVKzY',
			},
			{
				label: 'CASE STUDY 02',
				title: 'Trail Explorer by CTRMA',
				body: 'CTRMA collaborated with EuphoriaXR to design Trail Explorer — immersive AR that transformed outdoor trails into interactive learning spaces. Visitors interact with wildlife, aquifer systems, and recharge areas, turning nature into a museum-like classroom.',
				videoId: 's1mJnA5Vz9U',
			},
			{
				label: 'CASE STUDY 03',
				title: 'OrionBeer Happy Park Tour, Okinawa, Japan',
				body: 'The Orion Happy Park Brewery Tour turns Japanese brewing culture into an AR/VR experience covering process, materials, and cultural history as a digital museum engagement model.',
				videoId: 'p2NzjFeihj4',
			},
			{
				label: 'CASE STUDY 04',
				title: 'AR Campus Guide Maricopa Community College',
				body: 'A mobile AR experience that helps students navigate campus with wayfinding, 3D mascots, resource access, LMS links, and real-time feedback for administrators.',
				videoId: 'xPV6kOadbvY',
			},
		],
	},
	projectIdeas: {
		title: 'Innovative AR VR Interactive Museum Project Ideas',
		image: '/museums/images/ideas.webp',
		items: [
			'Transform museum floor plans into immersive, interactive maps on digital touchscreens.',
			'Design virtual audio tours with expert narration, accessible via QR codes.',
			'Implement AR-based games and learning tours that involve classrooms or visitors to museums.',
			'Provide real-life virtual training to staff, which will improve customer service and efficiency of the operations.',
		],
	},
	offer: {
		title: 'What We Offer?',
		lead: 'We turn cultural spaces into AR/VR interactive museums with which visitors can interact and have regular immersion in the virtual realm of digital experiences to preserve the heritage. Our platform allows museums to create virtual displays, build guided AR tours, incorporate 3D objects, and enrich educational storytelling using immersive technology that is in line with contemporary cultural spaces.',
		items: [
			{
				icon: 'tour',
				title: 'AR Tour Creation',
				body: 'Create interactive and layered selections of cultural pieces in AR tours that are immersive and rich with knowledge.',
			},
			{
				icon: 'exhibit',
				title: 'Virtual Exhibit Builder',
				body: 'Produce 3D models and highly enriched educational content in the form of virtual exhibits in the museum.',
			},
			{
				icon: 'visitor',
				title: 'Interactive Visitor Interaction',
				body: 'Bring visitors to life using spatial audio, animations, and intuitive AR gestures.',
			},
			{
				icon: 'scan',
				title: 'Digital Artifact Scanning',
				body: 'High-fidelity scans and augmented reality display tools would be used to digitize the collections held in the museums.',
			},
			{
				icon: 'hub',
				title: 'System Integration Hub',
				body: 'Combine the museum systems on cloud analytics and centralized immersive experiences management.',
			},
			{
				icon: 'global',
				title: 'Global Immersive Access',
				body: 'Bring mobile experiences that are immersive and region-specific to the global audience on digital platforms.',
			},
		],
	},
	solutionsBanner: {
		title: 'Key AR VR Solutions for Museums & Cultural Institutions',
		heading: 'Desire to have interactive museum experiences?',
		href: '/contact/',
		image: '/museums/images/solutions-collage.webp',
		imageAlt: 'Museum artifacts, classical busts, and famous artworks',
	},
	benefits: {
		title: 'Benefits of AR VR Immersive & Interactive Museums',
		lead: 'EuphoriaXR is a cultural space that builds immersive AR/VR interactive museum experiences that take visitors through historical artifacts through realistic 3D storytelling, dynamic visuals, spatial audio, and voice-activated narrative. This style creates conventional displays that become living stories that educate, excite, and connect the audience to the heritage in a unique way.',
		image: '/museums/images/benefits.webp',
		items: [
			'Increased Visitor Engagement',
			'Global Accessibility with Virtual Tours',
			'New Revenue & Ticketing Opportunities',
			'Future-Proof Cultural Preservation',
		],
	},
	process: {
		title: 'Our Custom AR VR Interactive Museum Development Process',
		body: 'From initial strategy to post-launch support, we combine creative thinking and technical expertise to turn complex museum ideas into practical immersive visitor experiences.',
		cta: { href: '/contact/', label: 'Desire interactive museum experiences?' },
		steps: [
			{
				title: 'Ideation and Experience Mapping',
				body: 'Our view of the next generation AR/VR interactive museums is to define visitor experiences, cultural stories, and engaging narratives of the story. This level identifies technology with heritage by defining the way audiences have an emotional encounter with artifacts, spaces, and digital interpretation within a fully interactive cultural setting.',
				image: '/museums/images/process-1.webp',
				alt: 'Classical bust illuminated with AR neon light trails',
			},
			{
				title: 'Designing Immersive Experiences',
				body: 'We design immersive experiences that balance realism, interactivity, and emotion through layouts, interface, and spatial narrative that visitors explore intuitively.',
				image: '/museums/images/process-2.webp',
				alt: 'Digital art canvas floating on layered holographic platforms',
			},
			{
				title: 'Development of platforms and 3D Production',
				body: 'Build the virtual museum platform of 3D artifacts, AR planes, animation, and real-time interactions across devices and gallery spaces.',
				image: '/museums/images/process-3.webp',
				alt: 'Holographic wireframe museum temple in blue light',
			},
			{
				title: 'Testing and Quality Assurance',
				body: 'Validate performance, visual realism, AR tracking, navigation, and visitor experience under changing light and space conditions.',
				image: '/museums/images/process-4.webp',
				alt: 'Marble statue framed in a glowing AR display case',
			},
			{
				title: 'Integration and System Connectivity',
				body: 'Connect virtual space with museum catalogues, databases, and internal systems so physical and digital exhibits stay unified.',
				image: '/museums/images/process-5.jpg',
				alt: 'Holographic sphere holding museum artifacts and classical sculptures',
			},
			{
				title: 'Deployment, Analytics, and Evolution',
				body: 'Launch, then monitor visitor behavior, engagement flow, and dwell time so immersive experiences keep improving.',
				image: '/museums/images/process-6.webp',
				alt: 'Bronze statue dissolving into digital voxels',
			},
		],
	},
	how: {
		title: 'How Euphoria XR Creates AR VR Immersive & Interactive Museums?',
		image: '/museums/images/how.webp',
		steps: [
			{ title: 'Research & Concept Development', body: 'Audience, collection stories, and the visitor job for each gallery moment.' },
			{ title: 'AR VR Design & Development', body: 'Spatial interfaces, tracking, and interactions matched to the venue.' },
			{ title: 'Content Integration (3D, Animation, Holograms)', body: 'Artifacts, narration, and media assembled into the live experience.' },
			{ title: 'Deployment & Support', body: 'On-site launch, staff readiness, analytics, and ongoing iteration.' },
		],
	},
	institutions: {
		eyebrow: 'Institutions we serve',
		title: 'AR VR Industries & Institutions We Serve For Interactive Museum Experiences',
		lead: 'We build immersive museum experiences for cultural institutions that need guided AR tours, virtual exhibits, and visitor storytelling that holds attention.',
		items: [
			{
				name: 'Art & History Museums',
				body: 'Layer paintings, sculptures, and historical objects with narration, reconstructions, and spatial context visitors can explore on-site or remotely.',
				image: '/museums/images/inst-art.webp',
			},
			{
				name: 'Science & Technology Museums',
				body: 'Turn complex systems into interactive 3D exhibits so visitors can experiment, observe cause and effect, and stay with the science longer.',
				image: '/museums/images/inst-science.webp',
			},
			{
				name: 'Children’s Museums',
				body: 'Create playful AR/VR learning moments that invite kids to touch, explore, and remember cultural stories through guided interaction.',
				image: '/museums/images/inst-children.webp',
			},
			{
				name: 'Cultural Heritage Sites',
				body: 'Preserve fragile sites with digital twins, guided AR walks, and immersive storytelling that protect place while expanding access.',
				image: '/museums/images/inst-heritage.webp',
			},
			{
				name: 'Tourism Boards & Galleries',
				body: 'Extend destination and gallery visits with mobile AR tours, virtual previews, and shareable immersive moments for travelers.',
				image: '/museums/images/inst-tourism.webp',
			},
			{
				name: 'Universities & Educational Institutions',
				body: 'Support classrooms and campus collections with AR guides, virtual exhibits, and spatial learning that fits curriculum goals.',
				image: '/museums/images/inst-edu.webp',
			},
			{
				name: 'Corporate Brand Experience Centers',
				body: 'Build branded immersive rooms and product stories that feel museum-grade while serving commercial and hospitality goals.',
				image: '/museums/images/inst-corporate.webp',
			},
			{
				name: 'Libraries & Knowledge Archives',
				body: 'Bring archives and manuscripts into interactive displays with scan-based storytelling and searchable spatial exhibits.',
				image: '/museums/images/inst-libraries.webp',
			},
		],
	},
	partner: {
		title: 'Partner with Euphoria XR for AR VR Immersive & Interactive Museums',
		image: '/museums/images/partner.webp',
		items: [
			{ title: 'Share', body: 'Visitors share immersive museum moments across digital platforms.' },
			{ title: 'Socialize', body: 'Interactive museums foster collaboration, learning, and cultural connection.' },
			{ title: 'Communicate', body: 'AR/VR museums are well-crafted, immersive narratives.' },
			{ title: 'Embed', body: 'Incorporate AR and VR characteristically into the museum experiences.' },
		],
	},
	faqs: [
		{
			question: 'How can museums and cultural organizations leverage interactive experiences?',
			answer:
				'Through AR and VR immersive technologies, museums transform two-dimensional displays into interactive, storytelling, gamified, and dynamic museum experiences.',
		},
		{
			question: 'Which museums in London offer the best interactive exhibits?',
			answer:
				'The Science Museum, the Natural History Museum, and the Museum of London are known for VR tours, AR exhibits, and interactive experiences.',
		},
		{
			question: 'What are the best systems for managing reservations at interactive museums?',
			answer:
				'Interactive museums often use Eventbrite, Tessitura, or in-house AR VR booking systems to simplify tickets, visitor traffic, and tailored guest experiences.',
		},
		{
			question: 'How to make museums more interactive?',
			answer:
				'Add AR VR immersive exhibits, gamified learning, digital archives, and mobile apps so a passive visit becomes an interactive museum journey.',
		},
		{
			question: 'Where can I visit interactive museums focused on Arabian history?',
			answer:
				'Louvre Abu Dhabi, the Dubai Museum, and the Saudi National Museum depict history and culture through immersion and interactive storytelling.',
		},
	],
	faqLead:
		'Practical answers about interactive museums, AR/VR exhibits, visitor engagement, and cultural institution delivery.',
	talk: {
		title: "Let's Build Your Interactive Museum Experience",
		subLead: 'Partner with EuphoriaXR',
		subRest: ' on AR/VR immersive museum development.',
	},
} as const;
