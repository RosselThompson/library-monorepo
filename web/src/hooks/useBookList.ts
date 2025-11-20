import { useState, useEffect } from "react";
import { libraryApi } from "../services/libraryApi";
import { BookListResponse } from "../commons/interfaces/bookListResponse";
import {
	DEFAULT_TABLE_PAGE_NUMBER,
	DEFAULT_TABLE_PAGE_SIZE,
} from "..//commons/constants/table";

export function useBookList(
	page: number = DEFAULT_TABLE_PAGE_NUMBER,
	size: number = DEFAULT_TABLE_PAGE_SIZE
) {
	const [data, setData] = useState<BookListResponse | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<Error | null>(null);

	useEffect(() => {
		let active = true;
		setLoading(true);
		setError(null);

		libraryApi
			.getBooks(page, size)
			.then((books) => {
				if (active) setData(books);
			})
			.catch((err) => {
				if (active) setError(err);
			})
			.finally(() => {
				if (active) setLoading(false);
			});

		return () => {
			active = false;
		};
	}, [page, size]);

	return { data, loading, error };
}
