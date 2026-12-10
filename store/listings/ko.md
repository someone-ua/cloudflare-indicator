# Cloudflare Indicator

## Short description

브라우저가 지원하는 경우 HTTP 헤더, IP 주소, DNS 및 인증서를 사용하여 Cloudflare를 신뢰할 수 없는 중개자로 표시합니다.

## Description

Cloudflare가 감지되었습니다. 선택한 위협 모델에 따라 중개자가 침핵된 것으로 간주됩니다.

이 확장 기능은 선택한 위협 모델을 적용하여 Cloudflare를 침핵된 중개자로 간주합니다. Cloudflare가 사이트의 TLS를 종료하므로 이 연결은 사용자와 오리진 간의 종단 간 연결이 아닙니다.

### 확인 결과

- HTTP 헤더
- 기본 연결 IP
- DNS A/AAAA 및 NS
- TLS 인증서

Cloudflare 지표가 감지되지 않았습니다: 사용 가능한 어떤 확인에서도 일치하는 항목이 없었습니다.

전송되는 데이터를 Cloudflare가 볼 수 있다고 가정하세요. 이를 허용할 수 없다면 사이트를 사용하지 마세요.

이것은 선택한 위협 모델이며 특정 서버가 침핵되었다는 기술적 확인은 아닙니다.

### 감지된 지표

DNS A/AAAA 및 NS 레코드는 Google DNS-over-HTTPS를 통해 요청하며 응답은 브라우저 DNS와 다를 수 있습니다. 기본 연결 IP는 브라우저가 제공합니다. 음성 결과가 Cloudflare가 없음을 보장하지는 않습니다.

Firefox는 실제 TLS 연결의 인증서를 표시합니다. Chromium에서 securityInfo 지원은 브라우저 구현에 따라 다륾니다. 사용할 수 없어도 다른 확인은 계속됩니다. Subject/Issuer에 Cloudflare가 명시된 경우만 일치시키며, 제3자 인증 기관이라고 Cloudflare가 없는 것은 아닙니다.

License: MIT.
Privacy policy: https://github.com/someone-ua/cloudflare-indicator/blob/main/PRIVACY.md
Source code: https://github.com/someone-ua/cloudflare-indicator
