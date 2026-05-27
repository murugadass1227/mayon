# Pexels editorial images (free to use) — w=1400 for Next.js
function Get-PexelsUrl([int]$id) {
  return "https://images.pexels.com/photos/$id/pexels-photo-$id.jpeg?auto=compress&cs=tinysrgb&w=1400&h=1050&fit=crop"
}

$images = @{
  "about-consult.jpg" = (Get-PexelsUrl 3861969)       # spa facial consultation
  "about-interior.jpg" = (Get-PexelsUrl 3182792)      # luxury spa interior
  "pmu-editorial.jpg" = (Get-PexelsUrl 2533261)       # makeup / brows artistry
  "smp-cinematic.jpg" = (Get-PexelsUrl 3992855)       # hair styling close-up
  "smp-before.jpg" = (Get-PexelsUrl 1801768)          # hair / scalp detail
  "smp-after.jpg" = (Get-PexelsUrl 3997380)         # healthy styled hair
  "paramedical-scar.jpg" = (Get-PexelsUrl 7615622)  # skin texture close-up
  "paramedical-areola.jpg" = (Get-PexelsUrl 5069437) # soft skin wellness
  "paramedical-stretch.jpg" = (Get-PexelsUrl 5069601) # body skin care
  "paramedical-vitiligo.jpg" = (Get-PexelsUrl 5069431) # diverse skin tone care
  "paramedical-surgical.jpg" = (Get-PexelsUrl 5470164) # clinical aesthetic care
  "paramedical-tone.jpg" = (Get-PexelsUrl 3861836)  # facial skin treatment
  "skin-hydra.jpg" = (Get-PexelsUrl 398286)         # facial spa glow
  "skin-peel.jpg" = (Get-PexelsUrl 775009)          # facial treatment
  "skin-needling.jpg" = (Get-PexelsUrl 5470162)     # aesthetic device / skin
  "skin-prp.jpg" = (Get-PexelsUrl 769948)           # skincare serum ritual
  "skin-dermaplaning.jpg" = (Get-PexelsUrl 3861792) # dermaplaning-style facial
  "skin-led.jpg" = (Get-PexelsUrl 3738341)          # LED light facial mask
  "scalp-therapy.jpg" = (Get-PexelsUrl 3993440)     # scalp / hair treatment
  "body-contouring.jpg" = (Get-PexelsUrl 4662438)   # body wellness contouring
  "laser-hair.jpg" = (Get-PexelsUrl 3738339)        # laser hair removal aesthetic
  "laser-rejuvenation.jpg" = (Get-PexelsUrl 3861836)
  "laser-pigmentation.jpg" = (Get-PexelsUrl 3861792)
  "laser-tattoo.jpg" = (Get-PexelsUrl 5470162)
  "laser-carbon.jpg" = (Get-PexelsUrl 398286)
  "laser-vascular.jpg" = (Get-PexelsUrl 7615622)
  "why-clinic.jpg" = (Get-PexelsUrl 3757942)        # premium clinic lounge
}

$outDir = Join-Path $PSScriptRoot "..\public\images"
New-Item -ItemType Directory -Force -Path $outDir | Out-Null

foreach ($name in $images.Keys) {
  $url = $images[$name]
  $dest = Join-Path $outDir $name
  Write-Host "Downloading $name ..."
  curl.exe -L $url -o $dest --fail --silent --show-error
  if ($LASTEXITCODE -ne 0) { Write-Warning "Failed: $name" }
}

Write-Host "Done."
