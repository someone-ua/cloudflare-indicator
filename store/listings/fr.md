# Cloudflare Indicator

## Short description

Marque Cloudflare comme un intermédiaire non fiable à partir des en-têtes HTTP, des adresses IP, du DNS et des certificats, si le navigateur le permet.

## Description

Cloudflare détecté : selon le modèle de menace choisi, l’intermédiaire est considéré comme compromis.

Cette extension applique le modèle de menace choisi : Cloudflare est considéré comme un intermédiaire compromis. Comme Cloudflare termine la connexion TLS du site, celle-ci n’est pas de bout en bout entre vous et l’origine.

### Résultats des vérifications

- En-têtes HTTP
- IP de la connexion principale
- DNS A/AAAA et NS
- Certificat TLS

Aucun indice de Cloudflare détecté: Aucune des vérifications disponibles n’a produit de correspondance.

Considérez que Cloudflare peut accéder aux données transmises. Si cela est inacceptable, n’utilisez pas ce site.

Il s’agit du modèle de menace choisi, et non de la confirmation technique qu’un serveur particulier a été compromis.

### Indices détectés

Les enregistrements DNS A/AAAA et NS sont demandés via Google DNS-over-HTTPS ; la réponse peut différer du DNS du navigateur. L’IP de la connexion principale est fournie par le navigateur. Un résultat négatif ne garantit pas l’absence de Cloudflare.

Firefox affiche le certificat de la connexion TLS réelle. Dans Chromium, la disponibilité de securityInfo dépend de l’implémentation du navigateur ; les autres vérifications continuent si elle est indisponible. Seules les mentions explicites de Cloudflare dans Subject/Issuer sont recherchées : une autorité de certification tierce ne signifie pas l’absence de Cloudflare.

License: MIT.
Privacy policy: https://github.com/someone-ua/cloudflare-indicator/blob/main/PRIVACY.md
Source code: https://github.com/someone-ua/cloudflare-indicator
