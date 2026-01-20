/**
 * Cloudflare Worker for Dental Profile Application
 * 
 * This worker handles API requests and serves the Next.js application
 * from Cloudflare's edge network.
 */

// Import generated types from wrangler
/// <reference path="../worker-configuration.d.ts" />

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname;
    
    // Handle CORS preflight requests
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 200,
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        },
      });
    }
    
    // API routes
    if (path.startsWith('/api/')) {
      return handleApiRequest(request, env, path);
    }
    
    // Serve static assets or fallback to Next.js
    return handleStaticRequest(request, env);
  },
};

async function handleApiRequest(request: Request, env: Env, path: string): Promise<Response> {
  const apiPath = path.replace('/api/', '');
  
  switch (apiPath) {
    case 'health':
      return new Response(JSON.stringify({
        status: 'ok',
        environment: env.ENVIRONMENT,
        timestamp: new Date().toISOString(),
      }), {
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      });
      
    case 'profile':
      if (request.method === 'GET') {
        // Example: Get dental profile data
        return new Response(JSON.stringify({
          id: '1',
          name: 'John Doe',
          email: 'john@example.com',
          phone: '+1-555-0123',
          appointments: [],
        }), {
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
        });
      }
      
      if (request.method === 'POST') {
        // Example: Update dental profile
        const data = await request.json();
        return new Response(JSON.stringify({
          success: true,
          message: 'Profile updated successfully',
          data,
        }), {
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
        });
      }
      
      return new Response('Method not allowed', { status: 405 });
      
    default:
      return new Response('API endpoint not found', { status: 404 });
  }
}

async function handleStaticRequest(request: Request, env: Env): Promise<Response> {
  // For now, serve a simple HTML response
  // In production, this would serve the built Next.js app
  return new Response(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Dental Profile - Cloudflare Workers</title>
      <script src="https://cdn.tailwindcss.com"></script>
    </head>
    <body class="bg-gray-50">
      <div class="min-h-screen flex items-center justify-center">
        <div class="max-w-md w-full bg-white rounded-lg shadow-md p-6">
          <h1 class="text-2xl font-bold text-center mb-4">Dental Profile</h1>
          <p class="text-gray-600 text-center mb-4">
            Running on Cloudflare Workers - Environment: ${env.ENVIRONMENT}
          </p>
          <div class="space-y-3">
            <button onclick="checkHealth()" class="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition">
              Check API Health
            </button>
            <button onclick="getProfile()" class="w-full bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600 transition">
              Get Profile Data
            </button>
          </div>
          <div id="result" class="mt-4 p-3 bg-gray-100 rounded text-sm"></div>
        </div>
      </div>
      
      <script>
        async function checkHealth() {
          try {
            const response = await fetch('/api/health');
            const data = await response.json();
            document.getElementById('result').innerHTML = 
              '<strong>Health Check:</strong><br>' + JSON.stringify(data, null, 2);
          } catch (error) {
            document.getElementById('result').innerHTML = 
              '<strong>Error:</strong><br>' + error.message;
          }
        }
        
        async function getProfile() {
          try {
            const response = await fetch('/api/profile');
            const data = await response.json();
            document.getElementById('result').innerHTML = 
              '<strong>Profile Data:</strong><br>' + JSON.stringify(data, null, 2);
          } catch (error) {
            document.getElementById('result').innerHTML = 
              '<strong>Error:</strong><br>' + error.message;
          }
        }
      </script>
    </body>
    </html>
  `, {
    headers: {
      'Content-Type': 'text/html',
    },
  });
}
