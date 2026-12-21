# Changelog

## v2.5.75

**Platform Runtime**
- Separates Windows PHP configuration and clean NTS archives from Ubuntu/Linux PHP templates and shared libraries.
- Keeps Windows executables and redistributables out of Linux packages and Ubuntu shared libraries out of Windows packages.
- Uses the correct native PHP extension and ionCube files for the current platform.
- Isolates bundled Linux PHP CLI and CGI configuration from system PHP settings.
- Uses Linux-specific labels and package-manager guidance for local tools.

**Windows**
- Removes incompatible PHP extension directives from bundled and existing Windows PHP configurations.
- Falls back to File Explorer when opening a folder through the shell fails and displays folder-opening errors.

**Database**
- Uses authenticated queries for MariaDB startup checks and database discovery to avoid unauthenticated TCP probe warnings.

## v2.5.74

**SFTP / FTP**
- Opens upload and download dialogs in the active remote window, including on Windows.
- Adds an Open folder action after downloads and reports local download errors.
- Accepts file URI drops from Linux file managers and makes upload buttons available in remote terminal windows.
- Shows folder scan progress during uploads and downloads, avoids recursive directory-link loops, and preserves nested empty upload directories.
- Prevents FTP connection checks from interrupting file transfers.
- Fixes Windows external editor temporary paths and reports editor launch and auto-upload failures in the active remote window.
- Tracks external editor saves even when the editor replaces the local file.
- Explains the Windows drag-and-drop restriction for elevated applications.

**Database**
- Adds a copy button for database names.

## v2.5.73

**AI Access**
- Shows when MariaDB is offline and keeps project databases and saved database permissions visible.
- Loads database names without scanning table statistics.

**Project Startup**
- Creating a project starts MariaDB and Nginx. PHP, WordPress, and Laravel projects also start the selected PHP-CGI version.
- Reports database creation and service startup failures with the underlying error.
- Handles workspace paths containing spaces in generated Nginx configuration.

**Performance**
- Runs PHP checks and the Windows Visual C++ installer asynchronously so they do not block the main process.
- Shares concurrent MariaDB startup and PHP discovery requests to avoid duplicate work.

## v2.5.72

**SFTP / Terminal**
- Terminal and SFTP/FTP windows reconnect automatically when the connection drops (backoff 1s → 30s, up to 15 attempts), with a live countdown and a "Reconnect now" button; reconnecting resumes as soon as the network comes back
- The terminal keeps its scrollback across reconnects and opens a fresh shell on the same view; typing `exit` offers "Press Enter to start a new shell"
- Dead connections are detected faster (SSH keepalive ~15s) and pushed to the window immediately instead of waiting for the next status poll
- Uploads, file listing and metrics transparently reconnect an open window session instead of failing with "Not connected"

**Uploads**
- Smoother drag and drop: no flickering or stuck highlight, a compact "Drop to upload to /path" banner, and dropping onto a folder row uploads into that folder
- Faster pre-upload checks (one remote listing instead of one round-trip per file) and drops made during a running transfer are queued instead of rejected
- Transfer panel adds "Failed only", "Retry all (N)" and "Dismiss all"; failed files are moved to the top with the error reason shown
- Files that failed because the connection dropped are retried automatically after reconnecting; success/failure counters stay correct after retries

**Release**
- Linux bundled PHP 8.3 moves to Ubuntu security build `8.3.6-0ubuntu0.24.04.14` (the `.13` packages were removed from the archive)
- Builds updated Windows NSIS (`.exe`) and Ubuntu/Debian (`.deb`) installers

## v2.5.70

**UI**
- Projects, Database, SFTP and S3 pages get a List / Grid toggle and a sort menu (A → Z, Z → A, recently opened/connected, newest/oldest, size, running first); the choice is remembered per page
- AI Connect buttons wrap instead of being cut off on narrow windows

**Release**
- Builds updated Windows NSIS (`.exe`) and Ubuntu/Debian (`.deb`) installers

## v2.5.68

**AI Access / MCP**
- AI Connect can now install the ShieldPress MCP server into Cursor (`~/.cursor/mcp.json`) and Claude (`~/.claude.json`) as well as Codex
- Existing MCP servers in those files are preserved; invalid JSON is reported instead of overwritten

**UI**
- Right-click in Debug Logs, code previews and text fields shows Copy / Copy All / Select All
- Settings now detects the OS for the Hosts File entry (Windows `System32\drivers\etc\hosts`, Ubuntu/macOS `/etc/hosts`)

**Release**
- Builds updated Windows NSIS (`.exe`) and Ubuntu/Debian (`.deb`) installers

## v2.5.66

**Node.js**
- Adds a Node.js page in the sidebar: lists listening Node ports (PID, project, command), with Stop for any listed process
- Starts, stops and restarts Node/Next.js project dev servers from the app with a configurable start command and captured logs
- Warns when a project's Node port is already in use; managed Node processes stop when the app quits

**WordPress install**
- Download retries over IPv4 and shows the real network error instead of an empty message
- Uses a unique temp folder per install, handles redirects/HTTP errors, and reports extraction failures instead of hanging the button

**Release**
- Windows build script downloads PHP 8.4.27-1 from `downloads.php.net` and falls back to `archives/` for superseded builds
- Node.js page scans listening ports with a single PowerShell query on Windows
- Builds updated Windows NSIS (`.exe`) and Ubuntu/Debian (`.deb`) installers

**PHP versions**
- Changing a project's PHP version now validates the version and starts its php-cgi (no more 502 after switching)
- PHP versions other than 8.x use their own CGI port range so 7.4 and 8.4 no longer collide

## v2.5.64

**Database / phpMyAdmin**
- Connects phpMyAdmin to ShieldPress's configured MariaDB port and root password, including after password changes
- Adds a direct Remove password action for MariaDB root and updates local project connection strings

**AI Access / MCP**
- Adds one-click installation of the ShieldPress MCP server into the user's global Codex configuration

**Ubuntu Settings**
- Adds a link to open `/etc/hosts` from Settings

**Release**
- Builds updated Windows NSIS (`.exe`) and Ubuntu/Debian (`.deb`) installers

## v2.5.63

**Database / phpMyAdmin**
- Uses the configured MariaDB root password on Linux for database listing, project setup, and service checks
- Keeps the saved root password during startup instead of silently clearing it or attempting an automatic authentication repair
- Updates local MySQL `DATABASE_URL` values in `.env.local` when the root password changes
- Regenerates phpMyAdmin login settings and opens a fresh cookie login session

**AI Access**
- Lists every local database, including databases not attached to a ShieldPress project
- Shows a connection error when the database list cannot be loaded

**Release**
- Builds an updated Ubuntu/Debian `.deb` installer

## v2.5.62

**PHP Security**
- Updates bundled PHP 8.4 to the upstream security release 8.4.27 on Windows and Ubuntu
- Verifies the Linux source archive SHA-256, bundles runtime libraries, and refreshes workspace runtimes
- Stages a clean Windows PHP 8.4 runtime to exclude obsolete DLLs and unsupported extension directives
- Installs the bundled Visual C++ Runtime when the Windows host has a build older than 14.44.35211

**SFTP / SSH**
- Adds Scan LAN with live progress, cancellation, searchable device cards, and connection creation
- Adds encrypted Ed25519 SSH keys in data/ssh-keys with restricted directory and file permissions
- Generates random passphrases and defaults blank key names to the selected VPS name
- Saves passphrases encrypted in Vault; viewing or copying them requires the Vault password again
- Exports encrypted key backups and clears revealed passphrases after 45 seconds
- Uploads the public key, tests key-only authentication, and saves the VPS login in one action
- Preserves existing authorized_keys and re-encrypts saved key passphrases when changing the Vault password

**Release**
- Builds Windows NSIS (.exe) and Ubuntu/Debian (.deb) installers
- Validates the Ubuntu UI, LAN scanning, encrypted backup recovery, and SSH setup against an isolated local SSH server

## v2.5.60

**AI Access / MCP**
- Adds local file and folder resources for MCP uploads, with read-only access to their selected scope
- Adds a Remove action for local resources; saving the policy revokes their access
- Opens the Add folder picker at the system temporary directory (`%TEMP%` on Windows and `/tmp` on Ubuntu/Linux)

**SSH Terminal**
- Reports disk usage for the filesystem containing `/home`, falling back to `/` when `/home` is unavailable

**Release**
- Builds updated Windows NSIS (.exe) and Ubuntu/Debian (.deb) installers

## v2.5.58

**AI Access / MCP**
- Removes the redundant full-access badge from resource cards
- Grants full access within selected resource scopes instead of separate operation checkboxes; existing policies are upgraded when saved
- Adds concrete file writes, deletion, and uploads/downloads between authorized local resources and VPS/SFTP/FTP or S3
- Supports local database changes with a backup when required
- Removes in-app approval for full-access resources; AI asks for necessary confirmation directly in chat
- Reuses pending request IDs, persists execution results, and adds MCP request-status lookup
- Prevents duplicate execution from concurrent approvals and reports missing legacy execution results as unknown
- Adds persistent access with the No expiry session option
- Opens a dedicated AI connection using saved VPS settings without requiring a terminal window
- Runs MCP commands on fresh SSH exec channels without terminal directory state, with optional working directories and separate stdout, stderr and exit status
- Allows SSH execution and inspection when the server does not provide an SFTP subsystem
- Serializes pending request persistence and rechecks authorization before executing approved operations

**Release**
- Publishes updated Windows NSIS (.exe) and Ubuntu/Debian (.deb) installers

## v2.5.57

- Fixes Terminal, SFTP/FTP and S3 windows staying hidden while waiting for `ready-to-show` on Linux
- Publishes updated Windows and Ubuntu installers

- Updates Electron from 28.3.3 to 44.5.1 to address native allocation growth during long-running sessions
- Releases remote connections when their renderer crashes or is destroyed, as well as when the window closes
- Stops terminal output when its destination no longer exists and prevents delayed SSH shell replies from restoring closed sessions
- Requires Node.js 22.12 or newer for source builds

## v2.5.56

**Local services**
- Reconnects to the Nginx process from the same runtime after an unexpected app exit, then reloads its configuration instead of failing on ports already in use
- Prevents repeated Start Nginx actions from launching another copy while Nginx is running

**Release**
- Publishes updated Windows and Ubuntu installers for version 2.5.56

## v2.5.55

**SFTP & SSH Terminal**
- Fixes false "updated while open" warnings that blocked SFTP and Terminal windows after restarting the app
- Checks the actual `app.asar` file on disk instead of Electron's synthetic ASAR `fs.stat` metadata

**Release**
- Publishes updated Windows and Ubuntu installers for version 2.5.55

## v2.5.54

**Crash diagnosis and update safety**
- Detects when the installed app archive changes during a running session and asks for a restart before opening another remote window
- Saves native Electron crash dumps locally without uploading them, and logs remote window creation steps for diagnosis

**Release**
- Publishes Windows and Ubuntu installers for version 2.5.54

## v2.5.53

**SSH Terminal and Remote Files**
- Applies backpressure to SSH terminal output so a busy remote command cannot queue unbounded data in Electron; logs process memory while terminals are open for crash diagnosis
- Opens directory links in Remote Files at their resolved destination, including links to `/`, while rename and delete continue to act on the link itself
- Prevents recursive SFTP deletion from following directory links

**AI Access**
- Counts only selected resources in each tab and moves selected resources to the top
- Adds search by resource name, VPS host/IP, or allowed path
- Shows VPS host/IP and adds copy buttons for resource names and host/IP

**Release**
- Publishes Windows and Ubuntu installers for version 2.5.53

## v2.5.52

- Bounds long-running renderer logs and command history to reduce retained memory
- Limits SQL result output and remote editor files to prevent large reads from exhausting memory
- Cleans up SFTP session state and avoids overlapping SSH status and metrics requests
- Publishes Windows and Ubuntu installers for the 2.5.52 test release

## v2.5.50

**AI Access / Reqnora**
- Adds Debug Logs for AI Access audit events, approvals, command execution, and remote diagnostics
- Adds time-limited “Approve all for this session” mode with automatic expiry and audit logging
- Adds encrypted Reqnora API URL, API key, and webhook-secret settings
- Sends interactive Reqnora approval requests and notifications; polls request status so Mobile approval continues the ShieldPress operation without a second approval
- Supports Reqnora webhook callbacks with timestamp and HMAC signature verification
- Removes the local Pending request when a request is approved or rejected from Reqnora Mobile

**VPS / MCP**
- Adds safe remote command execution behind the explicit Execute capability
- Keeps credentials inside the ShieldPress Credential Vault and never returns them to the AI client

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.50

## v2.5.42

**SFTP / FTP uploads**
- Adds English conflict actions when an uploaded file or folder already exists on the server: `Skip`, `Skip All`, `Overwrite`, `Overwrite All`, and `Cancel`
- Applies the same conflict handling to file picker, drag-and-drop, folder uploads, and Terminal remote-file uploads

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.42

## v2.5.41

**SFTP / SSH connectivity**
- Fixes SSH, SFTP, and Terminal connections failing with "Unsupported algorithm: chacha20-poly1305@openssh.com" on the packaged app, introduced in v2.5.40's broadened algorithm support

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.41

## v2.5.40

**SFTP / SSH connectivity**
- Adds keyboard-interactive authentication fallback so servers that require PAM-style prompts (common on stock Ubuntu/Debian) no longer fail to log in with a correct password
- Broadens accepted key-exchange, host-key, cipher, and HMAC algorithms so older or embedded servers (legacy CentOS/Debian, NAS devices) can still connect
- Adds a Key Passphrase field for encrypted private keys
- Raises the SSH connect timeout for slow or distant VPS connections

**Terminal**
- Fixes garbled output for Vietnamese and other multi-byte UTF-8 text when a character was split across two network packets

**SFTP / FTP transfers**
- Uploads and downloads from the file manager now run with real concurrency instead of one file at a time
- Reduces redundant remote directory checks when many files share the same folder
- Retries a dropped connection with backoff instead of failing after a single attempt
- Fixes upload/download cancel so it no longer affects an unrelated transfer running at the same time

**S3 Bucket Manager**
- Adds multipart upload for files larger than 8 MB, so large backups no longer need to be held entirely in memory and a failed part can be retried on its own
- Streams downloads directly to disk instead of buffering the whole object in memory
- Retries transient network errors and server throttling with backoff
- A failed file no longer aborts the rest of a multi-file upload or download batch
- Fixes Cancel so it no longer affects an unrelated transfer running at the same time

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.40

## v2.5.39

**SFTP remote monitoring and paths**
- Shows the connected VPS IP beside the remote CPU, RAM, Disk, and network meters, with a copy button
- Reduces remote resource polling to once every 5 seconds and keeps the local system monitor at 10 seconds
- Resolves SFTP symbolic-link targets so Remote Files opens and displays the real target path while file operations remain safe

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.39

## v2.5.38

**Uploads**
- Improves drag-and-drop upload reliability for SFTP, FTP, SSH Terminal, and S3 with more stable drop detection on Linux
- Expands S3 drop targets to the upload panel and object list, and resolves local paths with Electron `webUtils.getPathForFile`
- Shows clearer drop feedback while dragging files over remote browser and terminal panes

**Filters**
- Adds Connected and Disconnected filters on the SFTP & FTP page, including clickable status badges on each connection card
- Adds Running and Stopped filters on the Projects page, including clickable status badges on each project card
- Aligns filter controls with search boxes and dropdowns for consistent toolbar height

**Application**
- Enforces single-instance behavior so launching ShieldPress Local again focuses the existing window instead of starting a second copy

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.38
- Contributor: `vithanhlam`

## v2.5.37

**Remote sessions**
- Adds Stop and Cancel controls for uploads in SFTP, FTP, and Terminal file panels
- Adds Open With for every remote file, including `.env`, `backup.env`, and files without extensions
- Shows live SFTP, FTP, and SSH Terminal connection status and reports lost connections

**PHP 8.5 on Ubuntu**
- Prevents bundled PHP from loading the host Ubuntu CGI extension directory
- Removes duplicate PHP extension warnings and ignores unavailable host-only extensions such as mcrypt

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.37
- Contributor: `vithanhlam`

## v2.5.36

**S3-compatible Bucket Manager**
- Adds S3 Bucket configuration under Remote with Vault-protected credentials
- Supports AWS and custom S3-compatible endpoints such as VNG Cloud vStorage
- Uses path-style addressing and preserves the configured provider region for SigV4
- Fixes canonical URI/query signing for `ListObjectsV2` and `GetBucketLocation`
- Adds bucket browsing by folder with the current path, combined folder/file pagination, and refresh
- Adds multi-file and multi-folder upload/download while preserving folder structure
- Adds configurable parallel transfers with progress, current file, count, percentage, Stop, and temporary Activity logs
- Adds multi-selection download/delete with an explicit `DELETE` confirmation
- Adds detailed S3 connection test steps and Debug Logs with HTTP status, response, operation, and request metadata without secret keys

**WordPress / Laravel upload reliability**
- Configures writable PHP upload temp storage and Nginx request temp paths on Ubuntu
- Reports local file permission errors with the affected WordPress/Laravel workspace path
- Keeps large upload limits for image, ZIP, and media uploads

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.36
- Contributor: `vithanhlam`

## v2.5.35

**SFTP / FTP file browser**
- Allows entering a remote path directly in the FTP/SFTP path bar
- Enables editing `.env` and `.env.*` files over both FTP and SFTP
- Adds Ctrl/Cmd-click and Shift-click multi-selection in remote file lists
- Adds batch download and batch delete for selected files and folders
- Requires explicit confirmation before deleting selected remote items

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.35
- Contributor: `vithanhlam`

## v2.5.34

**SFTP / FTP and SSH terminal reliability**
- Keeps an authenticated SSH connection available as Terminal-only when the server rejects the SFTP subsystem
- Shows a clear `SSH only — SFTP unavailable` status instead of reporting a generic SFTP exit-code failure
- Separates SFTP, FTP, and SSH transport handling so unsupported file actions explain what must be enabled

**Sync performance and controls**
- Adds configurable SFTP sync concurrency from 1 to 8 parallel file transfers
- Keeps FTP sync at one transfer per connection for compatibility and stability
- Adds Stop and Close controls to Sync Upload/Download
- Cancels safely while scanning folders or waiting for transfers and reports completed, skipped, and failed counts

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.34
- Contributor: `vithanhlam`

## v2.5.33

**SFTP / FTP remote editor**
- Fixes creating remote files and folders from the browser and Terminal file panels
- Makes the Properties action work from the remote context menu
- Prevents the code editor from closing when clicking outside the editor
- Adds separate Save and Save & Close actions so a file can remain open after saving

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.33
- Contributor: `vithanhlam`

## v2.5.32

**PHP 8.5 on Ubuntu**
- Replaces the broken PHP 8.5.9 bundle (linked against missing `libssl.so.4`) with Ubuntu 26.04's `8.5.4-0ubuntu1.2`
- Re-syncs workspace PHP runtimes when a bundled binary fails to start or the package marker changes
- Falls back to system `php-cgi8.x` when a bundled binary cannot load
- Stops repeating the same PHP probe warning on every status poll

**Laravel / Node tools**
- Fixes `npm install` / `npm run dev` buttons doing nothing on Ubuntu when `x-terminal-emulator` is Terminator (rejected gnome-style `--` args)
- Opens the project `www` directory correctly across Ptyxis, GNOME Terminal, Terminator, Konsole, and other common Linux terminals
- Hardens the Windows launcher with an explicit window title and `/D` working directory for Command Prompt
- Loads nvm/fnm/asdf (interactive bash + PATH bootstrap) so `npm` is found when the app is started from the GUI

**Performance**
- Stops blocking the Projects list on recursive disk size walks; sizes load asynchronously after cards render
- Caches the project list for 2 seconds and invalidates it on create/delete/start/stop/settings/star changes
- Measures project size with `du -sb` on Linux (Node walk fallback) and keeps size cache for 10 minutes
- Rebuilds service buttons and the tray menu only when service status actually changes
- Pauses service/system polling while the window is hidden
- Streams live log lines to the renderer only on the Debug page
- Lowers SFTP remote metrics polling to 5s and caps xterm scrollback at 2000 lines

**Developer experience**
- Makes `npm start` / `npm run dev` work on Ubuntu by launching Electron with `--no-sandbox` (avoids the unconfigured `chrome-sandbox` SUID abort after a plain `npm install`)

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.32
- Contributor: `vithanhlam`

## v2.5.31

**Credential Vault security**
- Adds changing the Vault Master Password from the SFTP & FTP page
- Re-encrypts all saved SSH/FTP passwords without changing the passwords on remote servers
- Verifies staged credentials before committing the change and automatically rolls back on failure
- Preserves a recovery transaction if the application is interrupted during a Vault password change

**Windows installer safety**
- Stops the installer and updater from asking to delete or recursively removing project workspaces

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.31
- Contributor: `vithanhlam`

## v2.5.30

**Database security and credentials**
- Adds a Database page control for changing the MariaDB `root` password
- Shows whether root currently has a password or requires no password
- Allows intentionally setting an empty root password on both Ubuntu and Windows
- Synchronizes root credential changes to local WordPress and Laravel projects

**Laravel installation**
- Fixes Laravel `.env` generation when `DB_*` entries are commented out in `.env.example`
- Prevents Laravel from falling back to port `3306`, database `laravel`, or an empty password

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.30

## v2.5.29

**Remote session lifecycle**
- Adds a main-process SessionManager so Terminal, SFTP, and FTP sessions use unique IDs and no longer reuse stale shells or sockets
- Closing a Terminal, SFTP, or FTP window disconnects and destroys the matching session
- Cleans up remaining remote connections on app quit and vault lock
- Fixes Disconnect so the connection card returns to Connect after the session is closed

**Multi-window SFTP / FTP / Terminal**
- Opens Files, Terminal, and FTP sessions in dedicated BrowserWindows instead of modals
- Each Open creates a new window and session; closing the window disconnects that session only
- Connection actions are labeled Files, Terminal, Sync Up, Sync Down, and Setting

**File Browser & Terminal files**
- File lists use Name, Size, Modified, and Permissions, with User/Group in the Terminal file panel
- Adds sortable Modified and User/Group columns, thicker horizontal scrollbars, and Shift+wheel horizontal scrolling
- Improves drag-and-drop uploads with Electron `webUtils.getPathForFile`, wider drop targets, and clearer drop feedback
- Expands the remote context menu with Open, Edit, Upload Here, Copy Relative Path, and Properties

**Monaco file editor**
- Replaces the plain textarea editor with Monaco (line numbers, syntax highlighting, find/replace, minimap)
- Opens the editor in a near full-screen modal with language detection by file extension
- Validates JSON and PHP (`php -l`) before save and blocks writing when syntax errors are found
- Creates `.shieldpress/backups/` copies before overwriting sensitive files such as `wp-config.php`, `.htaccess`, and `nginx.conf`

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.29

---

## v2.5.28

**SFTP & FTP file management**
- Adds rename for remote files and folders in File Browser, SSH Terminal file panel, action buttons, and the right-click menu
- Adds **F2** to rename the selected item; files highlight only the base name (extension stays editable)
- Click a row to select it; double-click a folder to open it
- Shows delete progress when removing folders, including a live item count and current path
- Blocks repeated delete clicks while a folder delete is still running
- Recursively deletes FTP folders with progress feedback instead of waiting silently

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.28

---

## v2.5.27

**SFTP & FTP file management**
- Adds a Permissions column with symbolic and chmod values for both SFTP and FTP listings
- Shows Name, Type, Size, Chmod, User, Group, and Actions as separate columns in the SSH Terminal file manager
- Downloads individual files or complete folders with overwrite/merge confirmation and per-file byte progress
- Shows upload and download progress in a shared collapsible panel at the bottom of the remote file browser
- Adds remote create, duplicate, move, download, edit, open-with, copy-path, refresh, and delete actions to the file context menu

**Credential Vault**
- Submits the Master Password with Enter
- Automatically opens the Vault when a locked connection is used from Connect, Browse Files, or Terminal
- Continues the requested action automatically after a successful unlock

**Interface**
- Opens the remote file browser at a wider default size while retaining drag-to-resize controls
- Removes underlines from remote folder names and increases left navigation labels by one pixel

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.27

---

## v2.5.26

**SFTP & FTP**
- Shows hidden files in Browse Files, with a toggle to hide them
- Adds a Type column and click-to-sort by name, type, size, or modified time
- Treats symlink folders as directories so they can be opened
- Deletes a remote folder recursively, including nested `data` directories and directory links

**Projects & SFTP lists**
- Keeps search, filters, and New Project / New Connection on a sticky bar while scrolling
- Aligns the sticky bar flush with the title bar

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.26

---

## v2.5.25

**Windows Visual C++ runtime**
- Bundles the Microsoft Visual C++ 2015-2022 x64 redistributable and installs it quietly during Setup when the machine is missing a current runtime
- If PHP 8.4/8.5 still cannot load, the app installs the same redistributable automatically instead of only showing an error

**Release**
- Updates the Windows installer to version 2.5.25

---

## v2.5.24

**PHP 8.3 / 8.4 / 8.5**
- Installs ionCube Loader 15.5 with the matching Windows package: VC16 NTS for PHP 8.3, VC17 NTS for PHP 8.4 and 8.5
- Installs Linux ionCube `.so` loaders for PHP 8.3, 8.4, and 8.5
- Bundles PHP 8.5 alongside 8.3 and 8.4 on Windows and Ubuntu
- Probes php-cgi before waiting on ports 9083/9084/9085 so a crashed binary cannot spin CPU and RAM

**Project startup**
- Stops hanging on Windows hosts-file UAC while starting a new project
- Adds timeouts around Nginx, MariaDB, and PHP process helpers

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.24

---

## v2.5.23

**SFTP & FTP**
- Stops the main-process crash dialog when connecting to a VPS that drops the SSH socket (`write EPIPE`)
- Uploads dropped folders recursively instead of creating an empty remote directory
- Asks before overwriting files and merges into an existing remote folder
- Shows upload file counts, a progress bar, and a per-file success/failure list
- Adds Stop, Retry on failed files, connection-loss handling, and a collapsible panel after a successful upload
- Shows CPU core count plus RAM and disk capacity next to the live usage meters

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.23

---

## v2.5.22

**SFTP & FTP**
- Shows live CPU, RAM, Disk, and network up/down rates above the OS label in SSH Terminal, with green/yellow/red usage colors
- Moves a connection to the top of the list after Connect

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.22

---

## v2.5.21

**SFTP & FTP**
- Adds a star control on each connection so favorites stay pinned at the top of the list
- Makes the Browse Files and SSH Terminal windows resizable, including a drag handle between remote files and the console
- Removes the unused shield icon from the `shieldpress` quick command
- Replaces the unused terminal shortcut note with copy-on-highlight and right-click paste guidance

**Ubuntu PHP 8.3**
- Bundles PHP 8.3 alongside PHP 8.4 on Ubuntu, while still detecting the distribution PHP 8.5 runtime
- Detects Linux `.so` modules in the extension manager instead of looking only for Windows `.dll` files
- Ships matching Ubuntu modules for MySQL, curl, mbstring, XML, GD, ZIP, Intl, SOAP, SQLite, PostgreSQL, LDAP, GMP, Tidy, BCMath, Bzip2, and OPcache
- Vendors the extra libraries PHP 8.3 still needs on Ubuntu 26.04 so the bundled binary can start

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.21

---

## v2.5.20

**Release Packaging**
- Publishes synchronized Windows and Ubuntu package names for the 2.5.20 release
- Documents the current SFTP/SSH terminal lifecycle and nested file dialogs
- Keeps the release documentation aligned with the application version

---

## v2.5.19

**Modal Layering & Terminal Lifecycle**
- Keeps New File, New Folder, and file editor dialogs above Browse Files and SSH Terminal windows
- Fully stops the remote PTY and disposes Xterm when the Terminal is closed or the user leaves the SFTP page
- Starts every reopened Terminal with a clean session instead of restoring a stale cached interface
- Ignores delayed output from an older SSH shell after a new session has started

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.19

---

## v2.5.18

**Real Interactive SSH Terminal**
- Replaces per-command SSH execution with a persistent `ssh2.shell()` PTY session
- Integrates Xterm.js with `xterm-256color` support, ANSI colors, cursor control, scrollback, selection, and terminal resizing
- Supports native remote-shell Tab completion, command history, interactive prompts, `sudo`, `top`, installers, and the ShieldPress VPS menu
- Sends every keystroke directly to the VPS and keeps Ctrl+Shift+C/V, right-click paste, font sizing, clear, and quick commands
- Adds a prominent `shieldpress` quick command for opening the ShieldPress VPS menu

**Reliable Create File / Folder Dialog**
- Replaces browser-native prompts with an in-app New File/New Folder modal
- Shows the exact destination directory before creation
- Displays a Creating state while the remote operation is running
- Keeps server errors visible inside the modal instead of failing silently
- Uses the same dialog in Browse Files and the Terminal file manager

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.18

---

## v2.5.17

**Verified Remote File & Folder Creation**
- Reconnects automatically before creating files or folders from Browse Files or the Terminal file manager
- Normalizes and validates remote paths before sending mutations to the server
- Verifies that the requested file or folder exists after the server reports success
- Provides clearer server errors when permissions or remote creation fail
- Adds automated SFTP and FTP creation tests, including permission modes and FTP working-directory restoration

**ShieldPress VPS Command**
- Adds `shieldpress` to SSH terminal autocomplete for opening the ShieldPress VPS menu
- Stops showing suggestions once the complete `shieldpress` command is entered so Enter executes immediately

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.17

---

## v2.5.16

**Terminal Input Experience**
- Stops showing autocomplete when a complete command such as `ls`, `pwd`, or `clear` is entered
- Replaces the single-line command input with an auto-growing multiline command editor
- Preserves multiline clipboard content instead of flattening pasted scripts into one line
- Uses Enter to run, Shift+Enter to insert a line break, and Ctrl+Enter to run multiline commands
- Keeps normal cursor movement inside multiline commands without triggering command history

**Remote Linux Detection & Commands**
- Detects the remote distribution, shell, service tools, and package manager through `/etc/os-release`
- Adds tailored commands for Ubuntu/Debian, Fedora/RHEL/CentOS/Rocky/AlmaLinux, Alpine, Arch, and SUSE
- Expands suggestions for networking, archives, permissions, processes, logs, web servers, databases, Redis, and system administration
- Displays the detected remote operating system in the terminal status area

**Portable Remote Connection Data**
- Stores SFTP, FTP, FTPS, SSH usernames, encrypted passwords, and vault metadata under `data/remote-connections/`
- Automatically moves existing connection and vault files into the dedicated portable directory
- Keeps file and directory permissions restricted to the current user on Linux

**Remote File Creation Fixes**
- Creates empty SFTP files through explicit remote file handles and permissions
- Creates empty FTP files through a reliable zero-byte upload
- Restores the FTP working directory after creating a remote folder
- Applies standard permissions when creating SFTP folders

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.16

---

## v2.5.15

**Terminal File Manager Actions**
- Adds the full remote context menu to the file manager beside the SSH terminal
- Supports New File, New Folder, Refresh, Download, Edit, Open With, Copy Path, Duplicate, Move, and Delete
- Keeps terminal-side file actions synchronized with the current remote folder

**Professional Terminal Clipboard & Display**
- Automatically copies selected terminal output to the system clipboard
- Pastes clipboard text into the command line with right-click
- Adds Ctrl+Shift+C and Ctrl+Shift+V terminal shortcuts
- Adds Copy, Paste, Clear, and persistent font-size controls to a compact terminal toolbar
- Preserves command autocomplete and history navigation alongside the new clipboard shortcuts

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.15

---

## v2.5.14

**SFTP & FTP File Context Menu**
- Adds a dedicated right-click menu to the SFTP, FTP, and FTPS remote file browser
- Adds New File, New Folder, Refresh, Download, Edit, Delete, Copy Path, Duplicate, and Move actions
- Supports recursive remote folder duplication on both SFTP and FTP connections
- Prevents duplicate and move operations from overwriting an existing remote destination
- Fixes downloaded file paths on Ubuntu while preserving Windows compatibility

**Selectable External Editor**
- Adds Open With so users can choose a local application for each remote file
- Keeps watching files opened in the selected editor and automatically uploads saved changes
- Retains Open in Default Editor for the existing auto-detected editor workflow

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.14

---

## v2.5.13

**SSH Terminal Autocomplete**
- Adds context-aware Linux command suggestions while typing in the integrated SSH terminal
- Completes live remote file and directory paths for commands such as `cd`, `ls`, `cat`, `cp`, `mv`, and `rm`
- Adds curated suggestions for npm, Composer, Git, Laravel Artisan, WP-CLI, systemctl, logs, and common server tools
- Supports Up/Down selection, Tab or Enter to apply, Escape to dismiss, and mouse selection
- Keeps normal command-history navigation when the suggestion list is closed

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.13

---

## v2.5.12

**SSH Terminal File Manager**
- Adds a remote file manager beside the SSH terminal with responsive two-column layout
- Supports folder navigation, editable path entry, refresh, create folder, file editing, and recursive deletion
- Adds file uploads from the picker and drag-and-drop uploads with overwrite confirmation
- Adds Copy Path actions for files, folders, and the current remote directory
- Keeps the file manager synchronized with the terminal working directory after `cd` commands

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.12

---

## v2.5.11

**SFTP & FTP Credential Vault**
- Replaces hostname-bound password encryption with a portable Master Password vault
- Derives the in-memory encryption key with scrypt and protects credentials with authenticated AES-256-GCM encryption
- Never stores the Master Password and locks saved credentials between application sessions
- Restricts credential files to the current user on Linux and disconnects remote sessions when the vault is locked
- Migrates legacy credentials automatically when they can still be decrypted on the original machine
- Detects credentials copied from another machine that cannot be decrypted and asks the user to enter the password again instead of attempting a blank password

**Ubuntu SFTP & FTP Reliability**
- Fixes SFTP and FTP authentication failing on Ubuntu after moving a workspace from Windows
- Adds optional explicit FTPS/TLS support to protect FTP credentials in transit
- Adds automated encryption, wrong-password, tamper-detection, and vault integration coverage

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.11

---

## v2.5.10

**Ubuntu Installer Reliability**
- Installs the application in `/opt/ShieldPressLocal` so Electron can launch its Chromium sandbox from a path without spaces
- Keeps the desktop name as **ShieldPress Local** and updates the command-line launcher to the new installation path
- Restores the required root ownership and setuid permissions on `chrome-sandbox` after installation
- Removes the obsolete spaced installation directory automatically during package upgrades

**Writable PHP Runtime**
- Copies bundled PHP 8.4 into the workspace runtime before projects start on Ubuntu
- Stores the active `php.ini`, PHP executables, and extensions in a user-writable directory instead of modifying files below `/opt`
- Preserves customized `php.ini` settings while refreshing bundled PHP binaries during application updates
- Fixes Laravel and WordPress project startup failing with `EACCES` while applying upload and execution limits

**Release**
- Updates the Windows and Ubuntu installers to version 2.5.10

---

## v2.5.9

**Windows Workspace Startup Fix**
- Ignores malformed legacy workspace preferences containing only the Windows extended-path prefix
- Converts valid extended-length drive and UNC paths to stable standard Windows paths
- Prevents device paths, drive-relative paths, and incomplete root fragments from reaching workspace initialization
- Allows the app to recover automatically when an old installer restores an invalid `portable.txt`

---

## v2.5.8

**Ubuntu PHP Runtime**
- Adds simultaneous PHP 8.4 and PHP 8.5 support on Ubuntu
- Detects every installed versioned PHP-CGI binary instead of exposing only the system default
- Starts each project with the exact PHP version selected in its configuration
- Prevents a missing PHP version from silently falling back to a different system version

**Release**
- Updates the Windows and Ubuntu release packages to version 2.5.8

---

## v2.5.7

**Project Runtime Reliability**
- Prevents concurrent project and Nginx startup attempts from terminating each other
- Loads Ubuntu project server configurations and FastCGI parameters from explicit runtime paths
- Sends reload and stop signals to ShieldPress's Nginx configuration instead of the system Nginx service
- Reports the actual Nginx startup error when the process exits before binding its ports
- Waits longer for project ports and uses one PHP-CGI listener on Linux to avoid redundant worker failures

**Database Experience**
- Migrates Windows root credentials in WordPress and Laravel projects to Ubuntu's passwordless local MariaDB account
- Detects Ubuntu's system phpMyAdmin installation and activates its Nginx host on demand
- Keeps phpMyAdmin access and error logs inside ShieldPress's user-writable runtime
- Configures local phpMyAdmin authentication for the isolated port 3307 during DEB installation
- Removes stale Windows GSSAPI fallback metadata and limits phpMyAdmin to loopback-only access
- Adds live byte and percentage progress for database imports and exports
- Adds a Show in Folder action when an export completes
- Displays table count and database size in a flexible database list layout
- Identifies databases linked to WordPress projects

**Backup Experience**
- Adds live byte and percentage progress while creating project backups
- Adds real mysqldump progress to the Backup & Stop workflow and reports backup failures
- Disables backup controls while an archive is being created
- Adds Show in Folder actions after database/project backup completion and in the backup list

**Project and SFTP Improvements**
- Displays the total disk usage of every project
- Disables and dims SFTP/FTP sync buttons while synchronization is running
- Stops the sync loading animation and restores controls when synchronization completes
- Uses cross-platform project folder paths for Open Folder and SFTP/FTP sync

---

## v2.5.6

**Ubuntu Workspace Migration**
- Migrates Windows workspaces from the system MariaDB port 3306 to ShieldPress's isolated Linux port 3307
- Updates project metadata and local WordPress `DB_HOST` values during migration
- Updates Laravel MySQL ports without altering projects configured for PostgreSQL
- Preserves custom database hosts and non-default database ports
- Starts the isolated MariaDB instance without a workspace option file to remain compatible with Ubuntu security confinement
- Runs the system MariaDB binary from the workspace runtime so Ubuntu AppArmor permits user-owned database directories
- Migrates Windows-only MariaDB `gssapi` root authentication to the local Ubuntu authentication scheme on first start

---

## v2.5.5

**Windows Database Fix**
- Fixed MariaDB client commands connecting as `root` without the configured password
- Restored normal MariaDB grant checks when migrating configuration files created by older builds
- Added authenticated database shutdown for the bundled Windows runtime

**Project Website Fix**
- Open Website now starts a stopped project before launching the browser
- Project startup now reports Nginx launch failures instead of marking the project as running
- Project startup now fails with a clear error when the configured website port does not respond
- Browser launch errors are now returned to the interface instead of failing silently

---

## v2.5.4

**Ubuntu Support**
- Added native Ubuntu packaging with DEB and AppImage targets
- Added Linux service discovery for Nginx, PHP-CGI, MariaDB, Redis, and mkcert
- Added an isolated, user-owned MariaDB instance on port 3307 to avoid conflicts with the system database service
- Added standard Linux application icons from 16px through 1024px and corrected GNOME window matching
- Disabled GPU acceleration on Linux to avoid Vulkan startup failures on affected systems

**Workspace Reliability**
- Fixed the Windows startup failure that could occur after selecting a project directory
- Added workspace path validation, atomic preference updates, and recovery from invalid saved paths
- Added support for workspace paths containing spaces

**Cross-Platform Fixes**
- Updated database, backup, clone, project, and service commands for Windows and Linux
- Added automated tests for platform detection, workspace handling, and initial configuration
- Application version is now read directly from package metadata to prevent release version drift

---

## v2.5.3

**About Page**
- Redesigned About page: stack badges (Nginx, MariaDB, PHP, WordPress, Laravel, Node.js/Next.js) and feature highlights grid
- Shows current version with update badge and **Download Update** button when a newer GitHub release is detected

**SFTP & FTP**
- Search and filter controls aligned to the right side of the page header

---

## v2.5.2

**Check for Updates (New)**
- App checks GitHub Releases API 6 seconds after startup (non-blocking, works offline gracefully)
- If a newer version is available, a green **"vX.Y.Z available"** badge appears in the titlebar next to the CPU / RAM monitor
- Clicking the badge opens the GitHub Releases page in the default browser
- Version comparison is semver-aware (major → minor → patch)

---

## v2.5.1

**Fix: Data Directory lost after upgrade**
- Root cause: `customInstallMode` NSIS macro does not run for per-machine installers — `portable.txt` was backed up before uninstall but never restored, so the workspace path was lost on every upgrade
- NSIS fix: restore `portable.txt` inside `customInstall` (runs after file extraction) instead of `customInstallMode`
- App-side safety net: workspace path is now also saved to `%APPDATA%\ShieldPress Local\workspace_path.txt` on every launch and every Settings → Data Directory change
- On startup, if `portable.txt` is missing (e.g. reinstall wipe), the app reads from `%APPDATA%` backup, recreates `portable.txt`, and resumes normally — projects, databases, and config are preserved with zero manual intervention

---

## v2.5.0

**SFTP & FTP — Search & Filter (New)**
- Search bar in the SFTP & FTP page header — filter connections by name, host, or username in real time
- Protocol filter dropdown: show All / SFTP only / FTP only
- "No connections match your search" empty state when filter returns nothing
- Search is preserved when connecting, disconnecting, or deleting connections

**SFTP & FTP — Sync: Changed Files Only (New)**
- New "Sync changed files only" checkbox in the Sync Configuration modal
- Upload: compares local `mtime` against remote `mtime` — skips files where remote is same age or newer
- Download: compares remote `mtime` against local `mtime` — skips files already up to date
- Sync result toast shows skipped file count alongside uploaded/downloaded count

**SFTP & FTP — Local Folder Validation**
- When selecting or pre-filling a local folder for sync, the app validates the path exists and shows file count
- Upload sync validates the local path before connecting — shows an error instead of silently failing
- Inline validation indicator (green check / red warning) appears below the Local Folder field

**SFTP & FTP — Auto-Reconnect**
- Connections are now tested before each operation using a lightweight ping (SFTP: `stat /`, FTP: `pwd`)
- If the connection is found dead, the app reconnects transparently before retrying the operation
- Connect button: if an existing connection is stale, it reconnects instead of assuming "already connected"

**SFTP & FTP — Exclude Paths: Expanded Defaults**
- Default exclude list now covers WordPress, Laravel, and Node.js out of the box:
  `.env`, `.env.local`, `.env.production`, `bootstrap/cache`, `storage/logs`, `storage/framework/cache`,
  `storage/framework/sessions`, `storage/framework/views`, `.next`, `dist`, `build`, `__pycache__`,
  `wp-content/cache`, `wp-content/upgrade` (in addition to existing `node_modules`, `.git`, `vendor`, `.DS_Store`)

**Email Testing — SSL / TLS / STARTTLS Support**
- Added Security dropdown: `STARTTLS (587)`, `SSL/TLS (465)`, `None — plain`
- Port 465 now uses implicit TLS (`tls.connect`) — fixes Gmail and other SSL-only SMTP servers that previously hung indefinitely
- Port 587 uses STARTTLS upgrade: connects plain, sends `STARTTLS` after EHLO, then wraps the socket with TLS
- Security mode auto-detected when changing port (465 → SSL, 587 → STARTTLS)
- Connection timeout increased to 20s with a descriptive message (previously timed out silently)
- `security` field persisted in `email_config.json`

**Email Testing — Save Config UX**
- Save Config button shows spinner and is disabled while saving — prevents double-submit

**Cache Management — PHP 8.4 Fix**
- OPcache is enabled by default in PHP 8.0+ — detection logic updated to reflect this:
  treated as enabled unless `opcache.enable=0` is explicitly set (was previously requiring `opcache.enable=1`)
- Extension detection regex now matches both `zend_extension=opcache` and `extension=opcache` (PHP 8.4 accepts both forms)

---

## v2.4.0

**Cloud Backup — Local Folder Sync (New)**
- Replaced OAuth2 Google Drive integration with a simpler local-folder-based approach — no API keys or login required
- Auto-detects installed sync clients: Google Drive for Desktop (registry), OneDrive (registry), Dropbox (`info.json`)
- Detected folders shown as one-click quick-pick buttons in Settings → Cloud Backup Folder
- Per-project backup config: choose which folders to zip, toggle DB export, enable auto-backup on project stop
- "Backup Now" button zips configured folders + exports DB into `BackupFolder / ShieldPress Local / ProjectName / backup_TIMESTAMP`
- Auto-backup to cloud folder triggers when stopping a project with "Backup & Stop" (if auto-backup is enabled for that project)

**Redis Support (New)**
- Download Redis for Windows (tporadowski/redis v5.0.14) directly from the app — no manual install
- Start / Stop / Restart Redis from the Services sidebar (row appears automatically once Redis is installed)
- Flush all Redis keys with one click
- Configure Redis port (default 6379) with app restart
- Redis status card in Cache Management page: version, uptime, connected clients, memory usage
- Redis included in graceful app shutdown (stopAll)

**WordPress Reinstall Protection (New)**
- WordPress modal now shows a green "WordPress is installed" badge when `wp-config.php` is detected
- Install button is hidden when WordPress is already installed
- "Reinstall" button shown with a clear warning — requires explicit confirmation before overwriting

**Cache Management — Bug Fixes**
- OPcache status now reads `php.ini` directly (PHP CLI cannot access CGI process shared memory — previous approach was inaccurate)
- Status display shows each PHP version's OPcache config: enabled state, memory allocation, max files, revalidate interval
- "Reset OPcache" now restarts PHP-CGI processes to actually clear the cache (previously called `opcache_reset()` via CLI which had no effect on the web server)
- Fixed WordPress cache flush, transient delete, and rewrite flush — all were using wrong parameter name (`cmd` instead of `command`) causing silent failures

---

## v2.3.0

**Microsoft Store Compliance**
- Clean uninstall: installer now asks to remove `ShieldPress_Project` data folders on all drives (C/D/E/F) during uninstall — passes Microsoft Store policy 10.2.7
- Removed Google Drive Backup plugin (not yet ready)
- Removed license/activation UI — all plugins are free, license backend kept for future use

**Vietnamese Input Fix (Production Build)**
- Fixed IME (Unikey/Telex) not working in input fields when app is built as exe
- `before-input-event` now skips IME composition events (`isComposing` / `Process` key)

**Disk Monitor Fix**
- Disk usage in titlebar now shows the drive where projects are stored (`PROJECTS_DIR`) instead of always showing the app data drive

**UI Fix**
- Shutdown overlay: power-off icon no longer spins

---

## v2.2.0

**GitHub Integration — First-Time Setup (New)**
- GitHub credentials configuration in Settings: username, email, Personal Access Token
- One-click link to create a GitHub PAT with correct scopes
- Token encrypted with AES-256-GCM, stored securely
- Auto-configures `git config --global` and `git credential.helper store`
- Token verification via GitHub API on save
- First-time prompt: clicking Git Push without credentials redirects to Settings

**Git Push — Full Sync Commands (New)**
- Pull from remote (git pull)
- Quick command buttons: status, log, diff, branches, remotes, stash, fetch
- Custom git command execution
- Clone repository into project

**Config Editor — Search & Line Numbers (New)**
- Search bar with Next/Previous match navigation
- Line numbers shown alongside the editor
- Cursor position display (Line X, Col Y)

**PHP Path — System PATH Integration**
- PHP path setting now adds PHP to Windows PATH environment variable
- Run `php` commands from any terminal without path issues

**System Monitor (New)**
- Real-time CPU, RAM, Disk usage displayed in titlebar
- Color-coded health indicators
- Disk stats cached every 30s to minimize overhead

**Cache Management (New Page)**
- PHP OPcache: view status (memory, hit rate, cached scripts), reset, enable/disable
- WordPress Cache: flush WP cache, delete transients, flush rewrite rules per project
- Project Cache Cleanup: clean cache dirs, delete node_modules, delete vendor
- Nginx & PHP: restart services, clear nginx logs

**Backup Full — Smart Excludes**
- Auto-excludes heavy directories per project type:
  - WordPress: node_modules, .git, wp-content/cache, wp-content/upgrade
  - Laravel: node_modules, vendor, .git, storage cache dirs
  - Node.js/Next.js: node_modules, .git, .next, dist, build

**Performance Optimizations**
- Log buffer capped at 500 lines
- Disk stats cached with 30s TTL
- System monitor polls every 10s

---

## v2.1.0

**Project Card UI**
- Project type icon moved to the right side of the card for cleaner layout

**Right-Click Context Menu on Projects (New)**
- Right-click any project card to access quick actions: Start/Stop, Open Website, Open Folder, Open in Editor, Debug Logs, Settings, Task List, Delete
- Right-click elsewhere shows the global Services & Quick Actions menu

**Open in Editor — Vietnamese Input Fix**
- Fixed VS Code and other editors not accepting Vietnamese (IME) input when opened from ShieldPress
- Changed from `exec()` to `spawn()` with proper process detach for better editor integration

**Git Push to GitHub (New)**
- Push project code to GitHub directly from the app
- Per-project git configuration: repository URL, branch, include/exclude paths
- Default exclude paths per project type:
  - WordPress: `wp-content/cache`, `wp-content/uploads`, `node_modules`, etc.
  - Laravel: `vendor`, `node_modules`, `storage/logs`, `.env`, etc.
  - Node.js/Next.js: `node_modules`, `.next`, `dist`, `.env`, etc.
- Default include paths for WordPress: only `wp-content/plugins` and `wp-content/themes` (customizable)
- Commit & push with custom message, view recent commits and git status
- `.gitignore` auto-generated from exclude paths

**PHP Path Setting (New)**
- Configure a custom PHP executable path in Settings for CLI commands
- Browse and select any `php.exe`, or leave empty to use bundled PHP

**Database Terminal (New)**
- Run SQL queries directly in the app with a built-in terminal
- Command history with Up/Down arrow keys
- Quick command buttons: SHOW DATABASES, SHOW TABLES, PROCESSLIST, VERSION, etc.
- Vietnamese (IME) input supported

**Database — Auto-Start MariaDB**
- Creating a new database now auto-starts MariaDB if it's not running

**Clone WordPress — WordPress-Only Filter**
- Source project selection now only shows WordPress/PHP projects
- Backend verifies `wp-config.php` exists before cloning (prevents cloning non-WP projects)

**SFTP & FTP — Improved Exclude Paths**
- Exclude paths changed from comma-separated input to multi-line textarea (one path per line)
- Easier to add, view, and manage multiple exclude directories
- Both connection settings and sync config use the new multi-line format
- Passwords remain encrypted with AES-256-GCM

---

## v2.0.0

**Star / Pin Projects (New)**
- Star icon on each project card — starred projects are pinned to the top of the list
- Click to toggle: starred (gold) = pinned to top, unstarred = normal sort by date
- Starred state is saved per project in project.json

**Bug Fixes**
- Fixed Vietnamese (IME) input in Task List — pressing Enter during IME composition no longer submits the form prematurely

---

## v1.1.9

**Open in Editor (New)**
- One-click open project folder in VS Code, Notepad++, Sublime Text directly from project card
- Auto-detects installed editor (VS Code -> Notepad++ -> Sublime Text -> Notepad)
- Configurable custom editor path in Settings -> Code Editor
- Browse and select any .exe editor of your choice

**UI Improvements**
- Window controls (minimize, maximize, close) moved to top-right titlebar
- New ShieldPress branding with updated icon and accent color

---

## v1.2.8

**Extension Manager — Duplicate Fix & New Features**
- Fixed duplicate extension lines in php.ini
- Fixed UTF-8 BOM causing PHP to silently ignore all extensions
- Automatic deduplication on startup
- New "Fix Duplicates" button and "Check Duplicates" diagnostic
- Toggle buttons now show spinner animation while processing

**Custom Extension Detection**
- Extension Manager auto-scans ext/ directory for DLLs not in the predefined list
- Custom extensions appear in a new "Custom" category with a CUSTOM badge

**PHP Version Management (New)**
- Add PHP versions from an existing installation folder
- Remove PHP versions with confirmation
- Auto-configures extension_dir and php.ini for newly added versions

---

## v1.2.7

**Extension Manager — Improved**
- 45+ extensions organized into 10 categories with clear ON/OFF/Not installed states
- "Enable Essentials" one-click button and "Fix extension_dir" tool

**Email Testing (New)**
- SMTP configuration with PHP mail() integration

**SFTP & FTP — Improved**
- Hidden files (dotfiles) now visible in FTP
- External editor support with auto-upload on save
- Drag & drop upload with overwrite confirmation
- Directory memory, SSH Terminal with command history

**Bug Fixes**
- Fixed mysqli PHP extension is not installed error
- Fixed spawn code ENOENT crash when opening external editor
- Data Directory preserved during upgrades

---

## v1.2.6
- Default upload limit increased to 10G
- Project directory named after domain
- phpMyAdmin auto-starts services
- Extension Manager with ionCube auto-installer
- SFTP & FTP Manager

## v1.2.2
- Fixed error when creating project

## v1.2.1
- SSL support via mkcert
- Shutdown progress overlay

## v1.2.0
- PHP 8.4 support, integrated Terminal
- One-click Laravel install, custom MariaDB port
- Auto database backup on stop

## v1.1.9
- WP-CLI, fast WordPress login, project task list

## v1.1.8
- System tray, full backup/restore, clone WordPress
- Tags, search, portable mode, debug log viewer

## v1.0.0
- Initial release
