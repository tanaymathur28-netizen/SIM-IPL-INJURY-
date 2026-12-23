IPL SIM INJURY DESK - LIVE SHARING VERSION

What it does
- Everyone who opens the site sees the same live injuries (updates by itself every few seconds).
- Only you can spin: click "Admin" at the top right and enter your passcode.
- Data is stored on Netlify, so it stays after you close the page and works from any device.

Deploy (GitHub route, no command line)
1. Make a free GitHub repository and upload everything in this folder (index.html, package.json,
   netlify.toml and the netlify folder).
2. On netlify.com: Add new site > Import an existing project > pick that repository > Deploy.
3. Site configuration > Environment variables > Add a variable:
   Key: ADMIN_KEY    Value: a passcode only you know
4. Deploys > Trigger deploy > Deploy site (so it picks up the passcode).
5. Open the site, click Admin, enter the passcode. Done.

Deploy (command line route)
1. Install Node.js, then:  npm install -g netlify-cli
2. In this folder:  npm install
3. netlify deploy --prod      (create a new site when asked)
4. Set ADMIN_KEY as in step 3 above, then run  netlify deploy --prod  once more.

Notes
- Dragging the folder into Netlify Drop will NOT work, because it does not run the storage function.
- Use the same passcode every time. Anyone with it can edit the injuries, so keep it private.
- Squads page > Export data gives you a backup file at any time.
