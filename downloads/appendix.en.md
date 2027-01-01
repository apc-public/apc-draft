---
title: Appendix — Anonymity Can Be Added Later; Uniqueness Cannot (APC Preprint v3.2)
---

# Appendix

<p class="meta">Kai Aoki | Appendix v3.2 to "Anonymity Can Be Added Later; Uniqueness Cannot" Preprint v3.2 (January 1, 2027)</p>

This appendix opens with a summary of anticipated questions and answers (Table B1), followed by details of the guarantees (Appendix A), the full Q&A (Appendix B), measurement conditions and numbers (Appendix C), a glossary of terms (Appendix D), and a taxonomy of approaches with a comparison against the strongest rivals (Appendix E). All §, table, and requirement numbers refer to the main paper; the implementation and design notes are published in the author's repository [@apc_dec].

<table class="k idx">
<caption>Table B1. Anticipated Technical Questions and Summary Answers (Details in Appendix B)</caption>
<thead><tr><th>Q</th><th>Topic</th><th>Summary Answer</th></tr></thead>
<tbody>
<tr><td>1</td><td>Why now?</td><td>Generative AI turned attacks once hand-built by a few experts into work anyone can run</td></tr>
<tr><td>2</td><td>Relation to TLS</td><td>The mirror image of server authentication: present one person's pseudonym (unit of use) instead of a real name</td></tr>
<tr><td>3</td><td>Strengthened rival schemes</td><td>Replaceable under narrow requirements. Only the unique-output type meets the broad requirements that include the cost of real-world deployment; APC is one construction within it</td></tr>
<tr><td>4</td><td>Lineage and novelty</td><td>The cryptographic principle builds on Cinderella; adding a cross-service secret and possession delegation to zkID yields an isomorphic construction</td></tr>
<tr><td>5</td><td>Signing oracle on the current card</td><td>The primary open problem in device-delegation mode; prevented by restricting operation type, caller identity, and target scope</td></tr>
<tr><td>6</td><td>Intermediaries, operators, Privacy Pass</td><td>Current intermediary and external-ledger schemes add a trusted party or require external communication on use</td></tr>
<tr><td>7</td><td>EUDI</td><td>Even single-use credentials fit a single unique slot once bound to a pseudonym derived from the same logical root</td></tr>
<tr><td>8</td><td>Hardware keys and device keys</td><td>They serve as trust anchors if the government performs an in-person identity check at a counter and certifies one per person</td></tr>
<tr><td>9</td><td>Shared fixed signature</td><td>The price of eliminating card taps even on first use; avoidable with protected transfer</td></tr>
<tr><td>10</td><td>Quantum computers</td><td>If the root key is recovered from the public key, past pseudonyms can also be linked</td></tr>
<tr><td>11</td><td>Revocation</td><td>No per-user queries; next-generation credentials require non-revocation proofs against a shared signed revocation list</td></tr>
<tr><td>12</td><td>Multiple root keys</td><td>Each root key yields a distinct pseudonym; each reissuance can add one usable pseudonym for up to \(L\)</td></tr>
<tr><td>13</td><td>Lending and brief delegation</td><td>The slot is shared with the original holder; a delegation can remain valid until the old key's certificate expires</td></tr>
<tr><td>14</td><td>Device compromise, theft, and sale</td><td>The same problem as physical ID theft; the only fundamental fix is a subdermal implant, to which everyone should eventually transition</td></tr>
<tr><td>15</td><td>Issuer retaining key copies</td><td>Requirement 2 rules out the issuer holding the private key, and the user approves any transfer target</td></tr>
<tr><td>16</td><td>Ban scope and wrongful bans</td><td>A ban applies to the pseudonym derived from one root key; the service operator handles appeals and lifting</td></tr>
<tr><td>17</td><td>Identifying real names</td><td>Left to legal process outside the credential infrastructure; holding an opening key gives the government new surveillance power</td></tr>
<tr><td>18</td><td>Web integration</td><td>The default scope is the hostname; multi-tenant deployments define per-tenant scopes separately</td></tr>
<tr><td>19</td><td>Browsing tracking</td><td>Separating authentication paths lets a service choose the boundary of linkability and how fast bans take effect</td></tr>
<tr><td>20</td><td>Trusted setup</td><td>The setup ceremony itself becomes an added trust assumption; transparent proof systems apply to other approach classes too</td></tr>
</tbody></table>

## Appendix A. Details of the Guarantees

Appendix A specifies the guarantee conditions summarized in Table 4 of the main paper for device-delegation mode.

**Assumptions and basis for R1.** The issuer properly generates one key per person. We assume the proof system Vega satisfies knowledge soundness and zero-knowledge [@vega], HMAC acts as a pseudorandom function, and the commitment scheme is hiding and binding. The server computes the registration-message hash \(e\) itself, and the wallet authenticates the target hostname over TLS. The issuer's key generation and the wallet implementation remain trusted. Under these assumptions, deriving a second pseudonym for the same scope requires a different fixed signature under the same root key, yet the fixed signature that passes verification is unique (A.1). Exercising a different root key requires another certificate issued by an allowed certification authority.

### A.1 Unit of Uniqueness and Formalization of Device-Delegation Mode

The unit of uniqueness in R1 is the triple of root key, normalized scope, and acceptance profile. A root key (the private key of the government credential) is the user-authentication private key issued under the physical card's certificate policy; if renewal or reissuance replaces the key, it is treated as a distinct root key. The scope \(\mathit{scope}\) normalizes \(s\) from §5.2 as `dns:<hostname>` (lowercase A-label, without port number or trailing dot), constructed by the wallet from the hostname verified against the server certificate. A service fixes a single acceptance profile (a combination of verification key, certification authority, and whether device tags are enabled) and does not mix modes that derive different pseudonyms. Proof formats that uniquely guarantee the same pseudonym may be used side by side. Each value in device-delegation mode is defined as follows, where \(\mathrm{enc}\) denotes concatenation of 1-byte type, 2-byte length, and value; \(\mathrm{SPKI}(K)\) is the DER encoding of the uncompressed P-256 public key for \(K\); and HMAC denotes HMAC-SHA-256:

$$\begin{gathered} M_{\mathrm{reg}} = \mathrm{enc}(\text{APC-REG-v1}), \qquad M_{\mathrm{bind}} = \mathrm{enc}(\text{APC-BIND-v1},\ \mathrm{SPKI}(K_D),\ \mathit{exp}_{\mathrm{bind}}), \\ \mathit{sid} = \mathrm{SHA256}(\mathrm{enc}(\text{APC-SID-v1},\ \mathit{scope})), \qquad k = \mathrm{SHA256}(\mathrm{enc}(\text{APC-K-v1},\ \sigma_{\mathrm{reg}})), \\ N_s = \mathrm{HMAC}(k,\ \mathrm{enc}(\text{APC-NYM-v1},\ \mathit{sid})), \qquad e = \mathrm{SHA256}(m_D), \\ \text{device tag} = \mathrm{HMAC}(k,\ \mathrm{enc}(\text{APC-DEV-v1},\ \mathit{sid},\ \mathrm{SHA256}(\mathrm{SPKI}(K_D)))) \end{gathered}$$

Here \(\sigma_{\mathrm{reg}}\) and \(\sigma_{\mathrm{bind}}\) are the card's RSA PKCS#1 v1.5 signatures on \(M_{\mathrm{reg}}\) and \(M_{\mathrm{bind}}\), respectively. Given a properly generated key, an encoding fixed down to DigestInfo, and the range check \(0 \le \sigma < n\), the \(\sigma_{\mathrm{reg}}\) that passes verification is unique (trusted uniqueness in RFC 9381's RSA-FDH-VRF [@rfc9381]).

### A.2 Upper Bound on Simultaneously Held Pseudonyms

An attacker has three ways to obtain additional slots within the same system. First, a buyer who acquires a card along with its PIN can produce proofs under the seller's pseudonym. Second, against verifiers that do not check revocation, an old key that can still sign operates alongside a new card as two slots. Third, in device-delegation mode, even after the old key itself can no longer be exercised, a valid delegation obtained beforehand still allows new registrations. Because the card has no internal clock, the delegation expiry \(\mathit{exp}_{\mathrm{bind}}\) (90 days by default) is only self-declared; against a malicious holder, a delegation's validity is bounded only by the expiration date of the old key's certificate.

In a system that tracks one logical root per person in a single ledger, performs replacements of the logical root sequentially (without overlapping issuance), and never reissues a certificate for an old key, the upper bound on concurrently usable pseudonyms can be stated explicitly [@apc_phone]. Let \(L\) be the system's maximum validity period from issuance decision to expiration. Within the same system, acceptance profile, and scope, the number of pseudonyms (slots) usable at time \(t\) per person on the ledger is bounded by \(N(t) \le 1 + M(t)\). Here \(M(t)\) is the number of replacements to a different key for that person during the interval \((t-L,\ t]\); renewals of the same key and delegations from the same key to another device are not counted. A JPKI (Japan's national PKI) certificate remains valid until the holder's fifth birthday after issuance (or sixth when renewed before expiration) [@jpki_period]. In-person counter procedures impose a per-replacement acquisition cost; quantitative measurement of pseudonyms acquired per attacker budget is scheduled for the next phase.

### A.3 Unlinkability and Scope of Disclosure

The service receives only the pseudonym, connection key, device tag, per-registration commitments \(C_1\) and \(C\) (A.4), and lease period [a, b). Pseudonyms and device tags differ across scopes, and connection keys differ across each pair of scope and delegation. Precomputed \(\pi_{S1}\) and \(\pi_{S2}\) are generated with fresh randomness per registration and used once, so identical \(C_1\) and \(C\) are never presented to multiple services. Lease end times constrained by certificate expiration are rounded down to 7-day increments; the issuing system, device tag, and rounded expiry are accounted for as factors that shrink the anonymity set.

### A.4 Delegation and the Three Proofs

The delegation guarantees in Table 4 rest on three proofs presented at registration (Table A1). The registration message \(m_D\) contains a domain-separation string, version number, and operation type, a digest of the acceptance profile, \(\mathit{sid}\), purpose, the hash of \(\mathrm{SPKI}(K_X)\), the lease period, and a TLS exporter value (a 32-byte value derived by both endpoints from that TLS connection). Because the server computes \(e\) itself, a proof cannot be replayed on another service or another connection.

<table class="k">
<caption>Table A1. The Three Proofs (\(C_1\) and \(C\) are hash commitments containing 32-byte randomness)</caption>
<colgroup><col><col style="width:62%"><col style="width:22%"></colgroup>
<thead><tr><th>Proof</th><th>Relation Proven</th><th>Public Inputs / Outputs</th></tr></thead>
<tbody>
<tr><td>\(\pi_{S1}\) (certificate)</td><td>The card's certificate is signed by an allowed CA and satisfies the physical card's certificate policy. Commits the card public key (RSA modulus with verified public exponent 65537) and validity period to \(C_1\)</td><td>\(C_1\)</td></tr>
<tr><td>\(\pi_{S2}\) (card signatures)</td><td>Verifies both signatures under the key committed in \(C_1\) and derives \(k\) from \(\sigma_{\mathrm{reg}}\). Binds \(k\), \(\mathrm{SPKI}(K_D)\), the validity period, and \(\mathit{exp}_{\mathrm{bind}}\) to \(C\) using independent randomness</td><td>\(C_1\), \(C\)</td></tr>
<tr><td>\(\pi_D\) (per registration)</td><td>Opens \(C\) and verifies that \(K_D\) signed \(e\). Proves that the lease period falls within the certificate validity period and \(\mathit{exp}_{\mathrm{bind}}\), and that \(N_s\) and the device tag are correctly derived</td><td>\(C\), \(\mathit{sid}\), [a, b),<br>\(e\), \(N_s\), device tag</td></tr>
</tbody></table>

The server supplies the same \(C_1\) as a public input to \(\pi_{S1}\) and \(\pi_{S2}\), and the same \(C\) to \(\pi_{S2}\) and \(\pi_D\), verifying consistency across proofs (exact byte-level encodings are specified in the normative specification [@apc_dec]). A software key approved by the card is also accepted, without increasing the number of pseudonyms (slots). Device-delegation mode does not rely on device attestation of the delegated device as its basis for uniqueness.

### A.5 Trust, Leases, and Unreflected Revocation Window

Verification uses only shared public parameters (the CA public key and circuit verification keys) and requires no per-user external queries (§6.1 Requirement 4). A lease [a, b) is specified in days (up to 30 days), and the ZK proof checks \(a \cdot 86400 \ge \mathrm{notBefore}\), \(b \cdot 86400 \le \mathrm{notAfter} + 1\), and \(b \le \mathit{exp}_{\mathrm{bind}}\) (where notAfter includes its final second). Because the server checks the pseudonym's status on every request, a ban takes effect immediately from the next request after it is recorded (session resumption and 0-RTT are disabled). Even a revoked old key or its delegation can perform new registrations for leases within those bounds, with total pseudonyms capped by A.2. For next-generation government credentials, verifiers require a non-revocation proof against the latest epoch's signed revocation list for every new registration (§6.1 Requirement 5). {style="text-align:left"}

### A.6 Device Tag

The device tag (A.1) takes a constant value per delegation key strictly within a single scope. Because the service learns only the count of delegation keys and their turnover, device tags are enabled by default. A service can revoke a specific delegation key by specifying the pseudonym and device tag. Since a thief holding a stolen device also holds the same pseudonym, the design notes specify a revocation flow authenticated by a card signature [@apc_dec]. Mixing acceptance with and without device tags does not increase the pseudonym count, but a stolen device could evade revocation by re-registering without a tag; a service therefore accepts only one profile or the other.

## Appendix B. Anticipated Questions and Answers

Each anticipated technical question is answered conclusion-first (see Table B1 for the overview). All competing schemes discussed below are evaluated in their maximally strengthened form (Appendix E).



### B.0 Why APC Is Needed

Q1. Attacks using large numbers of accounts have existed for years. Why is APC needed now? {.q}

Attacks using large numbers of accounts have long existed, yet they used to be hand-built by a small circle of experts. Generative AI has turned them into work anyone can run and is eroding the long-standing defensive assumption that each account is backed by one human's limited throughput (§1). {.a}

Q2. Are existing TLS client certificates (mutual TLS) not enough? {.q}

Not as they stand. TLS required servers to prove their identity, yet today the reverse problem dominates: servers cannot tell clients apart. Reusing a single client certificate exposes the same public key to every server. APC keeps the mutual TLS framework and binds a connection key to a per-service pseudonym to present one person's unit of use (§1, §5.2). {.a}

Q3. If existing schemes—BBS per-verifier pseudonyms, Crescent, Germany's RI, U-Prove, or zkID extended with delegation—are strengthened to the fullest, does APC become unnecessary? {.q}

It can be replaced in functionality—that is, under narrow requirements such as R1–R6. APC is one construction in the unique-output type, and we found no exclusive capability unique to APC compared with the strongest rivals (Appendix E). This paper's contribution lies in formalizing the metric for concurrently held pseudonyms (A.2), comparing approach classes systematically (E.2), demonstrating an implementation on the current My Number Card (§5), and proposing requirements for next-generation government credentials (§6.1). When we account for the cost of real-world deployment—including issuance and counters, deployed devices, freedom of service entry, and authorization relationships with each government—only the unique-output type meets the broad requirements (§4.2, §6). Within the unique-output type, there is no need to insist on an APC-specific construction. {.a}

Q4. Deriving pseudonyms from deterministic signatures goes back to Cinderella, and Estonia has already moved off RSA. With Taiwan's zkID also in place, what is new here? {.q}

The cryptographic principle itself is not new. It builds on Cinderella [@cinderella], and what APC relies on is not determinism of signatures but uniqueness: the property that only one value can pass verification. Adding a cross-service secret and possession delegation to Taiwan's zkID yields a scheme isomorphic to APC's device-delegation mode (E.3). Estonia's move to elliptic-curve cryptography was driven by the ROCA key-generation vulnerability [@ria_roca]. {.a}

Q5. If a malicious app makes the current card sign the fixed string, can it compute the holder's pseudonyms for every service? {.q}

Yes. The current card cannot prevent this attack, and it remains the largest open problem in device-delegation mode. Any app that obtains the PIN and extracts the fixed signature can compute every service's pseudonym and, if it knows the holder's real name, tie all of them to that person (§5.4). Raw signatures—even randomized ones—serve as transferable evidence to third parties [@icao9303]. Next-generation government credentials close this gap on three axes: typed operations restrict what is output, caller authentication restricts to whom it is output, and scope verification restricts for which destination it is output (§6.1 Requirement 3; Germany's eID terminal certificates provide a precedent [@bsitr03110]). Typed operations can be implemented with PLUME [@plume] or a VRF [@rfc9381]. {.a}

Q6. Why not use an intermediary server, an OPRF or external-ledger scheme, or Privacy Pass? {.q}

Current intermediary and external-ledger schemes violate R4 because they require added trust in a registration infrastructure or external communication on use (E.1). A design in which the government itself deduplicates on its ledger, certifies a blinded logical root once, and restricts presentation to anonymous credentials falls under the certified-secret type (E.3). Privacy Pass [@rfc9576] is a downstream mechanism that takes its uniqueness source from elsewhere and can be paired with any of these approaches (Q19). {.a}

### B.1 Comparison with Other Trust Anchors and Approaches

Q7. Can the EU Digital Identity Wallet (EUDI) achieve a unique pseudonym (slot) per government credential and per scope? {.q}

Yes. Batch issuance of single-use credentials is merely a design choice for unlinkability between presentations; any scheme yields a single unique slot once bound to a pseudonym derived from the same logical root (E.1). The EUDI ARF discussion paper also distinguishes per-scope rate-limited pseudonyms [@arf_e], and fixing the slot index of a device-transferable pseudonym secret to one realizes the certified-secret type [@mayrhofer2025] (E.3). {.a}

Q8. Beyond physical cards, could hardware security keys like YubiKeys or smartphone keys also serve as trust anchors? {.q}

Yes. Any device that generates keys inside its chip and supports unique output or per-scope evaluation acts as a trust anchor if the government performs an in-person identity check at a counter and certifies one per person (§6.2). Certification without a counter visit is possible only when the government trusts device attestation and identity verification via existing eKYC, and later certifies one device-generated key or secret per person (§4.2). Keys or passkeys that users can freely buy more of cannot ground uniqueness (E.1). Because Japan's smartphone electronic certificate uses a separate key from the physical card and can be reissued from home, APC targets only the physical card's private key. {.a}

### B.2 Key Lifecycle, Revocation, and Abuse

Q9. Does keeping a cross-service fixed signature in the wallet create too large a blast radius on leakage? {.q}

Keeping the shared fixed signature is the price of avoiding card taps even on first visit to a service without changing the current card or its signing API. If that signature leaks, pseudonyms across all services become linkable, and an attacker who knows the real name can tie them all to that person (§5.4). New registrations still require a valid delegation and delegation key. Next-generation government credentials avoid both card taps and external extraction of a cross-service secret by performing a protected transfer of the logical root into a holder-approved device's secure area (§4.2). {.a}

Q10. If a quantum computer breaks RSA-2048, could past pseudonyms be linked retroactively to real names? {.q}

Yes. An attacker who breaks RSA can recover the private key from a real-name-bound public key, recompute pseudonyms, and match them against past logs (the same holds for elliptic-curve VRFs and PLUME). Computing per-scope values from an independent on-chip secret and authenticating the output with a post-quantum signature [@fips204] prevents recomputing past pseudonyms from the signing key alone, at the cost of trusting the issuer's assurance that the chip behaves honestly (E.2). Publicly verifiable lattice-based VRFs remain an active research topic [@lav2023]. {.a}

Q11. Why not check certificate revocation status on use? {.q}

Per-user queries are excluded because they would notify the government which service the user visits, which conflicts with R4. Moreover, the certificate revocation list (CRL) operated by J-LIS (Japan's national ID issuing agency) is restricted to user-authentication verifiers holding the qualifications, notifications, and access rights specified under Article 36 of Japan's Public Personal Authentication Act [@jlis_cps]. Next-generation government credentials verify non-revocation against the latest epoch's shared revocation list without external queries (§6.1 Requirement 5). Until then, residual use of old keys is accepted within the bound formalized in A.2. {.a}

Q12. How are pseudonyms and bans handled when someone holds multiple root keys due to card reissuance or dual citizenship? {.q}

Each root key derives a distinct pseudonym, and a ban stays with the old key's pseudonym (Table 4). Each reissuance can add one usable pseudonym for the remaining validity of the old key's certificate, up to \(L\) (A.2). Planned renewal of the same logical root produces no new pseudonym (§6.1 Requirement 5). Credentials from two countries yield two distinct pseudonyms if the service accepts both. {.a}

Q13. If someone borrows another person's card for a few minutes and delegates it to their own device, can they keep using that slot long after returning the card? {.q}

Yes, though the slot is shared with the original holder, and a ban caused by the borrower hits the original holder too. Because delegation expiry is self-declared, use can continue until the old key's certificate expires (A.2). By contrast, direct-card mode blocks new registrations after return, and per-scope evaluation prevents generating pseudonyms for unvisited scopes (delegations already obtained for visited scopes can persist). Proving a lower bound on delegation time via a public beacon only helps after the old key stops working, so it was omitted from the default specification [@apc_dec]. {.a}

Q14. If a device holding a government credential is compromised or stolen, can an attacker abuse its signatures? {.q}

Yes. This is fundamentally identical to physical ID theft and lies at a different layer from cryptographic or institutional design. Abuse is limited to the original holder's single slot. Deterrence via PINs, facial recognition, and in-person counter procedures is only an interim compromise; the only fundamental way to sever theft and sale is a subdermal implant of an APC-capable device (implantable chips capable of internal key generation are already commercially available [@vivokey]). For APC to be complete, everyone must eventually transition to a subdermal implant (§7). {.a}

Q15. If the issuer keeps a copy of the private key, can it compute every user's pseudonyms? {.q}

In the current device-delegation mode, a copy of the RSA private key lets its holder compute all pseudonyms. J-LIS's Certification Practice Statement stipulates that private keys are neither escrowed nor backed up [@jlis_cps]. We separate issuer capabilities into three: holding the key, exercising the key, and designating a transfer target to move the logical root upon reissuance. In the certified-secret type, a copy of the signing key cannot derive pseudonyms. Designs that transfer the logical root require holder approval of the destination (§4.2), and Requirement 2 rules out issuer possession of the secret (§6.1). {.a}

### B.3 Design and Implementation Choices

Q16. How far does a ban reach, and how is a user rescued from a wrongful ban? {.q}

A ban reaches only the pseudonym of one root key within a single service; a new key obtained by reissuance receives a separate slot. Because the service operator manages ban state, the operator also handles review and lifting (§6.2). Recourse for a wrongful ban is an appeal to the service operator, not reissuing a government credential. Cross-service bans would sacrifice R2. {.a}

Q17. Should there be a warrant-based mechanism to uncover the real name behind an abusive account? {.q}

Identifying real names should be left to legal process outside the credential infrastructure, such as sender-information disclosure requests to telecommunications carriers [@apc_qa]. Letting the government hold an opening key grants it new surveillance power, and leaking that single key links every user's pseudonyms to real names. Splitting the key with threshold secret sharing still introduces a new trust assumption that the share holders do not collude. {.a}

Q18. Why scope by hostname? Does this work behind CDNs and in Web browsers? {.q}

The current scope is an exact match against the hostname the wallet authenticated over TLS (A.1). Services hosting multiple tenants on one hostname either define per-tenant scopes separately or state explicitly that tenants share one slot. Extensions to aggregate under a parent domain follow WebAuthn's RP ID [@webauthn3] [@apc_dec]. Where a CDN terminates TLS, either the CDN edge verifies registration proofs or it forwards the client certificate to the backend using RFC 9440 [@rfc9440]. In Web browsers, presentation via the Digital Credentials API [@dcapi] pairs with possession proof via WebAuthn or DBSC [@dbsc]. {.a}

Q19. Does integrating at the mTLS layer track even unauthenticated public browsing under the same pseudonym? {.q}

Service operators choose the boundary of linkability and the immediacy of ban enforcement by deciding which operations sit on which authentication path. Separating public browsing onto a path that requires no connection credential keeps browsing unlinked to any pseudonym. Binding protected operations to the connection key makes bans effective immediately upon detection while linking actions within that service. Issuing per-pseudonym tokens [@rfc9576] and redeeming them later on a separate path without the connection key reduces request-to-request linkability, though already-issued tokens remain valid until expiry. {.a}

Q20. Why not use a proof system with a trusted setup, such as Groth16? {.q}

The per-circuit setup ceremony itself introduces an added trust assumption: anyone who learns the ceremony's toxic waste can register forged pseudonyms without a card. To satisfy R4, APC uses Vega, a transparent proof system [@vega]. The trade-off against Groth16 shows up in the presence or absence of a setup ceremony, proof size, proving and verification times, and the cost of rerunning setup whenever circuits change. {.a}

## Appendix C. Measurement Conditions and Numbers

The three proofs of device-delegation mode finish cleanly on a 4-core VM capped at 1 GiB RAM with no swap, and registration with precomputation completes in a median of 1.16 s. Measurements ran on an x86 cloud VM (Intel Xeon Platinum 8559C, 16 vCPU, 31 GiB) using Vega (Hyrax over the T256 curve; the circuit field, i.e., T256's scalar field, is the base field of P-256). Strict performance comparisons with other schemes require measurements under identical conditions.

### C.1 The Three Proofs of Device-Delegation Mode

Measurements used the default configuration (device tag enabled; speed-optimized \(\pi_D\)). Proving time is the median of 5 runs excluding the first; verification time is the median of all 5 runs. \(\pi_{S1}\) and \(\pi_{S2}\) were measured in one session (of five runs) on one VM, and \(\pi_D\) in three sessions across two identically configured VMs; the range for \(\pi_D\) in Table C1 shows the span of medians (for verification time, across two sessions). The three proofs total 817,117 constraints (about 14% of the single-proof reference implementation) and 262,152 B in proof size. The reference implementation (direct-card mode, a single proof) takes 11.7–14.0 s on 1 thread with 5.5 GiB peak memory.

<table class="k">
<caption>Table C1. The Three Proofs (parentheses show constraint counts rounded up to the next power of two)</caption>
<thead><tr><th></th><th>\(\pi_{S1}\) (certificate)</th><th>\(\pi_{S2}\) (card signatures)</th><th>\(\pi_D\) (per registration)</th></tr></thead>
<tbody>
<tr><td>Constraints</td><td>307,754 (\(2^{19}\))</td><td>164,221 (\(2^{18}\))</td><td>345,142 (\(2^{19}\))</td></tr>
<tr><td>Proving time / peak RAM (1 thread)</td><td>3.94 s / 589 MiB</td><td>2.55 s / 314 MiB</td><td>0.61–0.96 s / 398 MiB</td></tr>
<tr><td>Proving time / peak RAM (4 threads)</td><td>1.82 s / 861 MiB</td><td>1.32 s / 449 MiB</td><td>0.34–0.65 s / 561–582 MiB</td></tr>
<tr><td>Verification time (4 threads)</td><td>97 ms</td><td>86 ms</td><td>67–103 ms</td></tr>
<tr><td>Proof size</td><td>93,058 B</td><td>84,382 B</td><td>84,712 B</td></tr>
<tr><td>Proving key (device) / verification key (server), each</td><td>84.5 MiB</td><td>47.6 MiB</td><td>84.4 MiB</td></tr>
</tbody></table>

### C.2 Constrained-Resource Proving and Registration Latency

Generating all three proofs sequentially for one registration on a 4-core VM capped at 1 GiB RAM with no swap completed cleanly at 830 MiB peak RAM (8.2 s total, of which 4.7 s was proving). Measuring connection setup through receipt of the registration response over localhost (TLS 1.3; 4-core wallet, separate 8-core server) across 5 runs—excluding card tap and delegation—yielded a median of 1.16 s with precomputation and 5.29 s when generating all proofs on the fly. Transmitted payload size was 350,046 B (base64-encoded JSON), and server verification took a median of 295 ms wall-clock time and 797 ms CPU time. If every user re-registers every 30 days, a 1-million-user deployment handles roughly 33,000 registrations per day, consuming about 7.4 hours of server CPU time per day.

## Appendix D. Glossary of Terms

<table class="k gl" style="break-inside:auto">
<caption>Table D1. Definitions of Key Terms Used in This Paper</caption>
<thead><tr><th>Term</th><th>Definition in This Paper</th></tr></thead>
<tbody>
<tr><td>Government credential used as a trust anchor</td><td>The foundational credential issued at most one per person by a government after an identity check (in Japan's current system, the physical My Number Card)</td></tr>
<tr><td>Logical root</td><td>A logical origin of uniqueness certified one per person (at most one at a time) by the issuer. Even when placed on multiple physical media, it derives the same pseudonym within a given scope (§6.1 Requirement 1). On the current card, this is the user-authentication private key</td></tr>
<tr><td>Slot</td><td>The administrative unit by which a service counts usage and blocks abusers. Corresponds to one pseudonym uniquely determined by a triple of logical root, scope, and acceptance profile</td></tr>
<tr><td>Pareto frontier</td><td>Under the same assumptions, the set of candidate designs for which no other design is at least as good on every axis and strictly better on at least one</td></tr>
<tr><td>Certified-secret type, unique-output type, device-enforced type, history type</td><td>A taxonomy based on what blocks obtaining a second pseudonym in the same scope: derivation from an issuer-certified secret, a mathematically unique output from a root key, behavioral constraints on a certified device, or the service's own registration history (§3.2, Appendix E)</td></tr>
<tr><td>Liabilities (operational and institutional burden)</td><td>The ongoing costs and responsibilities across issuance, in-person counters, device supply, and law incurred by choosing a given approach (§1, §4.1)</td></tr>
<tr><td>Unique output</td><td>An output for which the value passing verification is uniquely determined by a given key and input, and unpredictable to any third party without the key</td></tr>
<tr><td>Pseudonym secret</td><td>A secret value certified one per person (at most one at a time) while kept hidden from the issuer, used to derive per-scope pseudonyms (certified-secret type)</td></tr>
<tr><td>Secure area</td><td>A tamper-resistant hardware-protected region (such as an SE or HSM) that generates and stores private keys inside a device and runs only internal operations without exposing them externally</td></tr>
<tr><td>Device tag</td><td>An identifier taking a constant value per delegation key within a single scope, used to revoke stolen devices or cap the number of registered devices</td></tr>
</tbody></table>

## Appendix E. Taxonomy of Approaches and Comparison Against the Strongest Rivals

Appendix E supplements §3.2, §4.1, and §4.2 of the main paper. We classify approaches by what stops a second registration for the same scope from the same government credential (E.1). Blocking mechanisms fall into three broad categories: verification equations (certified-secret type and unique-output type), behavioral constraints on certified devices (device-enforced type), and the service's own registration history (history type). We derived the taxonomy's coverage from our requirements and from the prior constructions from 2016 to 2026 that we surveyed [@choudhuri2026]. APC is one construction within the unique-output type, and we found no exclusive capability unique to APC relative to maximally strengthened rivals (E.3).

### E.1 Mechanisms That Block a Second Pseudonym

<table class="idx">
<caption>Table E1. Blocking Mechanisms, Key-Leak Impact, and Requirement Compliance by Approach</caption>
<colgroup><col style="width:30%"><col style="width:30%"><col></colgroup>
<thead><tr><th>Approach (Representative Examples)</th><th>What Blocks a Second Pseudonym / Key-Leak Impact</th><th>Requirement Compliance and Verdict</th></tr></thead>
<tbody>
<tr><td><b>Certified-secret type</b> (BBS per-verifier pseudonyms [@bbspvl], single-slot Crescent [@crescent], EUDI pseudonym proposal [@mayrhofer2025], U-Prove Device pseudonym [@uprove], fixed-scope DAA [@daa2004], Semaphore-style schemes where the government certifies one Merkle-tree leaf per person)</td><td>Proves in ZK that the pseudonym derives from a secret the issuer certified one per person. On leakage, pseudonyms can be linked, but the pseudonym count does not increase</td><td>Remains a candidate. Includes designs where an existing issuer certifies a single logical root via its ledger</td></tr>
<tr><td><b>Unique-output type</b> (Cinderella, Taiwan zkID, APC)</td><td>Mathematically unique output from the root key (RSA PKCS#1 v1.5 signature on a fixed string, VRF). On leakage, pseudonyms can be linked, but the pseudonym count does not increase</td><td>Remains a candidate. Implementable on the current card without issuing any additional credential. First choice for deployment today (§4.2)</td></tr>
<tr><td><b>Device-enforced type</b> (Germany's RI and Smart-eID [@tr03127], on-chip PRF + arbitrary signature)</td><td>A certified device refuses to compute outside its prescribed protocol. Compromising the device or a device-certification key increases the pseudonym count</td><td>Remains a candidate. Requires a chip-behavior certification regime and an authorization infrastructure</td></tr>
<tr><td><b>History type</b> (The service's own registration table, e.g., proving in ZK that no row of a recipient-hidden table belongs to oneself)</td><td>Finalized registration history. Tampering with or rolling back the table increases the pseudonym count</td><td>Adds no third party. The full-table matching construction requires sending matching data for every registered user to the wallet and is ruled out at APC's target scale (§4.2)</td></tr>
<tr><td colspan="3"><b>Approaches Excluded for Violating Requirements</b></td></tr>
<tr><td>External ledgers, threshold OPRF, intermediaries (World ID 4.0 [@worldid4], Self's Legacy design, ZKPassport salted mode, Japan's Digital Authentication Service [@jp_auth_app])</td><td>Registration history or evaluation keys held by external entities</td><td>Violates R4: relies on an external registration ledger or TEE, online threshold operators, or government contact on use</td></tr>
<tr><td>Pseudonyms derived from card-face data or public keys (standard ZKPassport, \(H(pk, s)\))</td><td>—</td><td>Violates R2: issuers or eKYC providers who know the input can link pseudonyms</td></tr>
<tr><td>Freely generated user keys (passkeys), schemes seeded by randomized ECDSA signatures</td><td>—</td><td>Violates R1: users can repeatedly generate distinct pseudonyms (attestation proves only that a key resides in a genuine secure area)</td></tr>
<tr><td>ZK attribute presentation alone (zk-creds, Longfellow), batch-issued single-use credentials (German PID [@de_pid])</td><td>—</td><td>Violates R1: pseudonyms are not bound to a single logical root. Once bound, they fall into one of the four types above</td></tr>
<tr><td>Biometrics, phone numbers, payment instruments</td><td>—</td><td>Unsuitable as pseudonym seeds, or one person can hold multiples. Biometrics can still serve for duplicate checks at enrollment</td></tr>
</tbody></table>

These approaches can be combined. For example, storing a certified secret inside a secure area that participates in generating the pseudonym proof (as in U-Prove's Device pseudonym) pairs the mathematical guarantee of the certified-secret type with hardware isolation in the secure area.

**Approaches that become viable under relaxed requirements.** If contacting the government on first registration is allowed, the government can run a blind evaluation over a user's certified secret, though registration timestamps concentrate at the government. Losing the secret also prevents recovering prior pseudonyms (slots), and recovery from the holder's records alone conflicts with strong R2. If permanent bans are dropped in favor of per-epoch rate limits, per-epoch token schemes (Privacy Pass [@rfc9576], k-times anonymous authentication) work well. Finally, if target scopes are restricted to a finite set fixed at issuance, pre-issuing per-scope credentials eliminates any cross-service secret, at the cost of fresh issuance whenever a new service joins.

### E.2 Trade-Offs Across Approach Classes

<table class="idx">
<caption>Table E2. Trade-Offs Across Approach Classes (top four rows: cryptographic axes; bottom six rows: administrative, institutional, and industrial axes)</caption>
<colgroup><col style="width:15%"><col style="width:28%"><col style="width:29%"><col></colgroup>
<thead><tr><th>Axis</th><th>Certified-Secret Type</th><th>Unique-Output Type</th><th>Device-Enforced Type</th></tr></thead>
<tbody>
<tr><td>Key-leak impact</td><td>Pseudonyms can be linked, but the pseudonym count does not increase</td><td>Pseudonyms can be linked, but the pseudonym count does not increase</td><td>Pseudonym count can increase (leaking a shared device-certification key allows minting many pseudonyms)</td></tr>
<tr><td>Medium or possession-key renewal</td><td>Carrying over the pseudonym secret keeps the same slot</td><td>Protected transfer of the same logical root keeps the same slot; replacing with a different key opens a new slot</td><td>Protected transfer between certified devices keeps the same slot</td></tr>
<tr><td>Cross-service secret (R6)</td><td>Exposed to software if transferable across devices; staying inside the secure area requires split proving</td><td>Contained if evaluated per scope on chip; exposed to software on the current card when avoiding first-use taps</td><td>Contained inside the chip</td></tr>
<tr><td>Post-quantum security</td><td>Migrate pseudonym derivation, signatures, and proof system to post-quantum primitives</td><td>Publicly verifiable post-quantum unique outputs remain in research [@lav2023]</td><td>Needs post-quantum PRF and signatures plus anonymous presentation that hides device identity</td></tr>
<tr><td>Issuance flow and state management</td><td>Blind certification binding the secret and matching on renewal (supports online delivery)</td><td>Technically buildable on the current card; next generation adds typed operations to the spec</td><td>Implement per-scope computation on chip and certify chip behavior</td></tr>
<tr><td>In-person counter load</td><td>Secret carryover procedures on loss; operational policy on issuing a fresh secret when both old credential and recovery method are lost</td><td>Existing municipal-office counters (JPKI) handle key replacement and renewal; PINs can be reset via smartphone booking and convenience-store kiosks [@jpki_pin]</td><td>Device replacement, revocation procedures, and protected-transfer intake</td></tr>
<tr><td>Medium procurement</td><td>Medium-agnostic (compatible hardware needed if stored in a secure area)</td><td>Card procurement, replacement cycles, and implementation cost of new operations</td><td>Procurement of certified chips, manufacturing and firmware audits, continuity planning for vendor exit</td></tr>
<tr><td>OS vendors and device certification</td><td>Requires exposing split-proving APIs and certifying the secure area when storing the secret there</td><td>Current delegation exports the fixed signature to software; next generation needs protected transfer, per-scope evaluation, and secure-area certification</td><td>Exposing computation APIs, scope/verifier authorization infrastructure, and inter-secure-area transfer</td></tr>
<tr><td>Law and regulation</td><td>Legal basis and operating rules for certifying, carrying over, and recovering secrets</td><td>Terms of use for JPKI-derived ZK presentation, alignment with verifier rules and revocation handling</td><td>Legal basis for chip-behavior certification and operating the authorization infrastructure</td></tr>
<tr><td>User inclusivity</td><td>Software implementations work on PCs and phones, but secure storage and recovery remain hard</td><td>Physical card plus reader as baseline; device delegation removes daily card taps</td><td>Physical card plus reader, or compatible smartphones</td></tr>
</tbody></table>

All three classes preserve bans across changes of physical medium if the logical root carries over. The decision criteria for choosing among them are given in §4.1 of the main paper. Table 2 of the main paper compares freedom of service entry, deployed base, and ease of changing the pseudonym-generation method.

**Intrinsic liabilities.** Whenever a replacement creates an independent logical root, pseudonyms switch under every approach. Stopping new registrations from an old logical root requires distributing and verifying revocation data (current APC cannot distribute revocation lists and accepts the residual-use risk bounded in A.2). Similarly, upgrading a smartphone does not add pseudonyms if the same logical root migrates; if a fresh logical root is reissued instead, that reissuance procedure sets the cost of acquiring an extra slot.

### E.3 Reassessment Against the Strongest Rivals and Two Configurations on the Current Card

<table class="idx keep">
<caption>Table E3. Comparison Against the Strongest Rivals (taxonomy follows E.1)</caption>
<colgroup><col style="width:17%"><col style="width:38%"><col></colgroup>
<thead><tr><th>Approach Lineage</th><th>Verified Specifications and Facts</th><th>Difference Between Maximally Strengthened Form and APC</th></tr></thead>
<tbody>
<tr><td>Germany's Smart-eID and RI / Pseudonymous Signature Authentication (PSA) (RI is device-enforced)</td><td>Even the smartphone secure-area derivative specifies per-service-sector pseudonym generation [@tr03127]. A specification precedent whose project itself ended at the close of 2023 [@brh2025]</td><td>Combining the same logical root with anonymous connection registration removes any gap in secure-area isolation and tap-free first use. RI authorizes service sectors, whereas APC scopes by TLS hostname</td></tr>
<tr><td>EUDI Wallet Secure Cryptographic Device (WSCD) and pseudonyms (certified-secret)</td><td>The discussion paper separates rate-limited pseudonyms per scope [@arf_e]</td><td>Separating a transferable pseudonym secret from possession keys, fixing the slot index to one, and isolating the secret in the secure area via split proving eliminates functional differences</td></tr>
<tr><td>World ID 4.0 and government-ledger variants (excluded → certified-secret)</td><td>Includes a registration table, multiple authentication keys, optional recovery agents, and a threshold OPRF</td><td>Revising it so the government certifies one hidden logical root inside a secure area per person, with local anonymous presentation by the holder, satisfies R4</td></tr>
<tr><td>U-Prove Device pseudonym, DAA (certified-secret with secure-area isolation)</td><td>Derives per-scope pseudonyms \(P_s = g_s^{x_d}\) from a Device-specific secret \(x_d\). DAA derives pseudonyms from a TPM secret and a basename</td><td>Restricting to one Device per person puts per-scope pseudonyms backed by a secure-area secret squarely within existing designs</td></tr>
<tr><td>Strengthened BBS per-verifier pseudonyms (certified-secret)</td><td>Draft specifications define primitives for context-specific pseudonym generation</td><td>Certifying one secret per person yields a unique pseudonym per scope, and carrying over that secret preserves bans</td></tr>
<tr><td>zkID extended with delegation (unique-output)</td><td>Taiwan's version links the certificate and a nullifier derived from a per-app card signature across two proofs [@zkid_tw]. OpenAC Core provides device-key possession proofs [@openac]</td><td>Adding a fixed signature and possession delegation achieves tap-free use just like APC's device-delegation mode, with the same secret-exposure risk. APC differs in adapting to the JPKI format, demonstrating direct-card presentation with a physical My Number Card, verifying delegation and connection registration with a physical My Number Card and a physical iPhone, and evaluating performance in an emulated environment</td></tr>
</tbody></table>

<table class="k idx">
<caption>Table E4. Assessment of Elements That May Appear Unique to APC</caption>
<colgroup><col style="width:22%"><col style="width:11%"><col></colgroup>
<thead><tr><th>Element That May Appear Unique to APC</th><th>Verdict</th><th>Basis</th></tr></thead>
<tbody>
<tr><td>Device delegation and transport-entry (mTLS) integration</td><td>No difference</td><td>Cinderella's short-lived keys and OpenAC's device keys predate APC. Registration binding a connection key and lease can be attached to any approach</td></tr>
<tr><td>Eliminating third parties and transparent ZK</td><td>No difference</td><td>Government-ledger variants (certified-secret type) can meet the narrow requirement (R4). Transparent proof systems apply to other classes as well (proof relations and costs require redesign)</td></tr>
<tr><td>Application to Japan's current My Number Card</td><td>Conditional</td><td>Originality lies in domestic demonstration and adaptation to JPKI format; the cryptographic principle itself is shared with Taiwan's RSA edition</td></tr>
<tr><td>Hardware isolation of the shared secret</td><td>No difference</td><td>RI, Smart-eID, U-Prove, DAA, and split proving can all achieve this; APC's device-delegation mode itself does not</td></tr>
<tr><td>Only method using current keys</td><td>Conditional</td><td>Within the search space of using only the existing signing API with no extra issuance or enrollment, no other basis was found—yet the approach itself is shared with Cinderella and zkID</td></tr>
</tbody></table>

**Two configurations on the current card.** Two designs exist for the unique-output type on the current card. The zkID configuration—combining per-scope signatures with possession delegation—prevents a leaked derivation input for one scope from revealing pseudonyms for any other scope, yet requires tapping the card on every unvisited scope. APC's device-delegation mode—combining a cross-service secret with device delegation—registers without a card tap even on first visit, at the cost of exposing that shared secret to software (Q9). Both configurations still face the arbitrary-app signing-oracle problem.

**Differences in implementation and deployment.** While APC has no exclusive functional advantage, this paper's concrete differences from individual rivals come down to four points: (i) using only the current physical card as the government credential used as a trust anchor, building on the card's existing uptake across all age groups; (ii) verifying the flow from card registration to card-free mTLS connection with a physical My Number Card and a physical iPhone, and testing connection-key registration, lease management, device tags, and rejection of re-registration after a ban end-to-end using an emulated card and emulated secure area; (iii) separating and formalizing both the pseudonym increase from root-key replacement and the residual validity period from prior delegations; and (iv) grounding technical requirements for the next JPKI specification in real-card verification and circuit measurements.

<section class="refs">

## References

- [@apc_dec] APC. Device Credentials Linked to the My Number Card and Transport-Layer Anonymous Personhood Credentials (2026-12) (in Japanese). github.com/kuguma/apc
- [@apc_phone] APC. Using Smartphone Keys as the Root of APC (2026-12) (in Japanese). github.com/kuguma/apc
- [@apc_qa] K. Aoki. APC Supplementary Q&A (2026-10-29); Social Deployment of PHC (2026-10) (in Japanese). github.com/kuguma/apc
- [@jp_auth_app] Digital Agency (Japan). Implementation Guidelines for Government Agencies and Private Operators (Digital Authentication Service). Updated 2026-08-25 (in Japanese).
- [@worldid4] Tools for Humanity. World ID 4.0 product and technical specifications. Accessed 2026-12.
- [@jpki_period] JPKI Portal. Validity Period and Revocation of Electronic Certificates. Accessed 2026 (in Japanese).
- [@vivokey] VivoKey. Apex Flex; Flex-SmartPGP. 2026.
- [@jpki_pin] JPKI Portal. Resetting Passwords at Convenience Stores. Accessed 2026 (in Japanese).
- [@vega] D. Kaviani, S. Setty. Vega: Low-Latency Zero-Knowledge Proofs over Existing Credentials. ePrint 2025/2094.
- [@cinderella] A. Delignat-Lavaud, C. Fournet, M. Kohlweiss, B. Parno. Cinderella: Turning Shabby X.509 Certificates into Elegant Anonymous Credentials with the Magic of Verifiable Computation. IEEE S&P, 2016.
- [@zkid_tw] Ethereum Foundation zkID. Wallet unit PoC circuit specification (Taiwan MOICA edition), commit 81b26d0.
- [@openac] Ethereum Foundation zkID. OpenAC Core, d1484c4.
- [@icao9303] ICAO. Doc 9303 Machine Readable Travel Documents, Part 11: Security Mechanisms for MRTDs. 8th ed.
- [@de_pid] German EUDI Wallet. Architecture concept: PID issuance. Accessed 2026-12.
- [@arf_e] EC. EUDI ARF, Topic E: Pseudonyms, v1.0, 2025.
- [@ria_roca] RIA (Estonia). ROCA Vulnerability and eID. 2018.
- [@bsitr03110] BSI. TR-03110 Advanced Security Mechanisms for Machine Readable Travel Documents and eIDAS Token, Part 2, v2.21.
- [@tr03127] BSI. TR-03127: eID-Dokumente basierend auf Extended Access Control, v1.40, 2021.
- [@brh2025] Bundesrechnungshof. Digitale Identitäten (Bericht, §4.1). 2025-09-12.
- [@uprove] C. Paquin, G. Zaverucha. U-Prove Cryptographic Specification V1.1 rev. 5, §2.6, 2023.
- [@daa2004] E. Brickell, J. Camenisch, L. Chen. Direct Anonymous Attestation. ACM CCS, 2004.
- [@bbspvl] V. Kalos, G. M. Bernstein. BBS per Verifier Linkability. IRTF CFRG Internet-Draft -05, 2026-11-16.
- [@crescent] C. Paquin, G.-V. Policharla, G. Zaverucha. Crescent: Stronger Privacy for Existing Credentials. ePrint 2024/2013, §3.4.3.
- [@mayrhofer2025] R. Mayrhofer, A. Lehmann, a. shelat. A Brief Note on Cryptographic Pseudonyms for Anonymous Credentials. arXiv:2510.05419, 2025.
- [@choudhuri2026] A. R. Choudhuri et al. A Cryptographic Framework for Proof of Personhood. ePrint 2026/333.
- [@plume] A. Gupta, K. Gurkan. PLUME: An ECDSA Nullifier Scheme for Unique Pseudonymity within Zero Knowledge Proofs. ePrint 2022/1255.
- [@rfc9381] S. Goldberg, L. Reyzin, D. Papadopoulos, J. Včelák. Verifiable Random Functions (VRFs). RFC 9381, 2023.
- [@rfc9576] A. Davidson et al. The Privacy Pass Architecture. RFC 9576.
- [@webauthn3] W3C. Web Authentication Level 3.
- [@rfc9440] B. Campbell, M. Bishop. Client-Cert HTTP Header Field. RFC 9440.
- [@dcapi] W3C. Digital Credentials. WD, 2026-12-04.
- [@dbsc] W3C. Device Bound Session Credentials. 2026.
- [@jlis_cps] Japan Agency for Local Authority Information Systems (J-LIS). Public Personal Authentication Service: User-Authentication CA Certification Practice Statement (CPS) v3.3 (in Japanese), 2026-05-26, §1.3.4.1, §2.2, §6.1.1.2, §6.2.6.
- [@lav2023] M. F. Esgin et al. Efficient Hybrid Exact/Relaxed Lattice Proofs and Applications to Rounding and VRFs. CRYPTO 2023.
- [@fips204] NIST. FIPS 204: Module-Lattice-Based Digital Signature Standard. 2024.

</section>
