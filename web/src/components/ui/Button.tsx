interface ButtonProps {
	label: string;
	onClick?: () => void;
}

const Button = (props: ButtonProps) => {
	const { label, onClick } = props;

	return (
		<button
			className='block w-full text-center bg-slate-900 text-white px-1 py-2 rounded-lg hover:bg-slate-800 text-sm transition-colors shadow-sm cursor-pointer'
			onClick={onClick}
		>
			<span>{label}</span>
		</button>
	);
};

export default Button;
