# ==========================================================================
# POSTY // BLUE FIRE TERMINAL - LOCAL HTTP SERVER
# Serves static assets on http://127.0.0.1:8085/
# ==========================================================================

$port = 8085
$rootDir = $PSScriptRoot
if (-not $rootDir) {
    $rootDir = "C:\Users\raf\.gemini\antigravity\scratch\posty-terminal"
}

$listener = New-Object System.Net.HttpListener
$prefix = "http://127.0.0.1:$port/"
$listener.Prefixes.Add($prefix)

try {
    $listener.Start()
    Write-Host "==========================================================" -ForegroundColor Cyan
    Write-Host " [POSTY // BLUE FIRE TERMINAL] HTTP SERVER ONLINE" -ForegroundColor Green
    Write-Host " Listening on: $prefix" -ForegroundColor Cyan
    Write-Host " Root Directory: $rootDir" -ForegroundColor DarkGray
    Write-Host "==========================================================" -ForegroundColor Cyan
} catch {
    Write-Host "Failed to start HttpListener on $prefix : $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}

$mimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".json" = "application/json; charset=utf-8"
    ".svg"  = "image/svg+xml"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".jpeg" = "image/jpeg"
    ".ico"  = "image/x-icon"
    ".mp3"  = "audio/mpeg"
    ".mp4"  = "video/mp4"
    ".webm" = "video/webm"
    ".wav"  = "audio/wav"
    ".txt"  = "text/plain; charset=utf-8"
}

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        try {
            $request = $context.Request
            $response = $context.Response

            $rawPath = $request.Url.LocalPath
            if ($rawPath -eq "/" -or [string]::IsNullOrWhiteSpace($rawPath)) {
                $rawPath = "/index.html"
            }

            # Normalize relative path safely
            $relPath = $rawPath.TrimStart('/').Replace('/', '\')
            $filePath = Join-Path $rootDir $relPath

            # Add CORS & Media & Cache Headers
            $response.Headers.Add("Access-Control-Allow-Origin", "*")
            $response.Headers.Add("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS")
            $response.Headers.Add("Accept-Ranges", "bytes")
            $response.Headers.Add("Cache-Control", "no-cache, no-store, must-revalidate")
            $response.Headers.Add("Pragma", "no-cache")
            $response.Headers.Add("Expires", "0")

            if ($request.HttpMethod -eq "OPTIONS") {
                $response.StatusCode = 204
                $response.OutputStream.Close()
                continue
            }

            if (Test-Path $filePath -PathType Leaf) {
                $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
                $contentType = "application/octet-stream"
                if ($mimeTypes.ContainsKey($ext)) {
                    $contentType = $mimeTypes[$ext]
                }

                $response.ContentType = $contentType
                $bytes = [System.IO.File]::ReadAllBytes($filePath)

                $rangeHeader = $request.Headers["Range"]
                if ($rangeHeader -and ($rangeHeader -match "bytes=(\d+)-(\d*)")) {
                    $start = [int64]$matches[1]
                    $end = if (![string]::IsNullOrEmpty($matches[2])) { [int64]$matches[2] } else { $bytes.Length - 1 }
                    if ($end -ge $bytes.Length) { $end = $bytes.Length - 1 }
                    $length = $end - $start + 1

                    $response.StatusCode = 206
                    $response.Headers.Add("Content-Range", "bytes $start-$end/$($bytes.Length)")
                    $response.ContentLength64 = $length

                    if ($request.HttpMethod -ne "HEAD") {
                        $response.OutputStream.Write($bytes, $start, $length)
                    }
                } else {
                    $response.StatusCode = 200
                    $response.ContentLength64 = $bytes.Length

                    if ($request.HttpMethod -ne "HEAD") {
                        $response.OutputStream.Write($bytes, 0, $bytes.Length)
                    }
                }
            } else {
                $response.StatusCode = 404
                $notFoundBytes = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found: $rawPath")
                $response.ContentLength64 = $notFoundBytes.Length
                if ($request.HttpMethod -ne "HEAD") {
                    $response.OutputStream.Write($notFoundBytes, 0, $notFoundBytes.Length)
                }
            }

            $response.OutputStream.Close()
        } catch {
            Write-Host "Request error: $($_.Exception.Message)" -ForegroundColor DarkYellow
            try { $context.Response.OutputStream.Close() } catch {}
        }
    }
} finally {
    $listener.Stop()
}
