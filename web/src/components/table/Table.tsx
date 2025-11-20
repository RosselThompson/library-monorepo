import { ChevronLeft, ChevronRight } from "lucide-react";
import { Column } from "../../commons/interfaces/table";
import Loader from "../ui/Loader";
import { TABLE_PAGE_SIZES } from "../../commons/constants/table";
import TablePagination from "./TablePagination";

interface TableProps<T> {
	isLoading: boolean;
	columns: Column<T>[];
	data: T[];
	itemsPerPage: number;
	currentPage: number;
	totalPages: number;
	handleItemsPerPageChange: (size: number) => void;
	handlePageChange: (page: number) => void;
}

const Table = <T extends object>(props: TableProps<T>) => {
	const {
		isLoading,
		columns,
		data,
		itemsPerPage,
		currentPage,
		totalPages,
		handleItemsPerPageChange,
		handlePageChange,
	} = props;

	const startIndex = (currentPage - 1) * itemsPerPage;
	const endIndex = startIndex + itemsPerPage;

	return (
		<>
			<div className='bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden'>
				<div className='overflow-x-auto'>
					<table className='w-full'>
						<thead className='bg-slate-50 border-b border-slate-200'>
							<tr>
								{columns.map((column, i) => (
									<th
										key={`column-${i}`}
										className='px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider'
									>
										{column.label}
									</th>
								))}
							</tr>
						</thead>

						<tbody className='divide-y divide-slate-200'>
							{isLoading ? (
								<tr>
									<td colSpan={columns.length} className='text-center p-12'>
										<Loader />
									</td>
								</tr>
							) : (
								data.map((row, i) => (
									<tr
										key={`row-${i}`}
										className='hover:bg-slate-50 transition-colors group'
									>
										{columns.map((col, index) => (
											<td key={`row-cell-${index}`} className='px-6 py-4'>
												<span className='flex items-center space-x-2 text-slate-700'>
													{col.render
														? col.render(row)
														: col.key
														? String(row[col.key])
														: null}
												</span>
											</td>
										))}
									</tr>
								))
							)}
						</tbody>
					</table>
				</div>
			</div>
			<TablePagination
				itemsPerPage={itemsPerPage}
				currentPage={currentPage}
				totalPages={totalPages}
				totalData={data.length}
				handleItemsPerPageChange={handleItemsPerPageChange}
				handlePageChange={handlePageChange}
				startIndex={startIndex}
				endIndex={endIndex}
			/>
		</>
	);
};

export default Table;
