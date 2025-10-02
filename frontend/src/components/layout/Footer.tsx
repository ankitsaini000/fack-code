'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Instagram, Twitter, Facebook, Youtube, Plus, Minus, Mail, ArrowRight, Globe, Users, Star, Heart, Shield, Zap, Award, BookOpen } from 'lucide-react';

export function Footer() {
	const [isCreator, setIsCreator] = useState(false);
	const [openSection, setOpenSection] = useState<string | null>(null);
	const [isModalOpen, setIsModalOpen] = useState(false);
	
	useEffect(() => {
		// Check if the user is already a creator
		const checkCreatorStatus = () => {
			try {
				// Check if we're in the browser environment
				if (typeof window !== 'undefined') {
					// Check for creator status indicators
					const hasCreatorProfile = localStorage.getItem('creator_profile_exists') === 'true';
					const userRole = localStorage.getItem('userRole');
					const isLoggedIn = localStorage.getItem('token') !== null;
					
					// Set creator status if any condition is met
					setIsCreator(hasCreatorProfile || userRole === 'creator' || localStorage.getItem('just_published') === 'true');
					
					console.log('Creator status check:', { hasCreatorProfile, userRole, isCreator: hasCreatorProfile || userRole === 'creator' });
				}
			} catch (error) {
				console.error('Error checking creator status:', error);
			}
		};
		
		checkCreatorStatus();
	}, []);

	// Check for modal state via CSS class on body
	useEffect(() => {
		const checkModalState = () => {
			const hasModalClass = document.body.classList.contains('quote-request-modal-open') || 
								 document.body.classList.contains('custom-quote-modal-open') ||
								 document.body.classList.contains('order-detail-modal-open');
			setIsModalOpen(hasModalClass);
		};
		
		// Initial check
		checkModalState();
		
		// Watch for changes to the body class
		const observer = new MutationObserver(checkModalState);
		observer.observe(document.body, { 
			attributes: true, 
			attributeFilter: ['class'] 
		});
		
		return () => observer.disconnect();
	}, []);

	// Enhanced link groups with icons
	const usefulLinks = [
		{ href: '/', label: 'Home', description: 'Start your journey', icon: Globe },
		{ href: '/how-it-works', label: 'How it Works', description: 'Learn the process', icon: Users },
		{ href: '/find-creators', label: 'Find Creators', description: 'Discover talent', icon: Star },
		{ href: '/blog', label: 'Blog', description: 'Latest insights', icon: BookOpen },
		{ href: '/resources', label: 'Resources', description: 'Helpful guides', icon: Zap },
		{ href: '/success-stories', label: 'Success Stories', description: 'Real results', icon: Award },
	];

	const utilityPages = [
		{ href: '/terms-of-service', label: 'Terms of Service', description: 'Legal information', icon: Shield },
		{ href: '/privacy-policy', label: 'Privacy Policy', description: 'Data protection', icon: Shield },
		{ href: '/help-center', label: 'Help Center', description: 'Get support', icon: Heart },
		{ href: '/settings', label: 'Subscriptions', description: 'Manage plans', icon: Zap },
	];

	const miscellaneous = [
		{ href: '/contact-us', label: 'Contact Us', description: 'Get in touch', icon: Mail },
		{ href: '/case-studies', label: 'Case Studies', description: 'Success examples', icon: Award },
		{ href: '/collaboration-tips', label: 'Collaboration Tips', description: 'Best practices', icon: Users },
		{ href: '/resources', label: 'Brand Resources', description: 'Marketing tools', icon: Star },
	];

	const toggleSection = (sectionId: string) => {
		setOpenSection(openSection === sectionId ? null : sectionId);
	};

	// Hide footer when modal is open
	if (isModalOpen) return null;

	return (
		<footer className="bg-gradient-to-br from-gray-50 to-purple-50 border-t border-gray-200">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				{/* Desktop layout */}
				<div className="hidden lg:grid grid-cols-1 lg:grid-cols-4 gap-8">
					{/* Enhanced Brand section */}
					<div className="lg:col-span-1">
						<div className="flex items-center gap-3 mb-4">
							<div className="relative">
								<div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 shadow-sm hover:shadow-md transition-all duration-300">
									<span className="text-white font-bold text-sm">CM</span>
								</div>
								<div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-green-400 rounded-full border border-white"></div>
							</div>
							<div>
								<h3 className="text-lg font-bold text-gray-900">
									Creator Marketplace
								</h3>
								<p className="text-gray-600 text-xs font-medium">Connecting brands & creators</p>
							</div>
						</div>
						
						<p className="text-gray-600 text-xs mb-4 max-w-xs">
							Connect with top creators and influencers to boost your brand's reach and engagement.
						</p>
						
						<div className="flex flex-col gap-2">
							<Link 
								href="/find-creators" 
								className="inline-flex items-center justify-center gap-1.5 rounded-md bg-gradient-to-r from-purple-600 to-pink-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
							>
								Discover Creators
								<ArrowRight className="h-3 w-3" />
							</Link>
							<Link 
								href="/creator-dashboard" 
								className="inline-flex items-center justify-center rounded-md border border-purple-200 bg-white px-3 py-1.5 text-xs font-medium text-purple-600 hover:bg-purple-50 hover:border-purple-300 transition-all duration-300"
							>
								Become a Creator
							</Link>
						</div>
					</div>

					{/* Enhanced Useful Links */}
					<div>
						<h4 className="text-gray-900 font-semibold text-sm mb-3 flex items-center gap-2">
							<div className="h-0.5 w-4 bg-purple-500 rounded-full"></div>
							<span className="text-purple-600 text-xs">Useful Links</span>
						</h4>
						<ul className="space-y-2">
							{usefulLinks.map((link) => (
								<li key={link.href}>
									<Link 
										href={link.href} 
										className="group flex items-start gap-2 p-1.5 rounded-md hover:bg-white/70 transition-all duration-300"
									>
										<div className="p-1.5 rounded-md bg-purple-100 group-hover:bg-purple-200 transition-colors duration-300">
											<link.icon className="h-3 w-3 text-purple-600" />
										</div>
										<div className="flex-1">
											<div className="text-gray-900 font-medium text-xs group-hover:text-purple-700 transition-colors duration-300 mb-0.5">
												{link.label}
											</div>
											<div className="text-gray-600 text-xs group-hover:text-gray-700 transition-colors duration-300">
												{link.description}
											</div>
										</div>
									</Link>
								</li>
							))}
						</ul>
					</div>

					{/* Enhanced Utility Pages */}
					<div>
						<h4 className="text-gray-900 font-semibold text-sm mb-3 flex items-center gap-2">
							<div className="h-0.5 w-4 bg-blue-500 rounded-full"></div>
							<span className="text-blue-600 text-xs">Utility Pages</span>
						</h4>
						<ul className="space-y-2">
							{utilityPages.map((link) => (
								<li key={link.href}>
									<Link 
										href={link.href} 
										className="group flex items-start gap-2 p-1.5 rounded-md hover:bg-white/70 transition-all duration-300"
									>
										<div className="p-1.5 rounded-md bg-blue-100 group-hover:bg-blue-200 transition-colors duration-300">
											<link.icon className="h-3 w-3 text-blue-600" />
										</div>
										<div className="flex-1">
											<div className="text-gray-900 font-medium text-xs group-hover:text-blue-700 transition-colors duration-300 mb-0.5">
												{link.label}
											</div>
											<div className="text-gray-600 text-xs group-hover:text-gray-700 transition-colors duration-300">
												{link.description}
											</div>
										</div>
									</Link>
								</li>
							))}
						</ul>
					</div>

					{/* Enhanced Miscellaneous */}
					<div>
						<h4 className="text-gray-900 font-semibold text-sm mb-3 flex items-center gap-2">
							<div className="h-0.5 w-4 bg-green-500 rounded-full"></div>
							<span className="text-green-600 text-xs">Miscellaneous</span>
						</h4>
						<ul className="space-y-2">
							{miscellaneous.map((link) => (
								<li key={link.href}>
									<Link 
										href={link.href} 
										className="group flex items-start gap-2 p-1.5 rounded-md hover:bg-white/70 transition-all duration-300"
									>
										<div className="p-1.5 rounded-md bg-green-100 group-hover:bg-green-200 transition-colors duration-300">
											<link.icon className="h-3 w-3 text-green-600" />
										</div>
										<div className="flex-1">
											<div className="text-gray-900 font-medium text-xs group-hover:text-green-700 transition-colors duration-300 mb-0.5">
												{link.label}
											</div>
											<div className="text-gray-600 text-xs group-hover:text-gray-700 transition-colors duration-300">
												{link.description}
											</div>
										</div>
									</Link>
								</li>
							))}
						</ul>
					</div>
				</div>

				{/* Enhanced Mobile layout */}
				<div className="lg:hidden">
					{/* Enhanced Mobile Header */}
					<div className="text-center mb-6">
						<div className="flex justify-center mb-3">
							<div className="relative">
								<div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 shadow-sm">
									<span className="text-white font-bold text-lg">CM</span>
								</div>
								<div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-green-400 rounded-full border border-white"></div>
							</div>
						</div>
						<h3 className="text-lg font-bold text-gray-900 mb-2">
							Creator Marketplace
						</h3>
						<p className="text-gray-600 text-xs mb-4 px-3 max-w-sm mx-auto">
							Connect with top creators and influencers to boost your brand's reach and engagement.
						</p>
						
						<div className="flex flex-col gap-2 justify-center px-3">
							<Link 
								href="/find-creators" 
								className="inline-flex items-center justify-center gap-1.5 rounded-md bg-gradient-to-r from-purple-600 to-pink-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
							>
								Discover Creators
								<ArrowRight className="h-3 w-3" />
							</Link>
							<Link 
								href="/creator-dashboard" 
								className="inline-flex items-center justify-center rounded-md border border-purple-200 bg-white px-3 py-1.5 text-xs font-medium text-purple-600 hover:bg-purple-50 hover:border-purple-300 transition-all duration-300"
							>
								Become a Creator
							</Link>
						</div>
					</div>

					{/* Enhanced Mobile Accordion */}
					<div className="space-y-3 px-3">
						{[
							{ id: 'useful', title: 'Useful Links', items: usefulLinks, color: 'bg-purple-500' },
							{ id: 'utility', title: 'Utility Pages', items: utilityPages, color: 'bg-blue-500' },
							{ id: 'misc', title: 'Miscellaneous', items: miscellaneous, color: 'bg-green-500' },
						].map(section => (
							<div key={section.id} className="rounded-lg bg-white border border-gray-200 shadow-sm overflow-hidden">
								<button
									onClick={() => toggleSection(section.id)}
									className="flex w-full items-center justify-between px-3 py-3 text-left text-gray-900 hover:bg-gray-50 transition-colors duration-300"
								>
									<div className="flex items-center gap-2">
										<div className={`h-0.5 w-4 ${section.color} rounded-full`}></div>
										<span className="font-semibold text-sm">{section.title}</span>
									</div>
									<div className="flex items-center gap-2">
										<span className="text-xs text-purple-600 bg-purple-100 px-2 py-0.5 rounded-full font-medium">
											{section.items.length}
										</span>
										{openSection === section.id ? (
											<Minus className="h-4 w-4 text-purple-600" />
										) : (
											<Plus className="h-4 w-4 text-purple-600" />
										)}
									</div>
								</button>
								<div 
									className={`overflow-hidden transition-all duration-300 ${
										openSection === section.id ? 'max-h-80' : 'max-h-0'
									}`}
								>
									<div className="px-3 pb-3 space-y-1.5">
										{section.items.map((link) => (
											<Link 
												key={link.href} 
												href={link.href} 
												className="group flex items-start gap-2 p-2 rounded-md hover:bg-gray-50 transition-colors duration-300"
											>
												<div className="p-1.5 rounded-md bg-purple-100 group-hover:bg-purple-200 transition-colors duration-300">
													<link.icon className="h-3 w-3 text-purple-600" />
												</div>
												<div className="flex-1">
													<div className="text-gray-900 font-medium text-xs group-hover:text-purple-700 transition-colors duration-300 mb-0.5">
														{link.label}
													</div>
													<div className="text-gray-600 text-xs group-hover:text-gray-700 transition-colors duration-300">
														{link.description}
													</div>
												</div>
											</Link>
										))}
									</div>
								</div>
							</div>
						))}
					</div>
				</div>

				{/* Enhanced Bottom bar */}
				<div className="mt-8 pt-4 border-t border-gray-200">
					<div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
						<div className="flex flex-col sm:flex-row sm:items-center gap-3 text-xs">
							<Link 
								href="/privacy-policy" 
								className="text-gray-600 hover:text-purple-600 transition-colors duration-300 hover:underline font-medium"
							>
								Privacy Policy
							</Link>
							<span className="hidden sm:inline-block text-gray-400">•</span>
							<Link 
								href="/terms-of-service" 
								className="text-gray-600 hover:text-purple-600 transition-colors duration-300 hover:underline font-medium"
							>
								Terms & Conditions
							</Link>
						</div>
						<p className="text-gray-600 text-xs text-center lg:text-left font-medium">
							© {new Date().getFullYear()} Creator Marketplace. All rights reserved.
						</p>
						{/* Enhanced social media icons */}
						<div className="flex justify-center lg:justify-end space-x-2">
							{[
								{ icon: Instagram, href: "https://instagram.com", label: "Instagram", color: "bg-gradient-to-r from-pink-500 to-purple-500" },
								{ icon: Twitter, href: "https://twitter.com", label: "Twitter", color: "bg-gradient-to-r from-blue-400 to-blue-600" },
								{ icon: Facebook, href: "https://facebook.com", label: "Facebook", color: "bg-gradient-to-r from-blue-600 to-blue-800" },
								{ icon: Youtube, href: "https://youtube.com", label: "YouTube", color: "bg-gradient-to-r from-red-500 to-red-700" },
							].map((social) => (
								<Link 
									key={social.label}
									href={social.href} 
									className={`p-1.5 rounded-md ${social.color} text-white hover:shadow-sm transition-all duration-300 hover:scale-105`}
									aria-label={social.label}
								>
									<social.icon size={14} />
								</Link>
							))}
						</div>
					</div>
				</div>
			</div>
		</footer>
	);
}
