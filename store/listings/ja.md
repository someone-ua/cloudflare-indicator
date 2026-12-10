# Cloudflare Indicator

## Short description

HTTPヘッダー、IPアドレス、DNS、証明書を使用して、ブラウザーが対応する場合にCloudflareを信頼できない仲介者として表示します。

## Description

Cloudflareを検出しました。選択した脅威モデルでは仲介者は侵害されていると見なされます。

この拡張機能は選択した脅威モデルを適用し、Cloudflareを侵害された仲介者と見なします。CloudflareがサイトのTLSを終端するため、接続はユーザーとオリジン間のエンドツーエンドではありません。

### 確認結果

- HTTPヘッダー
- メイン接続のIP
- DNS A/AAAAおよびNS
- TLS証明書

Cloudflareの指標は検出されませんでした: 利用可能な確認のいずれでも一致しませんでした。

送信データはCloudflareからアクセス可能であると想定してください。許容できない場合はサイトを使用しないでください。

これは選択した脅威モデルであり、特定のサーバーが侵害されたという技術的な確認ではありません。

### 検出された指標

DNS A/AAAAおよびNSレコードはGoogle DNS-over-HTTPSで取得します。応答はブラウザーのDNSと異なる場合があります。メイン接続のIPはブラウザーが提供します。否定的な結果でもCloudflareが存在しないことは保証されません。

Firefoxは実際のTLS接続の証明書を表示します。ChromiumではsecurityInfoの対応がブラウザーの実装に依存し、利用できなくても他の確認は続行されます。Subject/IssuerにCloudflareが明示されている場合のみ照合します。第三者の認証局でもCloudflareがいないとは限りません。

License: MIT.
Privacy policy: https://github.com/someone-ua/cloudflare-indicator/blob/main/PRIVACY.md
Source code: https://github.com/someone-ua/cloudflare-indicator
