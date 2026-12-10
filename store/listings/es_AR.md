# Cloudflare Indicator

## Short description

Marca Cloudflare como un intermediario no fiable mediante encabezados HTTP, direcciones IP, DNS y certificados, cuando el navegador lo admita.

## Description

Cloudflare detectado: según el modelo de amenazas elegido, el intermediario se considera comprometido.

Esta extensión aplica el modelo de amenazas elegido: Cloudflare se considera un intermediario comprometido. Como Cloudflare termina la conexión TLS del sitio, la conexión no es de extremo a extremo entre usted y el origen.

### Resultados de las comprobaciones

- Encabezados HTTP
- IP de la conexión principal
- DNS A/AAAA y NS
- Certificado TLS

No se detectaron indicios de Cloudflare: Ninguna de las comprobaciones disponibles produjo una coincidencia.

Considere que Cloudflare puede acceder a los datos transmitidos. Si esto es inaceptable, no utilice el sitio.

Este es el modelo de amenazas elegido, no una confirmación técnica de que un servidor concreto haya sido comprometido.

### Indicios detectados

Los registros DNS A/AAAA y NS se solicitan mediante Google DNS-over-HTTPS; la respuesta puede diferir del DNS del navegador. El navegador proporciona la IP de la conexión principal. Un resultado negativo no garantiza la ausencia de Cloudflare.

Firefox muestra el certificado de la conexión TLS real. En Chromium, la disponibilidad de securityInfo depende de la implementación del navegador; las demás comprobaciones continúan si no está disponible. Solo se buscan menciones explícitas de Cloudflare en Subject/Issuer: una autoridad certificadora externa no significa que Cloudflare esté ausente.

License: MIT.
Privacy policy: https://github.com/someone-ua/cloudflare-indicator/blob/main/PRIVACY.md
Source code: https://github.com/someone-ua/cloudflare-indicator
