# GitHub'a Yükleme Rehberi

## Adım 1: GitHub Deposu Oluşturma

1. GitHub'da oturum açın
2. Sağ üst köşedeki "+" işaretine tıklayın
3. "New repository" seçin
4. Repository adı: `facebook-screenshot-generator`
5. Açıklama: "Gerçekçi Facebook gönderileri oluşturun ve PNG formatında indirin"
6. Public veya Private seçin
7. "Create repository" butonuna tıklayın

## Adım 2: Projeyi GitHub'a Yükleme

### PowerShell ile:

```powershell
# Proje klasörüne gidin
cd facebook-screenshot-gen

# Git deposu başlatın
git init

# Dosyaları ekleyin
git add .

# İlk commit
git commit -m "Initial commit: Facebook Screenshot Generator"

# GitHub deposunu ekleyin (YOUR_USERNAME yerine kendi kullanıcı adınızı yazın)
git remote add origin https://github.com/YOUR_USERNAME/facebook-screenshot-generator.git

# Ana branch'i main olarak ayarlayın
git branch -M main

# GitHub'a yükleyin
git push -u origin main
```

## Adım 3: GitHub Pages ile Yayınlama (Opsiyonel)

1. Repository sayfanızda "Settings" sekmesine gidin
2. Sol menüden "Pages" seçin
3. "Source" bölümünde "GitHub Actions" seçin
4. Aşağıdaki workflow dosyasını oluşturun

### `.github/workflows/deploy.yml` dosyası:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: ['main']
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 18
      - run: npm install
      - run: npm run build
      - uses: actions/upload-pages-artifact@v2
        with:
          path: ./dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v2
```

## Adım 4: Vite Yapılandırması (GitHub Pages için)

`vite.config.ts` dosyasını güncelleyin:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/facebook-screenshot-generator/', // Repository adınız
})
```

## Notlar

- Repository adınızı kullanırken boşluk yerine tire (-) kullanın
- Private repository seçerseniz GitHub Pages özelliği GitHub Pro gerektirir
- İlk deployment 2-3 dakika sürebilir

