# Cloudflare Indicator

## Short description

Marca o Cloudflare como um intermediário não confiável usando cabeçalhos HTTP, endereços IP, DNS e certificados, quando houver suporte do navegador.

## Description

Cloudflare detectado — pelo modelo de ameaça escolhido, o intermediário é considerado comprometido.

Esta extensão aplica o modelo de ameaça escolhido: o Cloudflare é considerado um intermediário comprometido. Como o Cloudflare encerra o TLS do site, a conexão não é de ponta a ponta entre você e a origem.

### Resultados das verificações

- Cabeçalhos HTTP
- IP da conexão principal
- DNS A/AAAA e NS
- Certificado TLS

Nenhum indício de Cloudflare detectado: Nenhuma das verificações disponíveis encontrou correspondência.

Considere que os dados transmitidos podem estar acessíveis ao Cloudflare. Se isso for inaceitável, não use o site.

Este é o modelo de ameaça escolhido, não uma confirmação técnica de que um servidor específico foi comprometido.

### Indícios detectados

Os registros DNS A/AAAA e NS são solicitados pelo Google DNS-over-HTTPS; a resposta pode ser diferente do DNS do navegador. O IP da conexão principal é fornecido pelo navegador. Um resultado negativo não garante a ausência do Cloudflare.

O Firefox mostra o certificado da conexão TLS real. No Chromium, o suporte a securityInfo depende da implementação do navegador; as outras verificações continuam se ele estiver indisponível. Somente menções explícitas ao Cloudflare em Subject/Issuer são comparadas: uma autoridade certificadora externa não significa ausência do Cloudflare.

License: MIT.
Privacy policy: https://github.com/someone-ua/cloudflare-indicator/blob/main/PRIVACY.md
Source code: https://github.com/someone-ua/cloudflare-indicator
