Add-Type -AssemblyName System.Runtime.WindowsRuntime
$asTaskGeneric = [System.WindowsRuntimeSystemExtensions].GetMethods() | ? { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.IsGenericMethod } | Select-Object -First 1

function Await($winRtTask, $resultType) {
    $asTask = $asTaskGeneric.MakeGenericMethod($resultType)
    $netTask = $asTask.Invoke($null, @($winRtTask))
    $netTask.Wait(-1) | Out-Null
    return $netTask.Result
}

function Get-OcrText($imagePath) {
    $file = Await ([Windows.Storage.StorageFile]::GetFileFromPathAsync($imagePath)) ([Windows.Storage.StorageFile])
    $stream = Await ($file.OpenAsync([Windows.Storage.FileAccessMode]::Read)) ([Windows.Storage.Streams.IRandomAccessStream])
    $decoder = Await ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($stream)) ([Windows.Graphics.Imaging.BitmapDecoder])
    $bitmap = Await ($decoder.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
    
    $engine = [Windows.Media.Ocr.OcrEngine]::TryCreateFromUserProfileLanguages()
    $ocrResult = Await ($engine.RecognizeAsync($bitmap)) ([Windows.Media.Ocr.OcrResult])
    return $ocrResult.Text
}

$images = Get-ChildItem -Path "d:\Tandur_Kitchen_restaurant\extracted_menu_pages\*.png" | Sort-Object Name
$allOcr = @()

foreach ($img in $images) {
    Write-Host "Processing $($img.Name)..."
    try {
        $text = Get-OcrText $img.FullName
        $allOcr += "=== $($img.Name) ==="
        $allOcr += $text
        $allOcr += "`n`n"
        Write-Host "Success on $($img.Name)! Length: $($text.Length)"
    } catch {
        Write-Host "Error on $($img.Name): $_"
    }
}

$allOcr | Out-File -FilePath "d:\Tandur_Kitchen_restaurant\extracted_menu_pages\all_menu_ocr.txt" -Encoding utf8
Write-Host "Done OCR! Saved all_menu_ocr.txt"
