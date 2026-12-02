param(
  [string]$SiteHost = "mofashangwang.biz",
  [string]$Key = $env:INDEXNOW_KEY,
  [string]$SitemapPath = "docs/.vitepress/dist/sitemap.xml",
  [switch]$DryRun
)

if (-not $Key) {
  Write-Error "Missing INDEXNOW_KEY. Pass -Key <your_key> or set `$env:INDEXNOW_KEY first."
  exit 1
}

if (-not (Test-Path $SitemapPath)) {
  Write-Error "Sitemap not found at $SitemapPath. Run 'npm run docs:build' first."
  exit 1
}

[xml]$xml = Get-Content -Path $SitemapPath -Encoding UTF8
$urls = @($xml.urlset.url | ForEach-Object { $_.loc } | Where-Object { $_ -like "https://$SiteHost/*" })

Write-Host "Loaded $($urls.Count) canonical URLs from $SitemapPath"
if ($DryRun) {
  $urls | Select-Object -First 10 | ForEach-Object { Write-Host "  [DRY-RUN] $_" }
  exit 0
}

$payload = @{
  host = $SiteHost
  key = $Key
  keyLocation = "https://$SiteHost/$Key.txt"
  urlList = $urls
} | ConvertTo-Json -Depth 4

$resp = Invoke-WebRequest -Uri "https://api.indexnow.org/indexnow" -Method Post -ContentType "application/json; charset=utf-8" -Body $payload -UseBasicParsing
Write-Host "IndexNow API HTTP Status: $($resp.StatusCode) (Note: 200/202 means accepted, not indexed.)"
