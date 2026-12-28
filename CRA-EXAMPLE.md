# CRA readiness example: Eclipse Mosquitto 2.1.4

Example on Eclipse Mosquitto (open source), not a client.
Worked as if a manufacturer shipped Eclipse Mosquitto 2.1.4 as its product.
Engineering readiness, not legal advice. Not affiliated with or endorsed by the Eclipse Foundation.

This branch (`cra-example`) is upstream tag v2.1.4 plus the release pipeline of the Gap + fixes package:

- `.github/workflows/cra-release.yml` builds the release image, then RC1 (the image reports the release version), RC2 (a CycloneDX SBOM bound to the release) and RC3 (every known vulnerability has a VEX statement).
- `.cra/vex/` holds the OpenVEX statements for this release.
- `.cra/playbook-24-72.md` is the 24/72-hour reporting playbook (CRA Art. 14).

Changes to upstream files are in the commit history of this branch.
The SBOM, the scan and the VEX of each release are attached to its GitHub release.
The three CRA packages: https://valorhub.eu/cra
Upstream: https://github.com/eclipse-mosquitto/mosquitto. Licence: EPL-2.0 OR BSD-3-Clause, unchanged.
