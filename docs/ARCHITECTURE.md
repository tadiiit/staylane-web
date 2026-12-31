# Architecture

Every route has its own file under src/pages and is lazily loaded (src/app/router.jsx). Shared layouts are in src/components. Business pages hold their text in their own file. Menus read from src/data; if you rename a page, update both.
