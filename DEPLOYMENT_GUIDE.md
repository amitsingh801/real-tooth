# Deployment Guide: Realtooth Landing Page

This package contains everything needed to deploy the Realtooth Dental Clinic landing page onto any web server, shared hosting (cPanel / Plesk / Hostinger / GoDaddy), VPS (Nginx / Apache), or cloud storage.

---

## 📦 Package Contents
- `index.html` - The main landing page document
- `styles.css` - CSS styles and responsive design tokens
- `script.js` - Client-side interactive script (modal, forms, navigation, FAQ)
- `.htaccess` - Apache / cPanel server optimizations (compression, caching, security headers)
- `robots.txt` - Search engine crawler directions
- `sitemap.xml` - XML sitemap for SEO indexing

---

## 🚀 Option 1: Deploying to cPanel / Shared Hosting (Hostinger, GoDaddy, Bluehost, Namecheap)

1. Log in to your **cPanel** dashboard.
2. Open **File Manager**.
3. Navigate to your website's root directory (usually `public_html` or `public_html/your-subdomain`).
4. Click **Upload** and select `realtooth-landing-page-deploy.zip` (or upload the individual files directly).
5. Once uploaded, right-click the zip file in File Manager and click **Extract**.
6. Ensure that `index.html`, `styles.css`, `script.js`, and `.htaccess` are directly inside `public_html/`.
7. Visit your domain in any browser (e.g., `https://yourdomain.com`).

---

## 🚀 Option 2: Deploying to VPS (Ubuntu / Debian with Nginx)

1. Copy the project files to your server directory (e.g. `/var/www/realtooth/`):
   ```bash
   scp -r * user@your-server-ip:/var/www/realtooth/
   ```
2. Configure your Nginx server block in `/etc/nginx/sites-available/realtooth`:
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com www.yourdomain.com;
       root /var/www/realtooth;
       index index.html;

       location / {
           try_files $uri $uri/ /index.html;
       }

       location ~* \.(css|js|png|jpg|jpeg|webp|svg|ico)$ {
           expires 30d;
           add_header Cache-Control "public, no-transform";
       }
   }
   ```
3. Test and reload Nginx:
   ```bash
   sudo nginx -t && sudo systemctl reload nginx
   ```
4. (Optional) Install free SSL using Certbot:
   ```bash
   sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
   ```

---

## 🚀 Option 3: Deploying via FTP / SFTP (FileZilla / WinSCP)

1. Open **FileZilla** or your favorite FTP client.
2. Connect to your hosting FTP host, username, and password.
3. Open the remote folder (e.g., `/public_html`).
4. Drag and drop all files from this folder into the remote directory.
