# crawl.ps1 - Crawl all URLs, record full redirect chain, final status, final URL, title
param(
    [string]$UrlFile = (Join-Path $PSScriptRoot 'urls.txt'),
    [string]$OutFile  = (Join-Path $PSScriptRoot 'crawl-raw.jsonl'),
    [int]$Throttle = 10
)
$ErrorActionPreference = 'SilentlyContinue'
$urls = Get-Content -LiteralPath $UrlFile | Where-Object { $_ -match '^https?://' } | Select-Object -Unique
Write-Host "URLs to crawl: $($urls.Count), throttle: $Throttle"

$jobScript = {
    param([string]$url)
    $id = [guid]::NewGuid().ToString('N')
    $hdr  = Join-Path $env:TEMP "pmspace_h_$id.txt"
    $body = Join-Path $env:TEMP "pmspace_b_$id.html"
    $rec = $null
    try {
        $ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
        $metaRaw = & curl.exe -sL --max-time 25 --connect-timeout 10 -A $ua -D $hdr -o $body -w '%{http_code}|%{url_effective}|%{num_redirects}' -- $url 2>$null
        $meta = (@($metaRaw) | Where-Object { $_ } | Select-Object -Last 1)
        $fc = ''; $eff = ''; $nr = ''
        if ($meta) { $p = $meta -split '\|', 3; if ($p.Count -ge 3) { $fc = $p[0]; $eff = $p[1]; $nr = $p[2] } }
        $hdrText = ''
        if (Test-Path -LiteralPath $hdr) { $hdrText = [System.IO.File]::ReadAllText($hdr) }
        $statusList = @([regex]::Matches($hdrText, '(?im)^HTTP/[\d.]+\s+(\d+)') | ForEach-Object { $_.Groups[1].Value })
        $locList    = @([regex]::Matches($hdrText, '(?im)^location:\s*(\S+)')      | ForEach-Object { $_.Groups[1].Value })
        $title = ''; $bodyBytes = 0
        if (Test-Path -LiteralPath $body) {
            $bt = [System.IO.File]::ReadAllText($body)
            $bodyBytes = $bt.Length
            $m = [regex]::Match($bt, '<title[^>]*>(.*?)</title>', 'IgnoreCase,Singleline')
            if ($m.Success) { $title = [System.Net.WebUtility]::HtmlDecode($m.Groups[1].Value).Trim() }
        }
        if (-not $fc -and $statusList.Count -gt 0) { $fc = $statusList[-1] }
        $hops = -1
        if ($nr -ne '' -and $nr -match '^\d+$') { $hops = [int]$nr }
        elseif ($statusList.Count -gt 0) { $hops = [Math]::Max(0, $statusList.Count - 1) }
        $err = ''
        if ($fc -eq '' -or $fc -eq '000') { $err = 'request failed (dns/timeout/connection)' }
        $rec = [ordered]@{
            source_url   = $url
            status_chain = ($statusList -join '>')
            locations    = ($locList -join '>')
            hops         = $hops
            final_status = $fc
            final_url    = $eff
            title        = $title
            body_bytes   = $bodyBytes
            error        = $err
        }
    } catch {
        $rec = [ordered]@{
            source_url = $url; status_chain = ''; locations = ''; hops = -1
            final_status = ''; final_url = ''; title = ''; body_bytes = 0
            error = $_.Exception.Message
        }
    } finally {
        Remove-Item -LiteralPath $hdr, $body -Force -ErrorAction SilentlyContinue
    }
    ConvertTo-Json $rec -Compress
}

$pool = [runspacefactory]::CreateRunspacePool(1, $Throttle)
$pool.Open()
$jobs = foreach ($u in $urls) {
    $ps = [powershell]::Create().AddScript($jobScript).AddArgument($u)
    $ps.RunspacePool = $pool
    [pscustomobject]@{ Pipe = $ps; Handle = $ps.BeginInvoke(); Url = $u }
}
Write-Host "Dispatched $($jobs.Count) jobs. Crawling..."
$sw = [System.Diagnostics.Stopwatch]::StartNew()

$results = New-Object System.Collections.Generic.List[string]
foreach ($j in $jobs) {
    try {
        $out = $j.Pipe.EndInvoke($j.Handle)
        foreach ($r in $out) { if ($r) { $results.Add([string]$r) } }
        if ($j.Pipe.Streams.Error.Count -gt 0) {
            $e = [ordered]@{ source_url = $j.Url; error = 'pipeline error: ' + ($j.Pipe.Streams.Error[0].ToString()) }
            $results.Add((ConvertTo-Json $e -Compress))
        }
    } catch {
        $e = [ordered]@{ source_url = $j.Url; error = $_.Exception.Message }
        $results.Add((ConvertTo-Json $e -Compress))
    }
    $j.Pipe.Dispose()
}
$pool.Close(); $pool.Dispose()
$results | Set-Content -LiteralPath $OutFile -Encoding UTF8
Write-Host ("Done: {0} results in {1:N0}s -> {2}" -f $results.Count, $sw.Elapsed.TotalSeconds, $OutFile)
