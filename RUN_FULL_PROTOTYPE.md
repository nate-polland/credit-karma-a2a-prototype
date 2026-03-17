# Run the full-length prototype (port 3091)

1. **Open Terminal** and go to this folder:
   ```bash
   cd AI_Externalization/ChatGPT_App/Prep_For_OpenAI_Onsite/prototype
   ```

2. **Start the server:**
   ```bash
   npm run dev:full
   ```

3. Wait until you see **`✓ Ready`** and **`Local: http://localhost:3091`**.

4. **In your browser**, open exactly (copy-paste):
   ```
   http://localhost:3091/
   ```
   No path after the slash. No trailing path like `/full` or `/v2`.

5. **If you still see 404**, in a *second* terminal run:
   ```bash
   curl -s -o /dev/null -w "%{http_code}" http://localhost:3091/
   ```
   - If it prints **200**, the app is fine and the issue is likely browser cache or a different tab. Try a new incognito window or a different browser.
   - If it prints **404**, the server is returning 404; tell us and we can debug further.
