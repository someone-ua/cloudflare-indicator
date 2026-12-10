# Cloudflare Indicator

## Short description

Merkitsee Cloudflaren epäluotettavaksi välittäjäksi HTTP-otsakkeiden, IP-osoitteiden, DNS:n ja varmenteiden perusteella, jos selain tukee sitä.

## Description

Cloudflare havaittu — valitun uhkamallin mukaan välittäjä katsotaan vaarantuneeksi.

Laajennus käyttää valittua uhkamallia: Cloudflare katsotaan vaarantuneeksi välittäjäksi. Koska Cloudflare päättää sivuston TLS-yhteyden, yhteys ei ole päästä päähän käyttäjän ja alkuperän välillä.

### Tarkistusten tulokset

- HTTP-otsakkeet
- Pääyhteyden IP
- DNS A/AAAA ja NS
- TLS-varmenne

Cloudflaren merkkejä ei havaittu: Yksikään käytettävissä oleva tarkistus ei tuottanut osumaa.

Oleta, että Cloudflare voi käsitellä lähetettyjä tietoja. Jos tämä ei ole hyväksyttävää, älä käytä sivustoa.

Tämä on valittu uhkamalli, ei tekninen vahvistus tietyn palvelimen vaarantumisesta.

### Havaitut merkit

DNS A/AAAA- ja NS-tietueet haetaan Google DNS-over-HTTPS -palvelun kautta; vastaus voi poiketa selaimen DNS:stä. Pääyhteyden IP-osoitteen tarjoaa selain. Negatiivinen tulos ei takaa Cloudflaren puuttumista.

Firefox näyttää todellisen TLS-yhteyden varmenteen. Chromiumissa securityInfo-tuki riippuu selaimen toteutuksesta; muut tarkistukset jatkuvat, vaikka se puuttuisi. Vain Cloudflaren eksplisiittiset maininnat Subject/Issuer-kentissä täsmäytetään: ulkopuolinen varmentaja ei tarkoita Cloudflaren puuttumista.

License: MIT.
Privacy policy: https://github.com/someone-ua/cloudflare-indicator/blob/main/PRIVACY.md
Source code: https://github.com/someone-ua/cloudflare-indicator
