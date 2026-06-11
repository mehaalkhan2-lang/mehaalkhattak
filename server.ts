import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;

// Helper to find video files recursively in the workspace
function findVideoFiles(dir: string): string[] {
  let results: string[] = [];
  try {
    const list = fs.readdirSync(dir);
    list.forEach((file) => {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      if (stat && stat.isDirectory()) {
        if (file !== "node_modules" && file !== ".git" && file !== "dist") {
          results = results.concat(findVideoFiles(filePath));
        }
      } else {
        const ext = path.extname(filePath).toLowerCase();
        if (ext === ".mp4" || ext === ".mov" || ext === ".webm") {
          results.push(filePath);
        }
      }
    });
  } catch (e) {
    console.error("Error reading directory", dir, e);
  }
  return results;
}

// Search for any video file on startup
const workspaceRoot = process.cwd();
const foundVideos = findVideoFiles(workspaceRoot);
console.log("Found video files in workspace:", foundVideos);

const activeVideoFile = foundVideos.length > 0 ? foundVideos[0] : null;
if (activeVideoFile) {
  console.log(`Serving active video file: ${activeVideoFile}`);
} else {
  console.log("No video files found in workspace. Using fallback background path.");
}

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", videosCount: foundVideos.length, activeVideo: activeVideoFile ? path.basename(activeVideoFile) : null });
});

// Diagnostic helper to list all files in workspace to locate any uploaded videos
app.get("/api/debug-files", (req, res) => {
  function getAllFiles(dir: string): string[] {
    let results: string[] = [];
    const list = fs.readdirSync(dir);
    list.forEach((file) => {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      if (stat && stat.isDirectory()) {
        if (file !== "node_modules" && file !== ".git" && file !== "dist" && file !== ".npm") {
          results = results.concat(getAllFiles(filePath));
        }
      } else {
        results.push(filePath);
      }
    });
    return results;
  }
  try {
    const files = getAllFiles(process.cwd());
    res.json({ success: true, root: process.cwd(), files: files.map(f => path.relative(process.cwd(), f)) });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Route to serve the actual video file dynamically
app.get("/api/video", (req, res) => {
  if (activeVideoFile && fs.existsSync(activeVideoFile)) {
    const stat = fs.statSync(activeVideoFile);
    const fileSize = stat.size;
    const range = req.headers.range;

    const ext = path.extname(activeVideoFile).toLowerCase();
    let contentType = "video/mp4";
    if (ext === ".mov") contentType = "video/quicktime";
    if (ext === ".webm") contentType = "video/webm";

    if (range) {
      const parts = range.replace(/bytes=/, "").split("-");
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;

      if (start >= fileSize) {
        res.status(416).send("Requested range not satisfiable\n" + start + " >= " + fileSize);
        return;
      }

      const chunksize = (end - start) + 1;
      const file = fs.createReadStream(activeVideoFile, { start, end });
      const head = {
        "Content-Range": `bytes ${start}-${end}/${fileSize}`,
        "Accept-Ranges": "bytes",
        "Content-Length": chunksize,
        "Content-Type": contentType,
      };

      res.writeHead(206, head);
      file.pipe(res);
    } else {
      const head = {
        "Content-Length": fileSize,
        "Content-Type": contentType,
      };
      res.writeHead(200, head);
      fs.createReadStream(activeVideoFile).pipe(res);
    }
  } else {
    // If no video is present, we will serve a 404 or a mock 404 response.
    // The client can use a fallback.
    res.status(404).send("No video file available");
  }
});

// Serve static assets or use Vite middleware
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

setupVite().catch((err) => {
  console.error("Failed to start server:", err);
});
