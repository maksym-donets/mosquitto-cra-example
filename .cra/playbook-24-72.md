# 24/72-hour reporting playbook: Eclipse Mosquitto 2.1.4

> Engineering readiness, not legal advice. You decide what is reportable, and you submit.

## Roles

| Role | Name | Contact |
|---|---|---|
| Owner | In this example there is no team: a real maker names an owner and a deputy here. | n/a |
| Deputy | In this example there is no team: a real maker names an owner and a deputy here. | n/a |
| Submits on the single reporting platform | In this example there is no team: a real maker names an owner and a deputy here. | n/a |

Art. 14(1): the manufacturer notifies through the single reporting platform.

## Path A: actively exploited vulnerability

| Clock | What you send | Must contain | CRA |
|---|---|---|---|
| 24 h | Early warning | That the vulnerability is actively exploited, and the Member States where the product is available. | Art. 14(2) |
| 72 h | Vulnerability notification | General information on the product, the nature of the exploit and the vulnerability, corrective or mitigating measures taken and those users can take, and how sensitive you consider the information. | Art. 14(2) |
| 14 days after a fix or mitigation is available | Final report | A description of the vulnerability with its severity and impact, the malicious actor where known, and the security update or other corrective measures. | Art. 14(2) |

## Path B: severe incident

| Clock | What you send | Must contain | CRA |
|---|---|---|---|
| 24 h | Early warning | Whether the incident is suspected to be unlawful or malicious, and the Member States where the product is available. | Art. 14(4) |
| 72 h | Incident notification | General information on the product, the nature of the incident, corrective or mitigating measures taken and those users can take, and how sensitive you consider the information. | Art. 14(4) |
| 1 month after the incident notification | Final report | A description of the incident with its severity and impact, the threat or root cause where known, and the corrective measures applied. | Art. 14(4) |

## When the clock starts

On becoming aware: of the actively exploited vulnerability (Art. 14(2)) or of the severe incident (Art. 14(4)). Write down the date, the time and who became aware.

## Ready before the clock starts

- An SBOM for every release.
- A query that answers "which releases contain component X".
- VEX statements for known findings.

## Rehearsal log

| Date | Scenario | Path | Time to early warning | Time to notification | What to fix |
|---|---|---|---|---|---|
| not rehearsed: no team in this example | | | | | |
