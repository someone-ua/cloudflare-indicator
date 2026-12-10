# Cloudflare Indicator

## Short description

在浏览器支持的情况下，通过HTTP标头、IP地址、DNS和证书将Cloudflare标记为不可信的中介。

## Description

检测到Cloudflare——根据所选威胁模型，该中介被视为已遭入侵。

此扩展采用所选威胁模型：Cloudflare被视为已遭入侵的中介。由于Cloudflare终止网站的TLS连接，因此该连接并非您与源站之间的端到端连接。

### 检查结果

- HTTP标头
- 主连接IP
- DNS A/AAAA和NS
- TLS证书

未检测到Cloudflare迹象: 所有可用检查均未发现匹配项。

应假定Cloudflare能够访问传输的数据。如果无法接受，请不要使用该网站。

这是所选的威胁模型，并非对特定服务器已遭入侵的技术确认。

### 检测到的迹象

DNS A/AAAA和NS记录通过Google DNS-over-HTTPS查询；答案可能与浏览器DNS不同。主连接IP由浏览器提供。否定结果不能保证不存在Cloudflare。

Firefox显示实际TLS连接的证书。在Chromium中，securityInfo支持取决于浏览器实现；如果不可用，其他检查仍会继续。仅匹配Subject/Issuer中明确提到的Cloudflare：第三方证书颁发机构并不意味着不存在Cloudflare。

License: MIT.
Privacy policy: https://github.com/someone-ua/cloudflare-indicator/blob/main/PRIVACY.md
Source code: https://github.com/someone-ua/cloudflare-indicator
