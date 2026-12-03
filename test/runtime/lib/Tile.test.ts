import { describe, it, expect } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Tile } from "../../../src/Tile";

function getImgTag(props: Parameters<typeof Tile>[0]) {
    const container = renderToStaticMarkup(createElement(Tile, props));

    return /<img[^>]*>/.exec(container)?.[0];
}

describe("Tile image alt", () => {
    it("renders a decorative image (empty alt) when imageAlt is not provided", () => {
        const img = getImgTag({ "title": "Mairie", "imageUrl": "/city-hall.png" });

        expect(img).toMatch(/\salt=""/);
    });

    it("keeps the provided imageAlt", () => {
        const img = getImgTag({
            "title": "Mairie",
            "imageUrl": "/city-hall.png",
            "imageAlt": "Façade de la mairie"
        });

        expect(img).toMatch(/\salt="Façade de la mairie"/);
    });
});
