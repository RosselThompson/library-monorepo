import { PaginationMeta } from "../interfaces/pagination-meta.interface";

export const paginateData = <T>(
	items: T[],
	total: number,
	page: number,
	size: number
): PaginationMeta<T> => {
	return {
		items,
		page,
		size,
		itemCount: total,
		pageCount: Math.ceil(total / size),
		hasPreviousPage: page > 1,
		hasNextPage: page * size < total,
	};
};
