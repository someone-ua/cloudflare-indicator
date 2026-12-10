# Cloudflare Indicator

## Short description

Marca o Cloudflare como intermediário não fiável através de cabeçalhos HTTP, endereços IP, DNS e certificados, quando suportado pelo navegador.

## Description

Cloudflare detetado — segundo o modelo de ameaça escolhido, o intermediário é considerado comprometido.

Esta extensão aplica o modelo de ameaça escolhido: o Cloudflare é considerado um intermediário comprometido. Como o Cloudflare termina o TLS do site, a ligação não é de ponta a ponta entre o utilizador e a origem.

### Resultados das verificações

- Cabeçalhos HTTP
- IP da ligação principal
- DNS A/AAAA e NS
- Certificado TLS

Nenhum indício de Cloudflare detetado: Nenhuma das verificações disponíveis produziu uma correspondência.

Considere que os dados transmitidos podem estar acessíveis ao Cloudflare. Se for inaceitável, não utilize o site.

Este é o modelo de ameaça escolhido, não uma confirmação técnica de que um servidor específico foi comprometido.

### Indícios detetados

Os registos DNS A/AAAA e NS são pedidos através do Google DNS-over-HTTPS; a resposta pode diferir do DNS do navegador. O IP da ligação principal é fornecido pelo navegador. Um resultado negativo não garante a ausência do Cloudflare.

O Firefox mostra o certificado da ligação TLS real. No Chromium, o suporte de securityInfo depende da implementação do navegador; as restantes verificações continuam se estiver indisponível. Apenas são procuradas menções explícitas ao Cloudflare em Subject/Issuer: uma autoridade de certificação externa não significa a ausência do Cloudflare.

License: MIT.
Privacy policy: https://github.com/someone-ua/cloudflare-indicator/blob/main/PRIVACY.md
Source code: https://github.com/someone-ua/cloudflare-indicator
