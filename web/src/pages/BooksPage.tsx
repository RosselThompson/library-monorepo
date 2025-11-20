import { Link } from "react-router-dom";
import { useBookList } from "../hooks/useBookList";
import { Book } from "../commons/interfaces/book";
import { Column } from "../commons/interfaces/table";
import ErrorMessage from "../components/feedback/ErrorMessage";
import Table from "../components/table/Table";
import { useState } from "react";

export default function BooksPage() {
	const [itemsPerPage, setItemsPerPage] = useState<number>(2);
	const [currentPage, setCurrentPage] = useState<number>(1);
	const { data, loading, error } = useBookList(currentPage, itemsPerPage);

	const columns: Column<Book>[] = [
		{ key: "id", label: "ID" },
		{ key: "title", label: "Title" },
		{ key: "author", label: "Author" },
		{ key: "total_pages", label: "Total Pages" },
		{
			label: "Actions",
			render: (row) => (
				<Link
					to={`/book/${row.id}`}
					className='block space-x-1 text-slate-600 hover:text-slate-900 font-medium transition-colors'
				>
					View
				</Link>
			),
		},
	];

	if (error) return <ErrorMessage message={error.message} />;

	return (
		<>
			<div className='bg-white rounded-2xl shadow-sm border border-slate-200 p-8'>
				<div className='flex items-center justify-between mb-4'>
					<div>
						<h1 className='text-3xl font-bold text-slate-900'>
							Library Collection
						</h1>
						<p className='text-slate-600 mt-2'>
							Explore our curated collection of {data?.itemCount || 0} books
						</p>
					</div>
				</div>
			</div>
			<Table
				isLoading={loading}
				columns={columns}
				data={data?.items || []}
				itemsPerPage={itemsPerPage}
				currentPage={currentPage}
				totalPages={data?.pageCount || 1}
				handleItemsPerPageChange={setItemsPerPage}
				handlePageChange={setCurrentPage}
			/>
		</>
	);
}
