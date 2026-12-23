# Deployment

## Preview locally
Open `index.html` through a local server:

```powershell
cd C:\Users\donad\Downloads\again_website
python -m http.server 4173
```

Then open `http://localhost:4173`.

## GitHub Pages
This is a static site and needs no build workflow. In the repository **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, then `main` and `/(root)`, and save. GitHub serves the root `index.html`; hash navigation works without rewrites.

Before public use:
1. Add a real identity provider.
2. Replace local state with authenticated database calls.
3. Add privacy, terms and cookie disclosures reviewed for the target jurisdiction.
4. Configure report handling and operational moderation.
5. Add monitoring and backup.
6. Run accessibility and security tests.
7. Obtain explicit authorization before publishing or collecting real user data.

## First pilot
Use one city, public venues, manually approved hosts and a small number of circles. Do not launch everywhere at once.
