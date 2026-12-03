# Рисует заглушки в палитре сайта под имена и пропорции файлов из _private\img.
# Запуск: powershell -File tools\placeholders-local.ps1
Add-Type -AssemblyName System.Drawing
$root = Split-Path $PSScriptRoot -Parent
$tones = '#d9d2c7', '#cfc6b8', '#c4bcb0', '#b9b2a8', '#e3ddd3', '#a9a39b'
$k = 0
foreach ($f in Get-ChildItem "$root\_private\img" -Filter *.jpg | Sort-Object Name) {
  $ref = [System.Drawing.Image]::FromFile($f.FullName); $w = [math]::Min(1600, $ref.Width); $h = [int]($ref.Height * $w / $ref.Width); $ref.Dispose()
  $b = New-Object System.Drawing.Bitmap $w, $h; $g = [System.Drawing.Graphics]::FromImage($b)
  $g.SmoothingMode = 'AntiAlias'; $g.TextRenderingHint = 'AntiAliasGridFit'
  $g.Clear([System.Drawing.ColorTranslator]::FromHtml($tones[$k % $tones.Count]))
  $pen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(70, 28, 27, 25)), 2
  $g.DrawLine($pen, 0, 0, $w, $h); $g.DrawLine($pen, $w, 0, 0, $h)
  $g.DrawRectangle($pen, 1, 1, $w - 3, $h - 3)
  $font = New-Object System.Drawing.Font 'Consolas', ([math]::Max(18, [int]($w / 48)))
  $txt = "$($f.BaseName)`n$w × $h"
  $sz = $g.MeasureString($txt, $font); $x = ($w - $sz.Width) / 2; $y = ($h - $sz.Height) / 2
  $g.FillRectangle((New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#f4f1ec'))), $x - 18, $y - 12, $sz.Width + 36, $sz.Height + 24)
  $g.DrawString($txt, $font, (New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml('#1c1b19'))), $x, $y)
  $b.Save("$root\assets\img\$($f.BaseName).jpg", [System.Drawing.Imaging.ImageFormat]::Jpeg)
  $g.Dispose(); $b.Dispose(); $k++
}
"готово: $k"
