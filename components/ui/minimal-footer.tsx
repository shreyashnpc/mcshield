import {
	FacebookIcon,
	GithubIcon,
	Grid2X2Plus,
	InstagramIcon,
	LinkedinIcon,
	TwitterIcon,
	YoutubeIcon,
	Shield,
} from 'lucide-react';

export function MinimalFooter() {
	const year = new Date().getFullYear();

	const company = [
		{
			title: 'About Us',
			href: '#',
		},
		{
			title: 'Careers',
			href: '#',
		},
		{
			title: 'Brand assets',
			href: '#',
		},
		{
			title: 'Privacy Policy',
			href: '#',
		},
		{
			title: 'Terms of Service',
			href: '#',
		},
	];

	const resources = [
		{
			title: 'Documentation',
			href: '#',
		},
		{
			title: 'Help Center',
			href: '#',
		},
		{
			title: 'Contact Support',
			href: '/contact',
		},
		{
			title: 'Community',
			href: '#',
		},
		{
			title: 'Security',
			href: '#',
		},
	];

	const socialLinks = [
		{
			icon: <TwitterIcon className="size-4" />,
			link: '#',
		},
		{
			icon: <GithubIcon className="size-4" />,
			link: '#',
		},
		{
			icon: <YoutubeIcon className="size-4" />,
			link: '#',
		},
		{
			icon: <LinkedinIcon className="size-4" />,
			link: '#',
		},
		{
			icon: <InstagramIcon className="size-4" />,
			link: '#',
		},
		{
			icon: <FacebookIcon className="size-4" />,
			link: '#',
		},
	];
	
	return (
		<footer className="relative bg-black">
			<div className="bg-[radial-gradient(35%_80%_at_30%_0%,rgba(99,102,241,0.1),transparent)] mx-auto max-w-4xl md:border-x border-primary/20">
				<div className="bg-primary/20 absolute inset-x-0 h-px w-full" />
				<div className="grid max-w-4xl grid-cols-6 gap-6 p-4">
					<div className="col-span-6 flex flex-col gap-5 md:col-span-4">
						<a href="#" className="w-max opacity-90">
							<div className="flex items-center space-x-2">
								<Shield className="size-8 text-primary" />
								<span className="text-xl font-bold text-white">MCShield</span>
							</div>
						</a>
						<p className="text-gray-300 max-w-sm font-mono text-sm text-balance">
							Advanced Minecraft server protection with enterprise-grade security, 
							real-time analytics, and global CDN performance.
						</p>
						<div className="flex gap-2">
							{socialLinks.map((item, i) => (
								<a
									key={i}
									className="hover:bg-primary/20 rounded-md border border-primary/30 p-1.5 text-primary hover:text-white transition-all duration-200"
									target="_blank"
									href={item.link}
								>
									{item.icon}
								</a>
							))}
						</div>
					</div>
					<div className="col-span-3 w-full md:col-span-1">
						<span className="text-primary mb-1 text-xs font-semibold">
							Resources
						</span>
						<div className="flex flex-col gap-1">
							{resources.map(({ href, title }, i) => (
								<a
									key={i}
									className={`w-max py-1 text-sm text-gray-300 duration-200 hover:text-primary hover:underline`}
									href={href}
								>
									{title}
								</a>
							))}
						</div>
					</div>
					<div className="col-span-3 w-full md:col-span-1">
						<span className="text-primary mb-1 text-xs font-semibold">Company</span>
						<div className="flex flex-col gap-1">
							{company.map(({ href, title }, i) => (
								<a
									key={i}
									className={`w-max py-1 text-sm text-gray-300 duration-200 hover:text-primary hover:underline`}
									href={href}
								>
									{title}
								</a>
							))}
						</div>
					</div>
				</div>
				<div className="bg-primary/20 absolute inset-x-0 h-px w-full" />
				<div className="flex max-w-4xl flex-col justify-between gap-2 pt-2 pb-5">
					<p className="text-gray-300 text-center font-thin">
						© <span className="text-primary font-semibold">MCShield</span>. All rights
						reserved {year}
					</p>
				</div>
			</div>
		</footer>
	);
}
