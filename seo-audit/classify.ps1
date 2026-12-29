# classify.ps1 - Classify crawled URLs, detect chains/404/302, cluster duplicates
param(
    [string]$CrawlFile = (Join-Path $PSScriptRoot 'crawl-raw.jsonl'),
    [string]$UrlFile   = (Join-Path $PSScriptRoot 'urls.txt'),
    [string]$CsvOut    = (Join-Path $PSScriptRoot 'url-classification.csv'),
    [string]$MdOut     = (Join-Path $PSScriptRoot 'url-classification.md')
)
$ErrorActionPreference = 'Stop'

# ---------------- config ----------------
$HUB1 = @('blogs','compare','alternatives','usecases','resources','services','industries',
          'core','tools','guides','docs','videos','press','newsroom','faq','templates',
          'integrations','customers','locations','apps','case-studies')
$HUB2 = @('docs/workflows','docs/integrations','docs/comparisons')

# ---------------- helpers ----------------
function Get-Norm([string]$u) {
    if (-not $u) { return $null }
    try {
        $p = [Uri]$u
        $path = $p.AbsolutePath.ToLower()
        if ($path.Length -gt 1) { $path = $path.TrimEnd('/') }
        if (-not $path) { $path = '/' }
        $h = $p.Host.ToLower()
        return [pscustomobject]@{
            scheme     = $p.Scheme.ToLower()
            host       = $h
            hostNoWww  = ($h -replace '^www\.', '')
            path       = $path
        }
    } catch { return $null }
}
function Test-IsHub([string]$path) {
    $p = $path.Trim('/')
    if ($p -eq '') { return $false }
    if ($p -notmatch '/') { return ($HUB1 -contains $p) }
    return ($HUB2 -contains $p)
}
# union-find
$parent = @{}
function Find-Node([int]$x) {
    while ($script:parent[$x] -ne $x) { $script:parent[$x] = $script:parent[$script:parent[$x]]; $x = $script:parent[$x] }
    return $x
}
function Union-Node([int]$x, [int]$y) {
    $rx = Find-Node $x; $ry = Find-Node $y
    if ($rx -ne $ry) { $script:parent[$ry] = $rx }
}
function Clean-Cell([string]$s) {
    if ($null -eq $s) { return '' }
    return ($s -replace '[\r\n\t]+', ' ').Replace('|', '\|').Trim()
}

# ---------------- load ----------------
$urls = @(Get-Content -LiteralPath $UrlFile | Where-Object { $_ -match '^https?://' })
$indexOf = @{}
for ($i = 0; $i -lt $urls.Count; $i++) { $indexOf[$urls[$i]] = $i }

$byUrl = @{}
$lineCount = 0
Get-Content -LiteralPath $CrawlFile -Encoding UTF8 | Where-Object { $_ -and $_.Trim() } | ForEach-Object {
    $lineCount++
    try {
        $o = ConvertFrom-Json $_
        if ($o.source_url) { $byUrl[$o.source_url] = $o }
    } catch { Write-Warning "Bad JSONL line: $($_.Exception.Message)" }
}
Write-Host "Loaded $lineCount crawl records for $($urls.Count) URLs"

# ---------------- normalize + tokens ----------------
$n = $urls.Count
$srcN = New-Object object[] $n
$finN = New-Object object[] $n
for ($i = 0; $i -lt $n; $i++) {
    $row = $byUrl[$urls[$i]]
    $srcN[$i] = Get-Norm $urls[$i]
    if ($row -and $row.final_url) { $finN[$i] = Get-Norm $row.final_url } else { $finN[$i] = $null }
    $parent[$i] = $i
}

# trailing-slash groups among sources (same normalized key)
$keyGroups = @{}
for ($i = 0; $i -lt $n; $i++) {
    $k = $srcN[$i].hostNoWww + $srcN[$i].path
    if (-not $keyGroups.ContainsKey($k)) { $keyGroups[$k] = New-Object System.Collections.Generic.List[int] }
    $keyGroups[$k].Add($i)
}

# ---------------- clustering: URLs converging to the same final destination ----------------
$edgeCount = 0
# convergence: same final destination = genuinely duplicate/alias URLs
$finalGroups = @{}
for ($i = 0; $i -lt $n; $i++) {
    if ($finN[$i] -and $byUrl[$urls[$i]] -and $byUrl[$urls[$i]].final_status -eq '200') {
        $k = $finN[$i].hostNoWww + $finN[$i].path
        if (-not $finalGroups.ContainsKey($k)) { $finalGroups[$k] = New-Object System.Collections.Generic.List[int] }
        $finalGroups[$k].Add($i)
    }
}
foreach ($k in $finalGroups.Keys) {
    $lst = $finalGroups[$k]
    if ($lst.Count -ge 2) {
        for ($x = 1; $x -lt $lst.Count; $x++) { Union-Node $lst[0] $lst[$x]; $edgeCount++ }
    }
}
# cluster ids
$clusterMembers = @{}
for ($i = 0; $i -lt $n; $i++) {
    $r = Find-Node $i
    if (-not $clusterMembers.ContainsKey($r)) { $clusterMembers[$r] = New-Object System.Collections.Generic.List[int] }
    $clusterMembers[$r].Add($i)
}
$clusterOf = @{}
$cid = 0
foreach ($r in ($clusterMembers.Keys | Sort-Object)) {
    $lst = $clusterMembers[$r]
    if ($lst.Count -ge 2) {
        $cid++
        $id = "C$cid"
        foreach ($i in $lst) { $clusterOf[$i] = $id }
    }
}
Write-Host "Clustering: $edgeCount edges -> $cid clusters"

# ---------------- classify ----------------
$results = New-Object System.Collections.Generic.List[object]
$stats = @{ total = $n; error = 0; noRedirect = 0; withRedirect = 0; chain = 0; temp302 = 0
            use308 = 0; final404 = 0; finalOther = 0; soft404 = 0; thin = 0 }
$catCount = @{}
$finalDest = @{}

for ($i = 0; $i -lt $n; $i++) {
    $url = $urls[$i]
    $row = $byUrl[$url]
    $flags = New-Object System.Collections.Generic.List[string]
    $chain = ''; $locs = ''; $fs = ''; $furl = ''; $title = ''; $err = ''; $hops = -1
    if ($row) {
        $chain = [string]$row.status_chain
        $locs  = [string]$row.locations
        $fs    = [string]$row.final_status
        $furl  = [string]$row.final_url
        $title = [string]$row.title
        $err   = [string]$row.error
        $hops  = [int]$row.hops
    } else {
        $err = 'missing crawl record'
    }
    $chainStatuses = @($chain -split '>' | Where-Object { $_ })

    # ---- flags ----
    if ($err) { $flags.Add('ERROR') }
    if ($hops -ge 2) { $flags.Add('CHAIN'); $stats.chain++ }
    if ($chainStatuses | Where-Object { $_ -in '302','303','307' }) { $flags.Add('TEMP-302'); $stats.temp302++ }
    if ($chain -match '308') { $stats.use308++ }
    if ($fs -in '404','410') { $flags.Add('FINAL-404'); $stats.final404++ }
    elseif ($fs -and $fs -ne '200' -and $fs -ne '000') { $flags.Add("FINAL-$fs"); $stats.finalOther++ }
    if ($fs -eq '200') {
        if ($title -match '(?i)(404|page not found|not found|does not exist|gone)') { $flags.Add('SOFT-404?'); $stats.soft404++ }
        $bodyBytes = 0
        if ($row -and $row.body_bytes) { $bodyBytes = [int]$row.body_bytes }
        if ($bodyBytes -lt 1024) { $flags.Add('THIN'); $stats.thin++ }
    }
    if ($hops -eq 0 -and $fs -eq '200') { $flags.Add('NO-REDIRECT-200'); $stats.noRedirect++ }
    if ($hops -gt 0) { $stats.withRedirect++ }
    $gkey = $srcN[$i].hostNoWww + $srcN[$i].path
    if ($keyGroups[$gkey].Count -ge 2) { $flags.Add('TRAILING-PAIR') }
    if (Test-IsHub $srcN[$i].path) { $flags.Add('HUB') }
    $clusterId = ''
    if ($clusterOf.ContainsKey($i)) { $clusterId = $clusterOf[$i] }

    # ---- category (priority order) ----
    if ($err -and -not $fs) {
        $category = 'error'
    } elseif (-not $srcN[$i]) {
        $category = 'error'
    } elseif ($srcN[$i].host -ne 'pmspace.ai' -and $srcN[$i].host -ne 'www.pmspace.ai') {
        $category = 'subdomain'
    } elseif ($hops -eq 0 -and $fs -eq '200') {
        $category = 'no-redirect (200 now)'
    } elseif (-not $finN[$i]) {
        $category = 'error'
    } elseif (($srcN[$i].host -ne $finN[$i].host -or $srcN[$i].scheme -ne $finN[$i].scheme) -and $srcN[$i].path -eq $finN[$i].path) {
        $category = 'host redirect'
    } elseif ($srcN[$i].path -eq $finN[$i].path) {
        $category = 'trailing-slash duplicate'
    } elseif (Test-IsHub $srcN[$i].path) {
        $category = 'hub page'
    } elseif ($clusterId) {
        $category = 'duplicate cluster'
    } else {
        $category = 'structural move'
    }
    $catCount[$category] = ($catCount[$category] -as [int]) + 1
    if ($fs -eq '200' -and $furl) {
        $fk = (Get-Norm $furl)
        if ($fk) {
            $fk2 = $fk.hostNoWww + $fk.path
            $finalDest[$fk2] = ($finalDest[$fk2] -as [int]) + 1
        }
    }

    $firstHop = ''
    if ($chainStatuses.Count -gt 0) { $firstHop = $chainStatuses[0] }

    $results.Add([pscustomobject]@{
        idx          = $i
        source_url   = $url
        category     = $category
        first_hop    = $firstHop
        hops         = $hops
        status_chain = $chain
        locations    = $locs
        final_status = $fs
        final_url    = $furl
        title        = $title
        flags        = ($flags -join ', ')
        cluster_id   = $clusterId
        error        = $err
    })
}

# ---------------- CSV ----------------
$results | Sort-Object idx | Select-Object @{n='#';e={$_.idx + 1}}, source_url, category, first_hop, hops,
    status_chain, locations, final_status, final_url, title, flags, cluster_id, error |
    Export-Csv -LiteralPath $CsvOut -NoTypeInformation -Encoding UTF8
Write-Host "CSV -> $CsvOut"

# ---------------- Markdown report ----------------
$md = New-Object System.Collections.Generic.List[string]
$now = Get-Date -Format 'yyyy-MM-dd HH:mm'
$catOrder = @('trailing-slash duplicate','host redirect','structural move','hub page','duplicate cluster',
              'subdomain','no-redirect (200 now)','error')
$catFix = @{
    'trailing-slash duplicate' = 'Apply global trailing-slash 301 rule (Task 2.2)'
    'host redirect'            = 'Ensure single-hop http/www -> https apex 301; drop from sitemap/links (Task 3)'
    'structural move'          = 'Validate 301 -> correct live URL; update internal links (Task 4.1-4.3)'
    'hub page'                = 'Decide: restore as 200 or retire with 301 (Task 5)'
    'duplicate cluster'        = 'Consolidate to ONE canonical URL, 301 the rest (Task 4.4)'
    'subdomain'               = 'noindex app subdomains / keep out of sitemap (Task 7)'
    'no-redirect (200 now)'   = 'Returns 200 already - GSC stale; re-verify sitemap + request recrawl'
    'error'                   = 'Crawl failed - re-check manually'
}

$md.Add("# Task 1.2 - URL Classification & Redirect Audit")
$md.Add("")
$md.Add("**Generated:** $now  ")
$md.Add("**Source:** GSC Coverage Drilldown export (432 URLs, 2026-12-17)  ")
$md.Add("**Method:** Live crawl of every URL (curl, GET, browser UA, follows redirects, max 25s)")
$md.Add("")
$md.Add("## 1. Summary")
$md.Add("")
$md.Add("| Metric | Count |")
$md.Add("|---|---:|")
$md.Add("| URLs crawled | $($stats.total) |")
$md.Add("| With redirect (GSC issue confirmed) | $($stats.withRedirect) |")
$md.Add("| No redirect now - returns 200 (GSC data stale) | $($stats.noRedirect) |")
$md.Add("| Crawl errors / no response | $($stats.error) |")
$md.Add("| **Flagged: redirect chains (hops > 1)** | **$($stats.chain)** |")
$md.Add("| **Flagged: temporary redirects 302/303/307** | **$($stats.temp302)** |")
$md.Add("| Uses 308 permanent redirect (acceptable, = 301 for Google) | $($stats.use308) |")
$md.Add("| **Flagged: redirects to 404/410** | **$($stats.final404)** |")
$md.Add("| **Flagged: other non-200 finals (403/500/etc.)** | **$($stats.finalOther)** |")
$md.Add("| **Flagged: soft-404 suspects (200 + 'not found' title)** | **$($stats.soft404)** |")
$md.Add("| Thin final pages (<1KB HTML) | $($stats.thin) |")
$md.Add("")
$md.Add("### Category breakdown")
$md.Add("")
$md.Add("| Category | URLs | Fix |")
$md.Add("|---|---:|---|")
foreach ($c in $catOrder) {
    $cnt = 0
    if ($catCount.ContainsKey($c)) { $cnt = $catCount[$c] }
    $md.Add("| $c | $cnt | $($catFix[$c]) |")
}
$md.Add("")
$firstHopDist = @{}
foreach ($r in $results) { if ($r.first_hop) { $firstHopDist[$r.first_hop] = ($firstHopDist[$r.first_hop] -as [int]) + 1 } }
$md.Add("### First-hop status distribution")
$md.Add("")
$md.Add("| First response | URLs |")
$md.Add("|---|---:|")
foreach ($k in ($firstHopDist.Keys | Sort-Object)) { $md.Add("| $k | $($firstHopDist[$k]) |") }
$md.Add("")
$md.Add("### Top 15 final destinations (convergence points)")
$md.Add("")
$md.Add("| Final URL | # URLs redirecting here |")
$md.Add("|---|---:|")
$top = $finalDest.GetEnumerator() | Sort-Object Value -Descending | Select-Object -First 15
foreach ($t in $top) { $md.Add("| https://$($t.Key) | $($t.Value) |") }
$md.Add("")

# flagged sections
$md.Add("## 2. Flagged: Redirect chains (hops > 1)")
$md.Add("")
$chains = @($results | Where-Object { $_.flags -match 'CHAIN' } | Sort-Object idx)
if ($chains.Count -eq 0) { $md.Add("_None found._") } else {
    $md.Add("$($chains.Count) URLs pass through an intermediate redirect before reaching the final page (chain = slower crawling, diluted link equity).")
    $md.Add("")
    $md.Add("| # | Source URL | Chain | Intermediate Location(s) | Final URL | Hops |")
    $md.Add("|---:|---|---|---|---|---:|")
    foreach ($r in $chains) {
        $md.Add("| $($r.idx + 1) | $(Clean-Cell $r.source_url) | $($r.status_chain) | $(Clean-Cell $r.locations) | $(Clean-Cell $r.final_url) | $($r.hops) |")
    }
}
$md.Add("")
$md.Add("## 3. Flagged: Temporary redirects (302/303/307 - should be 301/308)")
$md.Add("")
$temps = @($results | Where-Object { $_.flags -match 'TEMP-302' } | Sort-Object idx)
if ($temps.Count -eq 0) { $md.Add("_None found._") } else {
    $md.Add("$($temps.Count) URLs use a temporary redirect. Google may not pass full equity and may keep re-crawling them.")
    $md.Add("")
    $md.Add("| # | Source URL | Chain | Final URL |")
    $md.Add("|---:|---|---|---|")
    foreach ($r in $temps) { $md.Add("| $($r.idx + 1) | $(Clean-Cell $r.source_url) | $($r.status_chain) | $(Clean-Cell $r.final_url) |") }
}
$md.Add("")
$md.Add("## 4. Flagged: Redirects to 404/410 or other non-200")
$md.Add("")
$bad = @($results | Where-Object { $_.flags -match 'FINAL-404|FINAL-(?!200)' -and $_.flags -notmatch 'NO-REDIRECT' } | Sort-Object idx)
# simpler: final_status not 200 and not empty
$bad = @($results | Where-Object { $_.final_status -and $_.final_status -ne '200' -and $_.final_status -ne '000' } | Sort-Object idx)
if ($bad.Count -eq 0) { $md.Add("_None - all chains end at 200._") } else {
    $md.Add("| # | Source URL | Final status | Final URL | Title |")
    $md.Add("|---:|---|---|---|---|")
    foreach ($r in $bad) { $md.Add("| $($r.idx + 1) | $(Clean-Cell $r.source_url) | $($r.final_status) | $(Clean-Cell $r.final_url) | $(Clean-Cell $r.title) |") }
}
$md.Add("")
$md.Add("## 5. Flagged: Soft-404 suspects (200 OK but 'not found' title)")
$md.Add("")
$soft = @($results | Where-Object { $_.flags -match 'SOFT-404' } | Sort-Object idx)
if ($soft.Count -eq 0) { $md.Add("_None found._") } else {
    $md.Add("| # | Source URL | Final URL | Title |")
    $md.Add("|---:|---|---|---|")
    foreach ($r in $soft) { $md.Add("| $($r.idx + 1) | $(Clean-Cell $r.source_url) | $(Clean-Cell $r.final_url) | $(Clean-Cell $r.title) |") }
}
$md.Add("")
$md.Add("## 6. Crawl errors (re-check manually)")
$md.Add("")
$errs = @($results | Where-Object { $_.flags -match 'ERROR' } | Sort-Object idx)
if ($errs.Count -eq 0) { $md.Add("_None - all 432 URLs responded._") } else {
    $md.Add("| # | Source URL | Error |")
    $md.Add("|---:|---|---|")
    foreach ($r in $errs) { $md.Add("| $($r.idx + 1) | $(Clean-Cell $r.source_url) | $(Clean-Cell $r.error) |") }
}
$md.Add("")
$md.Add("## 7. URLs returning 200 with no redirect (GSC data may be stale)")
$md.Add("")
$nr = @($results | Where-Object { $_.flags -match 'NO-REDIRECT' } | Sort-Object idx)
if ($nr.Count -eq 0) { $md.Add("_None - every URL currently redirects (issue is live)._") } else {
    $md.Add("$($nr.Count) URLs no longer redirect. Google may just need to reprocess them; verify canonical tag + sitemap entry, then request indexing.")
    $md.Add("")
    $md.Add("| # | Source URL | Title | Also in list as trailing pair? |")
    $md.Add("|---:|---|---|---|")
    foreach ($r in $nr) {
        $pair = 'no'
        if ($r.flags -match 'TRAILING-PAIR') { $pair = 'YES' }
        $md.Add("| $($r.idx + 1) | $(Clean-Cell $r.source_url) | $(Clean-Cell $r.title) | $pair |")
    }
}
$md.Add("")
$md.Add("## 8. Full classification - all $($n) URLs")
$md.Add("")
$md.Add("| # | Source URL | Category | Hops | Status chain | Final URL | Flags | Cluster |")
$md.Add("|---:|---|---|---:|---|---|---|---|")
foreach ($r in ($results | Sort-Object idx)) {
    $md.Add("| $($r.idx + 1) | $(Clean-Cell $r.source_url) | $($r.category) | $($r.hops) | $($r.status_chain) | $(Clean-Cell $r.final_url) | $($r.flags) | $($r.cluster_id) |")
}
$md.Add("")
$md.Add("## 9. Methodology & flag legend")
$md.Add("")
$md.Add("- **Crawl:** `curl -sL` (GET, follows redirects), browser User-Agent, 25s timeout, run 10-wide. Status chain = every HTTP status seen; Hops = number of redirects followed.")
$md.Add("- **Category priority:** error > subdomain > no-redirect(200) > host redirect > trailing-slash duplicate > hub page > duplicate cluster > structural move.")
$md.Add("  - *trailing-slash duplicate* = final URL identical to source except trailing slash (fix: one global 301 rule).")
$md.Add("  - *host redirect* = only scheme/host changed (http->https, www->apex), path identical.")
$md.Add("  - *hub page* = single-segment section index (`/guides`, `/compare`, ...) redirecting somewhere other than its own trailing variant. In this crawl every bare hub was a pure trailing-slash redirect, so they carry the `HUB` flag under *trailing-slash duplicate* instead.")
$md.Add("  - *duplicate cluster* = 2+ URLs from this list converge on the SAME final destination (same page reached via multiple old/alias URLs). Cluster ID groups them (C1, C2, ...). This is an objective test: identical normalized final URL, no fuzzy matching.")
$md.Add("  - *structural move* = 1:1 redirect to a unique destination (old URL moved; no other listed URL shares the destination).")
$md.Add("- **Flags:** `CHAIN` = 2+ redirects (redirects to a URL that itself redirects) - **`TEMP-302`** = 302/303/307 used - `FINAL-404` = ends at 404/410 - `FINAL-xxx` = ends at other non-200 - `SOFT-404?` = 200 but title says not-found - `THIN` = final HTML < 1KB - `NO-REDIRECT-200` = no redirect at all - `TRAILING-PAIR` = both slash variants present in this list - `HUB` = section index page - `ERROR` = no response.")
$md.Add("- **308 note:** this site uses HTTP 308 (Permanent Redirect) instead of 301. Google treats 308 as a permanent redirect equivalent to 301 - not a defect, but flagged here for visibility.")
$md.Add("")
$md.Add("*Companion file: `url-classification.csv` (same data, spreadsheet-ready, includes titles and intermediate locations).*")

$md | Set-Content -LiteralPath $MdOut -Encoding UTF8
Write-Host "MD  -> $MdOut"
Write-Host ""
Write-Host "=== CATEGORY COUNTS ==="
foreach ($c in $catOrder) { if ($catCount.ContainsKey($c)) { Write-Host ("  {0,-28} {1}" -f $c, $catCount[$c]) } }
Write-Host "=== FLAGS === chains=$($stats.chain) temp302=$($stats.temp302) 404=$($stats.final404) other-non200=$($stats.finalOther) soft404=$($stats.soft404) 200now=$($stats.noRedirect) errors=$($stats.error) 308=$($stats.use308) clusters=$cid"
