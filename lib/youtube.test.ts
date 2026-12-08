import { test } from "node:test";
import assert from "node:assert/strict";
import { youtubeId } from "./youtube.ts";

test("a YouTube id comes out of every link form an editor might paste", () => {
  for (const v of ["xDeVDxN8j8E", "https://www.youtube.com/watch?v=xDeVDxN8j8E", "https://youtube.com/watch?si=abc&v=xDeVDxN8j8E&t=30s", "https://youtu.be/xDeVDxN8j8E?si=abc", "https://www.youtube.com/shorts/xDeVDxN8j8E", "https://m.youtube.com/embed/xDeVDxN8j8E", " https://www.youtube.com/live/xDeVDxN8j8E "])
    assert.equal(youtubeId(v), "xDeVDxN8j8E", v);
  for (const v of [undefined, "", "https://vimeo.com/123", "not a link"]) assert.equal(youtubeId(v), undefined);
});
