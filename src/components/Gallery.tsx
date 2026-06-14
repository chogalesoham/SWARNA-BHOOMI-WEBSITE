import { motion } from 'motion/react';
import { Play } from 'lucide-react';

const GALLERY_IMAGES = [
	{
		src: '/images/gallery_aerial.png',
		title: 'Premium Plotted Development',
		type: 'large'
	},
	{
		src: '/images/gallery_gate.png',
		title: 'Gated Entrance',
		type: 'small'
	},
	{
		src: '/images/gallery_roads.png',
		title: 'Paved Internal Roads',
		type: 'small'
	},
	{
		src: '/images/gallery_nature.png',
		title: 'Lush Surroundings',
		type: 'small'
	},
	{
		src: '/images/gallery_mountain.png',
		title: 'Mountain Views',
		type: 'small'
	},
	{
		src: '/images/gallery_plots.png',
		title: 'Ready NA Plots',
		type: 'fullWidth'
	}
];

const getGridClass = (type: string) => {
	if (type === 'large') return 'md:col-span-2 md:row-span-2';
	if (type === 'fullWidth') return 'md:col-span-4 md:row-span-2';
	return 'md:col-span-1 md:row-span-1';
};

export default function Gallery() {
	return (
		<section
			id="gallery"
			className="py-32 bg-[linear-gradient(135deg,#0B3D2E_0%,#17263A_55%,#0F172A_100%)]"
		>
			<div className="max-w-7xl mx-auto px-6">
				<div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
					<div>
						<div className="flex items-center gap-4 mb-4">
							<span className="h-px w-12 bg-brand-gold"></span>
							<h2 className="text-brand-gold font-bold tracking-[0.2em] uppercase text-sm">
								Visual Excellence
							</h2>
						</div>
						<h3 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
							The Swarna Standard
						</h3>
						<p className="text-gray-400 font-light max-w-xl">
							A glimpse into the immaculate infrastructure and pristine
							environments we curate for our discerning investors.
						</p>
					</div>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px]">
					{GALLERY_IMAGES.map((img, index) => (
						<motion.div
							key={index}
							initial={{ opacity: 0, scale: 0.95 }}
							whileInView={{ opacity: 1, scale: 1 }}
							viewport={{ once: true }}
							transition={{ duration: 0.6, delay: index * 0.1 }}
							className={`relative group overflow-hidden rounded-xl border border-transparent hover:border-brand-gold/60 transition-colors duration-500 ${getGridClass(
								img.type
							)}`}
						>
							<img
								src={img.src}
								alt={img.title}
								className="w-full h-full object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.03]"
							/>
							<div className="absolute inset-0 bg-linear-to-t from-[#111] via-black/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />

							{/* Overlay Content */}
							<div className="absolute inset-x-0 bottom-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 flex justify-between items-end">
								<h4 className="font-serif text-xl md:text-2xl font-bold text-white drop-shadow-lg tracking-wide">
									{img.title}
								</h4>
								<button className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-brand-gold text-white hover:text-brand-dark hover:scale-110 shadow-[0_0_15px_rgba(217,163,0,0.5)]">
									<Play className="w-5 h-5 ml-1" />
								</button>
							</div>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
