interface PageRendererProps {
	content: string;
	format: string;
}
const PageRenderer = (props: PageRendererProps) => {
	const { content, format } = props;

	if (format === "html") {
		return <div dangerouslySetInnerHTML={{ __html: content }} />;
	}
	return (
		<pre
			style={{
				whiteSpace: "pre-wrap",
				wordBreak: "break-word",
				lineHeight: 1.6,
			}}
		>
			{content}
		</pre>
	);
};

export default PageRenderer;
