import { EOL } from "node:os"
import { expect, spyOn, test } from "bun:test"
import { UI } from "../../src/run/ui"

test("empty separates every block and collapses consecutive blank lines", () => {
  const written: string[] = []
  const write = spyOn(process.stderr, "write").mockImplementation((chunk) => {
    written.push(String(chunk))
    return true
  })
  try {
    UI.println("first")
    UI.empty()
    UI.empty()
    UI.println("second")
    UI.empty()
    UI.println("third")
  } finally {
    write.mockRestore()
  }
  expect(written.join("")).toBe(["first", UI.Style.TEXT_NORMAL, "second", UI.Style.TEXT_NORMAL, "third", ""].join(EOL))
})
