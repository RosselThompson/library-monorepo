
import { PageFormatEnum } from "../../enum/page-format.enum";
import { HtmlRenderer, PlainTextRenderer } from "./renderers";

export class RendererFactory {
	get(format?: string) {
		const fmt = format?.toLocaleLowerCase();
		if (fmt === PageFormatEnum.HTML) return new HtmlRenderer();
		if (fmt === PageFormatEnum.TXT) return new PlainTextRenderer();

		throw new Error("Unsupported format");
	}
}
