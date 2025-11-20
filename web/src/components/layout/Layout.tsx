import { Link, Outlet, useLocation } from "react-router-dom";

export default function Layout() {
	const location = useLocation();

	return (
		<div className='min-h-screen bg-gradient-to-br from-slate-50 to-slate-100'>
			<nav className='bg-white shadow-sm border-b border-slate-200'>
				<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
					<div className='flex justify-between h-16'>
						<div className='flex items-center'>
							<Link to='/books' className='flex items-center space-x-3 group'>
								<span className='text-xl font-semibold text-slate-900'>
									Digital Library
								</span>
							</Link>
						</div>
					</div>
				</div>
			</nav>

			<main className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
				<div className='space-y-6'>
					<Outlet />
				</div>
			</main>
		</div>
	);
}
