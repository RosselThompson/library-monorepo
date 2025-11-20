import { ChevronLeft, ChevronRight } from "lucide-react";
import { TABLE_PAGE_SIZES } from "../../commons/constants/table";

interface TablePaginationProps {
	itemsPerPage: number;
	currentPage: number;
	totalPages: number;
	totalData: number;
	handleItemsPerPageChange: (size: number) => void;
	handlePageChange: (page: number) => void;
	startIndex: number;
	endIndex: number;
}

const TablePagination = (props: TablePaginationProps) => {
	const {
		itemsPerPage,
		currentPage,
		totalPages,
		handleItemsPerPageChange,
		handlePageChange,
		startIndex,
		endIndex,
		totalData,
	} = props;
	return (
		<div className='bg-white rounded-2xl shadow-sm border border-slate-200 p-6'>
			<div className='flex flex-col sm:flex-row items-center justify-between gap-4'>
				<div className='flex items-center space-x-4'>
					<span className='text-sm text-slate-600'>Items per page:</span>
					<select
						value={itemsPerPage}
						onChange={(e) => handleItemsPerPageChange(Number(e.target.value))}
						className='px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none transition-all bg-white text-sm'
					>
						{TABLE_PAGE_SIZES.map((size) => (
							<option key={`option-${size}`} value={size}>
								{size}
							</option>
						))}
					</select>
				</div>

				<div className='text-sm text-slate-600'>
					Showing {startIndex + 1}-{Math.min(endIndex, totalData)} of{" "}
					{totalData} books
				</div>

				<div className='flex items-center space-x-2'>
					<button
						onClick={() => handlePageChange(currentPage - 1)}
						disabled={currentPage === 1}
						className='p-2 rounded-lg border border-slate-300 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer'
					>
						<ChevronLeft className='w-5 h-5 text-slate-600' />
					</button>

					<div className='flex items-center space-x-1'>
						{Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
							if (
								page === 1 ||
								page === totalPages ||
								(page >= currentPage - 1 && page <= currentPage + 1)
							) {
								return (
									<button
										key={page}
										onClick={() => handlePageChange(page)}
										className={`min-w-[40px] h-10 rounded-lg font-medium transition-colors cursor-pointer ${
											currentPage === page
												? "bg-slate-900 text-white"
												: "bg-white border border-slate-300 text-slate-700 hover:bg-slate-50"
										}`}
									>
										{page}
									</button>
								);
							} else if (page === currentPage - 2 || page === currentPage + 2) {
								return (
									<span key={page} className='px-2 text-slate-400'>
										...
									</span>
								);
							}
							return null;
						})}
					</div>

					<button
						onClick={() => handlePageChange(currentPage + 1)}
						disabled={currentPage === totalPages}
						className='p-2 rounded-lg border border-slate-300 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer'
					>
						<ChevronRight className='w-5 h-5 text-slate-600' />
					</button>
				</div>
			</div>
		</div>
	);
};

export default TablePagination;
