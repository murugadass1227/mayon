import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { StoryEditor } from "@/app/admin/map-academy/story/StoryEditor";
import { saveStory } from "@/lib/academy/actions";
import { defaults, storySchema } from "@/lib/academy/story";

vi.mock("@/lib/academy/actions", () => ({ saveStory: vi.fn() }));

const revision = "48104e14-d102-4bb7-84cf-d44128c92bef";
const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));

afterEach(() => {
  vi.resetAllMocks();
  vi.unstubAllGlobals();
});

describe("MAP Academy story editor", () => {
  it("moves a chapter with its edits, previews the saved draft and asks before publishing", async () => {
    vi.mocked(saveStory).mockResolvedValue({ revision });
    render(<StoryEditor draft={null} published={null} archived={null} />);

    fireEvent.change(screen.getByLabelText("Heading"), { target: { value: "A new heading" } });
    click("Move down");
    click("Save & preview");
    const preview = await screen.findByTitle("MAP Academy saved draft");
    expect(preview).toHaveAttribute("src", "/map-academy?storyPreview=" + revision);
    const [input, publish] = vi.mocked(saveStory).mock.calls[0]!;
    expect(publish).toBe(false);
    const saved = storySchema.parse(input);
    expect(saved.scenes[1]).toMatchObject({ title: "A new heading", slug: "home", start: 0.2, end: 0.4 });
    expect(preview).toHaveStyle({ width: "1440px" });
    click("Mobile");
    expect(screen.getByTitle("MAP Academy saved draft")).toHaveStyle({ width: "390px" });
    click("Close preview");
    click("Publish");
    expect(saveStory).toHaveBeenCalledTimes(1);
    click("Publish changes");
    await screen.findByText("Story published");
    expect(saveStory).toHaveBeenLastCalledWith(saved, true);
  });

  it("restores the previous settings locally and reports failed draft saves", async () => {
    vi.mocked(saveStory).mockResolvedValue({ error: "Database unavailable" });
    const archived = { ...defaults, enabled: false };
    render(<StoryEditor draft={defaults} published={defaults} archived={archived} />);
    click("Restore previous version");
    click("Restore");
    expect(screen.getByLabelText("Enable story")).not.toBeChecked();
    expect(saveStory).not.toHaveBeenCalled();
    click("Save draft");
    expect(await screen.findByRole("alert")).toHaveTextContent("Database unavailable");
    expect(saveStory).toHaveBeenCalledWith(archived, false);
  });

  it("keeps an accepted file when a replacement fails and blocks invalid copy", async () => {
    vi.mocked(saveStory).mockResolvedValue({ revision });
    const upload = vi.fn()
      .mockResolvedValueOnce(Response.json({ id: revision }, { status: 201 }))
      .mockResolvedValueOnce(Response.json({ error: "File invalid" }, { status: 400 }));
    vi.stubGlobal("fetch", upload);
    render(<StoryEditor draft={null} published={defaults} archived={null} />);
    const replace = () => fireEvent.change(screen.getByLabelText("Environment"), {
      target: { files: [new File(["test"], "room.glb")] },
    });
    replace();
    await screen.findByText("Remove custom environment");
    const [endpoint, request] = upload.mock.calls[0]!;
    expect(endpoint).toBe("/api/admin/academy-assets");
    expect(request.body.get("kind")).toBe("model");
    replace();
    expect(await screen.findByRole("alert")).toHaveTextContent("File invalid");
    fireEvent.change(screen.getByLabelText("Heading"), { target: { value: "<script>" } });
    click("Save draft");
    expect(saveStory).not.toHaveBeenCalled();
    fireEvent.change(screen.getByLabelText("Heading"), { target: { value: "The Dream" } });
    click("Save draft");
    await screen.findByText("Draft saved");
    expect(storySchema.parse(vi.mocked(saveStory).mock.calls[0]![0]).scenes[0]?.model).toBe(revision);
  });
});
