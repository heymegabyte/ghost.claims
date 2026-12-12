# Align public edge aliases

**Architect:** codex

**Architect Role:** assigned

The estate checks the dashboard liveness and branded PNG at standard paths.
Ghost Signal's existing canonical endpoints are healthy, but the standard
paths return 404. Add aliases in the existing Worker using its shared health
response and existing PNG. Keep the original routes and asset bytes.
