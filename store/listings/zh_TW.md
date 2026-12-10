# Cloudflare Indicator

## Short description

在瀏覽器支援的情況下，透過HTTP標頭、IP位址、DNS和憑證將Cloudflare標記為不可信的中介。

## Description

偵測到Cloudflare——根據所選威脅模型，該中介被視為已遭入侵。

此擴充功能採用所選威脅模型：Cloudflare被視為已遭入侵的中介。由於Cloudflare終止網站的TLS連線，因此該連線並非您與來源之間的端對端連線。

### 檢查結果

- HTTP標頭
- 主連線IP
- DNS A/AAAA和NS
- TLS憑證

未偵測到Cloudflare跡象: 所有可用檢查均未發現相符項目。

應假定Cloudflare可以存取傳輸的資料。如果無法接受，請勿使用該網站。

這是所選的威脅模型，並非對特定伺服器已遭入侵的技術確認。

### 偵測到的跡象

DNS A/AAAA和NS記錄透過Google DNS-over-HTTPS查詢；答案可能與瀏覽器DNS不同。主連線IP由瀏覽器提供。否定結果不能保證不存在Cloudflare。

Firefox顯示實際TLS連線的憑證。在Chromium中，securityInfo支援取決於瀏覽器實作；如果不可用，其他檢查仍會繼續。僅比對Subject/Issuer中明確提到的Cloudflare：第三方憑證機構並不表示不存在Cloudflare。

License: MIT.
Privacy policy: https://github.com/someone-ua/cloudflare-indicator/blob/main/PRIVACY.md
Source code: https://github.com/someone-ua/cloudflare-indicator
