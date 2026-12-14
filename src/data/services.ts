// Single source of truth for First Rule Boxing Club's 5 programs.
// Used by: home page Services overview, the contact form's service dropdown,
// every dynamic [city].astro location page, and the footer/nav.

import groupBoxingImg from "@assets/images/programs/group-boxing.jpg";
import youthBoxingImg from "@assets/images/programs/youth-boxing.jpg";
import littleRumblersImg from "@assets/images/programs/little-rumblers.jpg";
import personalTrainingImg from "@assets/images/programs/personal-training.jpg";
import strongByZumbaImg from "@assets/images/programs/zumba-strong.jpg";

export type ServiceSummary = {
	slug: string;
	title: string;
	href: string;
	image: ImageMetadata;
	tagline: string;
	description: string;
};

export const SERVICES: ServiceSummary[] = [
	{
		slug: "adult-boxing",
		title: "Adult Boxing Classes",
		href: "/services/adult-boxing/",
		image: groupBoxingImg,
		tagline: "60 minutes. Pads, bags, and real technique.",
		description:
			"High-intensity adult boxing for every level — footwork, combinations, and conditioning led by a coach who corrects your form, not just your effort. No experience required.",
	},
	{
		slug: "youth-boxing",
		title: "Youth Boxing Classes",
		href: "/services/youth-boxing/",
		image: youthBoxingImg,
		tagline: "Discipline and confidence, one round at a time.",
		description:
			"A structured boxing program for kids and teens that builds focus, respect, and work ethic alongside real skill — in a coached, family-oriented gym that knows every name.",
	},
	{
		slug: "little-rumblers-boxing",
		title: "Little Rumblers Boxing",
		href: "/services/little-rumblers-boxing/",
		image: littleRumblersImg,
		tagline: "A coached class built just for ages 9 & under.",
		description:
			"A boxing class built specifically for boys and girls ages 9 and under — short, structured drills, real fundamentals, and a coach who keeps it fun. Monday & Wednesday at 5:00 PM.",
	},
	{
		slug: "personal-training",
		title: "1-on-1 Personal Training",
		href: "/services/personal-training/",
		image: personalTrainingImg,
		tagline: "One coach, one fighter, zero wasted reps.",
		description:
			"Private boxing instruction built around your goals, your pace, and your schedule — the same hands-on coaching style that's kept members training here for years.",
	},
	{
		slug: "strong-by-zumba",
		title: "STRONG by Zumba",
		href: "/services/strong-by-zumba/",
		image: strongByZumbaImg,
		tagline: "Cardio, strength, and music that doesn't quit.",
		description:
			"A high-energy group fitness class that blends boxing-inspired intervals with dance cardio — full-body conditioning that never feels like a treadmill.",
	},
];
