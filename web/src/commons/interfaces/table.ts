type CellRenderer<T> = (row: T) => React.ReactNode;

export interface Column<T> {
	key?: keyof T;
	label: string;
	render?: CellRenderer<T>;
}