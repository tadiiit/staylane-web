# API mapping (not yet connected)

Base: https://server.staylane.online. These routes need an X-API-KEY header, so call them
through your own server or proxy, never with a key in the frontend.

- GET /api/public/stays
- GET /api/public/stays/{id}
- GET /api/public/stays/{stayId}/calendar?from&to
- GET /api/public/stays/{stayId}/availability?checkIn&checkOut
- POST /api/public/stays/{stayId}/quote
- POST /api/public/enquiries
- GET /api/public/services, /api/public/services/{id}
- GET /api/public/addons, /api/public/addons/{id}

Request and response fields still need to be taken from the backend documentation.
