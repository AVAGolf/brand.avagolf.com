import { describe, expect, it } from "vitest";
import { ORG_ID, organization } from "./schema";

// avagolf.com, /news/ and /docs/ describe the same company under this @id with
// this logo. Search engines merge nodes that share an @id, so the brand site
// has to give the same answer.
describe("organization()", () => {
	it("uses the shared @id and the shared raster logo", () => {
		const org = organization();
		expect(org["@id"]).toBe("https://avagolf.com/#organization");
		expect(ORG_ID).toBe(org["@id"]);
		expect(org.logo).toEqual({
			"@type": "ImageObject",
			url: "https://avagolf.com/apple-touch-icon.png",
			width: 180,
			height: 180,
		});
	});
});
