// Render one page of a PDF to PNG with macOS PDFKit (no third-party code).
// Usage: swift tools/kakomon/render_page.swift <in.pdf> <page 1-based> <out.png> [scale=2]
import AppKit
import PDFKit

let args = CommandLine.arguments
guard args.count >= 4, let doc = PDFDocument(url: URL(fileURLWithPath: args[1])),
      let pageNo = Int(args[2]), let page = doc.page(at: pageNo - 1) else {
  FileHandle.standardError.write("usage: render_page.swift in.pdf page out.png [scale]\n".data(using: .utf8)!)
  exit(1)
}
let scale = args.count >= 5 ? (Double(args[4]) ?? 2) : 2
let box = page.bounds(for: .mediaBox)
let w = Int(box.width * scale), h = Int(box.height * scale)
let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: w, pixelsHigh: h, bitsPerSample: 8,
                           samplesPerPixel: 4, hasAlpha: true, isPlanar: false,
                           colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
NSGraphicsContext.saveGraphicsState()
let ctx = NSGraphicsContext(bitmapImageRep: rep)!
NSGraphicsContext.current = ctx
let cg = ctx.cgContext
cg.setFillColor(NSColor.white.cgColor)
cg.fill(CGRect(x: 0, y: 0, width: w, height: h))
cg.scaleBy(x: CGFloat(scale), y: CGFloat(scale))
page.draw(with: .mediaBox, to: cg)
NSGraphicsContext.restoreGraphicsState()
try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: args[3]))
print("\(args[3]) \(w)x\(h)")
