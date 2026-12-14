# Netlify photo manager setup

The site uses Netlify Functions for the admin API and Netlify Blobs for uploaded
photos and photo records. The Blobs store is shared across deploys, so uploaded
photos remain available after a new site deploy.

## Configure the site

1. Connect the GitHub repository vinaybirla3-sketch/Myshop to Netlify and use
   the repository root as the base directory. The included netlify.toml builds
   the safe public folder and configures the functions folder.
2. In Netlify, open Project configuration → Environment variables and add:
   - ADMIN_USERNAME — for example, admin
   - ADMIN_PASSWORD — choose a private password with at least 12 characters
3. Make sure the variables are available to Functions, then trigger a new
   production deploy.
4. Open the deployed site and use Admin Login. The username and password
   are the values from the Netlify environment settings.

Do not put the password in GitHub or send it in chat. The first password comes
from ADMIN_PASSWORD. After signing in, the Admin panel can change the
password; the new password is stored as a salted PBKDF2 hash in Netlify Blobs.
To reset a changed password, remove the admin/password.json entry from the
site's maa-bhagwati-photo-manager Blobs store, set a new ADMIN_PASSWORD,
and redeploy.

Uploaded pictures are limited to 4 MB each because Netlify Functions have a
6 MB buffered request limit and the browser sends images as Base64 data.

## Local preview

The existing Python server remains available for local use. A fresh checkout
without a local data/admin.json needs ADMIN_PASSWORD set in the shell before
the first Python-server start. Netlify Functions can be previewed with the
Netlify CLI after linking the repository and pulling its environment settings.
