import { readFileSync } from "fs";
import path from "path";
import index from "./index.html";

const pyodideDir = path.join(import.meta.dir, "../node_modules/pyodide");

export const routes = {
  // Serve pyodide files
  "/pyodide/*": async (req: any) => {
    const filePath = req.url.split("/pyodide/")[1];
    const fullPath = path.join(pyodideDir, filePath);
    
    try {
      const file = readFileSync(fullPath);
      const contentType = filePath.endsWith(".wasm") 
        ? "application/wasm" 
        : filePath.endsWith(".zip") 
        ? "application/zip" 
        : filePath.endsWith(".json") 
        ? "application/json"
        : "text/javascript";
      
      return new Response(file, {
        headers: { "Content-Type": contentType },
      });
    } catch (e) {
      return new Response("Not found", { status: 404 });
    }
  },

  // Serve Python script
  "/test.py": async (req: any) => {
    try {
      const script = readFileSync(path.join(import.meta.dir, "./test.py"), "utf-8");
      return new Response(script, {
        headers: { "Content-Type": "text/plain" },
      });
    } catch (e) {
      return new Response("Not found", { status: 404 });
    }
  },

  // Serve index.html for all unmatched routes.
  "/*": index,

  "/api/hello": {
    async GET(req: any) {
      return Response.json({
        message: "Hello, world!",
        method: "GET",
      });
    },
    async PUT(req: any) {
      return Response.json({
        message: "Hello, world!",
        method: "PUT",
      });
    },
  },

  "/api/hello/:name": async (req: any) => {
    const name = req.params.name;
    return Response.json({
      message: `Hello, ${name}!`,
    });
  },
};
