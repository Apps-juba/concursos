# Meus Estudos

## 1. Banco de dados (Google Planilhas)
1. Crie uma planilha vazia e abra Extensões > Apps Script.
2. Cole `backend/Code.gs`, salve, execute a função `setup` e autorize.
3. Implantar > Nova implantação > App da Web. Executar como: você. Acesso: qualquer pessoa.
4. Copie a URL terminada em `/exec` e cole em `API` no arquivo `docs/index.html`.

## 2. Versão web (GitHub Pages)
1. Crie um repositório e envie o conteúdo desta pasta.
2. Settings > Pages > Deploy from a branch > `main`, pasta `/docs`.

## 3. Android
1. Em `MainActivity.kt`, coloque o endereço do Pages em `SITE` (com `/` no final).
2. Abra a pasta no Android Studio, aguarde o Sync e clique em Run.
3. APK: Build > Generate Signed App Bundle / APK.

## Atualizações
Mudanças no site chegam ao app sozinhas. Para um novo APK, aumente `versionCode`,
assine com a mesma chave e substitua o arquivo no Drive mantendo o mesmo link
(Gerenciar versões).

## Segurança
- Login inicial: admin / 1503. Troque a senha no primeiro acesso.
- Fotos e PDFs ficam no seu Drive; quem tiver o link consegue abrir.
