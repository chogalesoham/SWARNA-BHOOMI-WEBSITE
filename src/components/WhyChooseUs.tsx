import { motion } from 'motion/react';
import { MapPin, TrendingUp, ShieldCheck, Sprout, HeartHandshake, FileText } from 'lucide-react';

const REASONS = [
	{
		icon: ShieldCheck,
		title: '100% Legal Certainty',
		desc: 'Every plot undergoes a rigorous 5-tier legal audit, ensuring clear titles and immediate registration readiness.',
	},
	{
		icon: MapPin,
		title: 'Strategic Corridors',
		desc: 'Positioned exclusively in regions slated for upcoming national highways, airports, and industrial hubs.',
	},
	{
		icon: TrendingUp,
		title: 'Proven Appreciation',
		desc: 'Our historical portoflios have consistently delivered 15-25% annual appreciation outperforming traditional markets.',
	},
	{
		icon: FileText,
		title: 'Hassle-Free Process',
		desc: 'From site-visit chauffeuring to final documentation and 7/12 extracts, we handle the entire bureaucratic process.',
	},
	{
		icon: Sprout,
		title: 'Eco-Luxury Design',
		desc: 'Integrated state-of-the-art infrastructure including paved roads, underground electricity, and water harvesting.',
	},
	{
		icon: HeartHandshake,
		title: 'Lifetime Support',
		desc: 'Exclusive post-sale estate management, boundary protection, and resale assistance services.',
	},
];

export default function WhyChooseUs() {
	return (
		<section
			id="why-us"
			className="py-32 bg-[linear-gradient(135deg,#0B3D2E_0%,#17263A_55%,#0F172A_100%)] text-white relative overflow-hidden"
		>
			{/* Premium background styling */}
			<div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.05]"></div>
			<div className="absolute top-0 right-0 w-3/4 h-full bg-brand-green/10 blur-[180px] rounded-full pointer-events-none" />
			<div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-brand-gold/5 blur-[150px] rounded-full pointer-events-none" />

			<div className="max-w-7xl mx-auto px-6 relative z-10">
				<div className="text-center mb-20">
					<div className="flex items-center justify-center gap-4 mb-4">
						<span className="h-px w-8 bg-brand-gold/50"></span>
						<h2 className="text-brand-gold font-bold tracking-[0.2em] uppercase text-sm">
							The Benchmark
						</h2>
						<span className="h-px w-8 bg-brand-gold/50"></span>
					</div>
					<h3 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
						The Swarna Bhoomi Advantage
					</h3>
					<p className="text-gray-400 max-w-2xl mx-auto text-lg font-light">
						We redefine real estate investment by eliminating risk and amplifying returns
						through strict selection criteria and premium service.
					</p>
				</div>

				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
					{REASONS.map((reason, index) => {
						const Icon = reason.icon;
						return (
							<motion.div
								key={index}
								initial={{ opacity: 0, y: 30 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.6, delay: index * 0.1 }}
								className="p-8 relative group border border-white/10 rounded-2xl bg-white/5 backdrop-blur-md overflow-hidden"
							>
								{/* Hover gradient effect */}
								<div className="absolute inset-0 bg-gradient-to-br from-brand-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

								<div className="relative z-10">
									<div className="w-14 h-14 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-brand-gold transition-all duration-300 shadow-lg">
										<Icon className="w-7 h-7 text-brand-gold group-hover:text-white transition-colors" />
									</div>
									<h4 className="font-serif text-2xl font-bold mb-4 text-gray-50">
										{reason.title}
									</h4>
									<p className="text-gray-400 text-sm leading-relaxed font-light">
										{reason.desc}
									</p>
								</div>
							</motion.div>
						);
					})}
				</div>
			</div>
		</section>
	);
}
