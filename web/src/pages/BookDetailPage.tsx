import { ArrowLeft, BookMarked, User } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useBookDetail } from "../hooks/useBookDetail";
import ErrorMessage from "../components/feedback/ErrorMessage";
import Loader from "../components/ui/Loader";

const BookDetailPage = () => {
	const { id } = useParams();
	const { data, loading, error } = useBookDetail(id ? Number(id) : 0);

	if (error) return <ErrorMessage message={error.message} />;
	return (
		<div className='space-y-6'>
			<Link
				to='/books'
				className='inline-flex items-center space-x-2 text-slate-600 hover:text-slate-900 transition-colors'
			>
				<ArrowLeft className='w-4 h-4' />
				<span>Back to Library</span>
			</Link>

			<div className='bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden'>
				{loading ? (
					<div className='p-8 text-center text-slate-500'>
						<Loader />
					</div>
				) : (
					<div className='p-6'>
						<div>
							<h1 className='text-4xl font-bold text-slate-900 mb-2'>
								{data?.title}
							</h1>
							<div className='flex items-center space-x-2 text-slate-600'>
								<User className='w-5 h-5' />
								<span className='text-lg'>by {data?.author}</span>
							</div>
						</div>
						<div className="mt-2">
							<span className='inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-slate-100 text-slate-700'>
								{data?.total_pages} pages
							</span>
						</div>
						<div className='mt-8'>
							<h2 className='text-xl font-semibold text-slate-900 mb-3'>
								About this book
							</h2>
							<p className='text-slate-700 leading-relaxed'>
								{data?.description}
							</p>
						</div>
						<div className='mt-16 flex justify-center'>
							<Link
								to={`/book/${data?.id}/page/1`}
								className='block w-[40%] text-center bg-slate-900 text-white py-3 rounded-lg hover:bg-slate-800 transition-colors font-medium shadow-sm'
							>
								<div className='flex items-center justify-center space-x-2'>
									<BookMarked className='w-5 h-5' />
									<span>Read Book Online</span>
								</div>
							</Link>
						</div>
					</div>
				)}
			</div>
		</div>
	);
};

export default BookDetailPage;
