import { useState } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useBookPage } from "../hooks/useBookPage";
import { useBookDetail } from "../hooks/useBookDetail";
import ErrorMessage from "../components/feedback/ErrorMessage";
import Loader from "../components/ui/Loader";
import PageRenderer from "../components/PageRenderer";
import { FORMAT_OPTIONS } from "../commons/constants/format";

const BookReaderPage = () => {
	const navigate = useNavigate();
	const { id: idParam, pageNumber: pageNumberParam } = useParams();
	const id = idParam ? Number(idParam) : 0;
	const pageNumber = pageNumberParam ? Number(pageNumberParam) : 1;

	const [selectedFormat, setSelectedFormat] = useState<string>(
		localStorage.getItem("selectedFormat") || "txt"
	);

	const {
		data: bookData,
		loading: bookLoading,
		error: bookError,
	} = useBookDetail(id);
	const { data, loading, error } = useBookPage(id, pageNumber, selectedFormat);

	const handlePageChange = (action: "increase" | "decrease") => {
		const nextPage = action === "increase" ? pageNumber + 1 : pageNumber - 1;
		navigate(`/book/${id}/page/${nextPage}`);
	};

	const handleFormatChange = (value: string) => {
		setSelectedFormat(value);
		localStorage.setItem("selectedFormat", value);
	};

	if (error || bookError)
		return <ErrorMessage message={`${error?.message} ${bookError?.message}`} />;

	return (
		<div className='space-y-6'>
			<Link
				to={`/book/${id}`}
				className='inline-flex items-center space-x-2 text-slate-600 hover:text-slate-900 transition-colors'
			>
				<ArrowLeft className='w-4 h-4' />
				<span>Back to Details</span>
			</Link>

			<div className='bg-white rounded-2xl  border border-slate-200 p-4'>
				<div className='flex items-center justify-between flex-wrap gap-4'>
					<div className='flex flex-col sm:flex-row items-center gap-4'>
						<p className='text-sm text-slate-600'>Text Format:</p>
						<select
							value={selectedFormat}
							onChange={(e) => handleFormatChange(e.target.value)}
							className='px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none transition-all bg-white text-sm'
						>
							{FORMAT_OPTIONS.map((opt) => (
								<option key={`option-${opt}`} value={opt}>
									{opt}
								</option>
							))}
						</select>
					</div>

					<div className='flex items-center space-x-2'>
						<span className='text-md text-slate-600 font-medium'>
							{bookData?.title}
						</span>
					</div>

					<div className='flex items-center space-x-2 bg-slate-50 rounded-lg p-1'>
						<button
							disabled={pageNumber === 1}
							onClick={() => handlePageChange("decrease")}
							className='p-2 hover:bg-white rounded-md transition-colors'
							title='Previous Page'
						>
							<ChevronLeft className='w-4 h-4 text-slate-600' />
						</button>

						<div className='flex items-center space-x-2 px-3'>
							<span className='text-sm font-medium text-slate-900'>
								{pageNumber}
							</span>
						</div>

						<button
							disabled={pageNumber === bookData?.total_pages}
							onClick={() => handlePageChange("increase")}
							className='p-2 hover:bg-white rounded-md transition-colors'
							title='Previous Page'
						>
							<ChevronRight className='w-4 h-4 text-slate-600' />
						</button>
					</div>
				</div>
			</div>

			<div className='bg-white rounded-2xl border border-slate-200 p-12'>
				{loading || bookLoading ? (
					<div className='text-center text-slate-500'>
						<Loader />
					</div>
				) : (
					<PageRenderer content={data || ""} format={selectedFormat} />
				)}
			</div>
		</div>
	);
};

export default BookReaderPage;
