export const healthcareSlug = 'industries/healthcare';

export function isHealthcarePage(slug: string) {
	return slug === healthcareSlug;
}

export const healthcarePage = {
	heroTitle: 'AR/VR in Healthcare',
	summary:
		'Improve medical staff training, patient education, therapy, surgical planning, and clinical collaboration with personalized AR VR healthcare solutions that drive engagement and measurable outcomes.',
	heroCta: { href: '/contact/', label: 'Book Healthcare XR Strategy Call' },
	heroImage: '/healthcare/images/hero.webp',
	why: {
		eyebrow: 'Healthcare',
		title: 'What Is AR/VR in Healthcare?',
		body: 'AR and VR in healthcare turn medical training, patient care, and clinical workflows into immersive practice — safe simulations for procedures, interactive anatomy and surgical planning, therapy and rehabilitation, and clearer patient education that builds confidence without real-world risk.',
		image: '/healthcare/images/intro.webp',
		imageAlt: 'VR healthcare medical training with holographic anatomy',
	},
	solutions: {
		eyebrow: 'Solutions',
		title: 'Immersive AR & VR Healthcare Solutions For Smarter Training, Better Patient Care, And Clinical Excellence',
		lead: 'Illustrated use cases show how XR supports safer practice, clearer patient understanding, and clinical excellence. Explore EuphoriaXR solutions built for healthcare.',
		items: [
			{
				title: 'Medical Training Simulations',
				body: 'Immersive medical simulations let healthcare workers and students practice clinical procedures, emergencies, and decisions in virtual worlds — building confidence, lowering training risk, and supporting consistent skill development across organizations.',
				image: '/healthcare/images/sol-training.webp',
			},
			{
				title: 'Surgical Planning & Visualization',
				body: 'AR and VR help surgeons visualize complex anatomy, rehearse procedures, and create personalized treatment plans before the operating room — improving accuracy, collaboration, and confidence for every patient.',
				image: '/healthcare/images/sol-surgical.webp',
			},
			{
				title: 'AR Anatomy Learning',
				body: 'Interactive AR anatomy learning lets students and professionals explore organs, muscles, bones, and body systems in lifelike 3D — improving retention and making complex medical learning clearer and more engaging.',
				image: '/healthcare/images/sol-anatomy.webp',
			},
			{
				title: 'Patient Education Solutions',
				body: 'Immersive AR and VR experiences explain diagnosis, treatment, procedures, and recovery paths with engaging visuals — improving comprehension, reducing anxiety, and building treatment confidence.',
				image: '/healthcare/images/sol-patient.webp',
			},
			{
				title: 'VR Therapy & Rehabilitation',
				body: 'VR therapy and rehabilitation experiences help patients recover from physical injury, neurological conditions, and mobility challenges through engaging virtual activities with measurable progress.',
				image: '/healthcare/images/sol-therapy.webp',
			},
			{
				title: 'Mental Health & Wellness',
				body: 'Immersive VR experiences support mental health and wellness with calming environments for anxiety regulation, mindfulness, and therapeutic sessions that complement clinical care.',
				image: '/healthcare/images/sol-mental.webp',
			},
			{
				title: 'Safety & Compliance Training',
				body: 'Interactive safety and compliance training prepares healthcare professionals for emergencies, protocols, equipment handling, and infection control — boosting retention and reducing operational risk.',
				image: '/healthcare/images/sol-safety.webp',
			},
			{
				title: 'Medical Device Demonstrations',
				body: 'AR and VR medical device demonstrations show features, operations, and maintenance in realistic interactive form — helping clinicians, sales teams, and stakeholders decide faster with less demo cost.',
				image: '/healthcare/images/sol-device.webp',
			},
			{
				title: 'Remote Healthcare Collaboration',
				body: 'AR and VR connect specialists, clinicians, and medical teams in shared interactive spaces to review imaging, discuss treatment options, and improve clinical communication across locations.',
				image: '/healthcare/images/sol-remote.webp',
			},
			{
				title: 'Hospital & Clinic Virtual Tours',
				body: 'Virtual hospital and clinic tours let patients, visitors, and partners explore facilities before a visit — increasing accessibility, reducing uncertainty, and creating a clearer first impression.',
				image: '/healthcare/images/sol-tours.jpg',
			},
		],
	},
	benefits: {
		title: 'Why Choose AR & VR for Healthcare?',
		image: '/healthcare/images/cta-vr.webp',
		imageAlt: 'Healthcare professional using EuphoriaXR VR headset',
		items: [
			{
				title: 'Better Learning Retention',
				body: 'Supports students to learn from interactions and simulations in healthcare experiences.',
				icon: '/healthcare/icons/benefit-better-learning.png',
			},
			{
				title: 'Reduced Training Risks',
				body: 'Allows safe clinical practice without exposing patients to preventable errors.',
				icon: '/healthcare/icons/benefit-reduced-risks.png',
			},
			{
				title: 'Improved Patient Understanding',
				body: 'Describes complicated treatments in a simple, visual, interactive healthcare experience.',
				icon: '/healthcare/icons/benefit-patient-understanding.png',
			},
			{
				title: 'Higher Engagement',
				body: 'Keeps users actively involved with realistic and immersive medical scenarios.',
				icon: '/healthcare/icons/benefit-higher-engagement.png',
			},
			{
				title: 'Scalable Training Delivery',
				body: 'Normalizes healthcare training for departments, campuses, teams, and locations.',
				icon: '/healthcare/icons/benefit-scalable-training.png',
			},
			{
				title: 'Better Skill Confidence',
				body: 'Gains confidence with multiple repetitions in realistic healthcare virtual environments.',
				icon: '/healthcare/icons/benefit-skill-confidence.png',
			},
		],
	},
	process: {
		title: 'Our Healthcare AR/VR Development Process',
		lead: 'Challenges in healthcare become an immersive AR/VR experience through strategy, design, development, deployment, testing, and support.',
		steps: [
			{
				title: 'Strategy & Discovery',
				body: 'We first establish your healthcare objectives, users, workflows, training requirements, technical constraints, and success measures, then design your best AR/VR solution.',
				icon: '/healthcare/icons/strategy-discovery.png',
			},
			{
				title: 'Experience Design',
				body: 'We create medical scenarios and intuitive user journeys, interaction flows, visual structures, and immersive environments that reflect real healthcare use cases.',
				icon: '/healthcare/icons/experience-design.png',
			},
			{
				title: 'AR/VR Development',
				body: 'We build secure, scalable AR VR healthcare applications with realistic simulations, interactive features, device compatibility, analytics, and performance-focused functionality.',
				icon: '/healthcare/icons/development.png',
			},
			{
				title: 'Deployment & Support',
				body: 'We deploy your AR/VR solution on the selected devices, do the tests, optimize them, maintain them, and help you with long-term technical support.',
				icon: '/healthcare/icons/deployment-support.png',
			},
		],
	},
	ctaAr: {
		heading: 'Create Smarter Healthcare Experiences with Augmented Reality',
		body: 'Create AR medical applications for anatomy education, surgical visualization, patient education, and clinical support.',
		cta: { href: '/contact/', label: 'Hire an AR Developer' },
		image: '/healthcare/images/cta-ar.jpg',
		imageAlt: 'Surgeon using augmented reality holographic heart visualization',
	},
	caseStudies: {
		title: 'Healthcare AR VR Projects Delivering Measurable Training, Patient Care, and Clinical Innovation',
		items: [
			{
				title: 'Inner Voyage VR Heart Simulation',
				body: 'Interactive VR heart visualization that helps medical learners explore cardiac anatomy in a more immersive, realistic way.',
				image: '/healthcare/images/case-inner-voyage.webp',
				href: '/portfolio/',
			},
			{
				title: 'Sanofi Rare To Very Real VR Experience',
				body: 'An award-winning VR experience that educates healthcare professionals on rare disorders through realistic clinical scenarios.',
				image: '/healthcare/images/case-sanofi.webp',
				href: '/portfolio/',
			},
			{
				title: 'Open Health Project',
				body: 'Immersive VR medical training that lets professionals practice assessment with stronger diagnostic confidence and elevated patient care.',
				image: '/healthcare/images/case-open-health.webp',
				href: '/portfolio/',
			},
		],
	},
	bottomCta: {
		heading: 'Transform Healthcare with Custom AR VR Solutions',
		body: 'Enable clinicians with immersive AR VR experiences that drive innovation, enhance care, and support confident decisions.',
		cta: { href: '/contact/', label: 'Discover Immersive Healthcare Solutions' },
		image: '/healthcare/images/bottom-cta.webp',
		imageAlt: 'VR healthcare medical training experience',
	},
	stats: [
		{ value: '300+', label: 'Successful Projects' },
		{ value: '98%', label: 'Success Rate' },
		{ value: '90+', label: 'Pro Team Members' },
		{ value: '10+', label: 'Years of Experience' },
	],
	faqs: [
		{
			question: 'What are the applications of AR and VR in healthcare?',
			answer:
				'AR and VR support medical training simulations, surgical planning, anatomy learning, patient education, therapy and rehabilitation, mental wellness, device demos, and remote clinical collaboration.',
		},
		{
			question: 'Do doctors use VR for surgery?',
			answer:
				'Doctors use VR to rehearse and plan procedures with 3D anatomy before surgery. Intraoperative AR can also overlay guidance while clinicians stay oriented to the real patient.',
		},
		{
			question: 'What is the AR process in healthcare?',
			answer:
				'AR places digital anatomy, labels, or guidance into the real world through glasses, tablets, or phones so clinicians can teach, plan, assist, or educate without leaving the physical environment.',
		},
		{
			question: 'How has VR impacted healthcare?',
			answer:
				'VR has made high-risk practice safer, improved skill retention, supported rehab and mental wellness, and helped patients understand treatments before care begins.',
		},
		{
			question: 'How can VR be useful in medicine?',
			answer:
				'VR is useful for clinical simulation, surgical rehearsal, pain and anxiety management, physical rehabilitation, and immersive medical education.',
		},
		{
			question: 'What is AR in a hospital?',
			answer:
				'In a hospital, AR can show anatomy over a patient or manikin, guide procedures, support remote assistance, and help patients visualize conditions and care plans.',
		},
		{
			question: 'How is AR used in healthcare?',
			answer:
				'Healthcare teams use AR for anatomy learning, surgical visualization, medical device training, remote collaboration, and interactive patient education.',
		},
		{
			question: 'What is a medical application of AR?',
			answer:
				'A common medical AR application is interactive 3D anatomy or surgical planning overlays that let clinicians explore structures at true scale in a real room.',
		},
		{
			question: 'What is VR in medical terms?',
			answer:
				'In medical terms, VR is a fully immersive digital environment used for training, therapy, rehabilitation, or patient education through a headset.',
		},
		{
			question: 'What is the future of AR and VR in healthcare?',
			answer:
				'The future points toward more personalized simulations, spatial collaboration, continuous competency training, and patient-facing experiences that improve understanding and outcomes.',
		},
	],
	faqLead:
		'Practical answers about AR/VR in healthcare, medical training, surgical planning, patient education, therapy, and clinical innovation.',
	talk: {
		title: "Let's Build Your Healthcare XR Experience",
		subRest: ' on healthcare AR VR development.',
	},
} as const;
