---
title: APC trust anchors by country — findings and recommendations
---

# APC trust anchors by country

<p class="subtitle">Which government credentials can anchor Anonymous Personhood Credentials, and what each government should do</p>

<p class="author">Kai Aoki</p>
<p class="meta">December 2026 | Companion to the preprint "Anonymity Can Be Added Later; Uniqueness Cannot" | Surveyed from primary sources (card specifications, certificate policies, ministry pages, official middleware)</p>

<div class="abstract">

**Summary.** APC lets any online service count "one person's slot" without learning who the person is. It needs a government credential that gives each person one hardware key and lets that key produce one fixed pseudonym per service. Six jurisdictions already issue such a credential: **Japan, Italy, Spain, Finland and Taiwan** issue cards with RSA PKCS#1 v1.5 holder keys, and **Germany's** eID card computes a per-sector pseudonym on the chip. **Belgium, Portugal and Estonia** moved from RSA to ECDSA and lost the property. Most other countries are building phone wallets or mobile driver's licenses; adding one operation and a one-key-per-person rule to those designs makes them usable. The single highest-leverage change is in the **EU Digital Identity Wallet**: one person-bound pseudonym per relying party reaches all 27 member states at once. In the **United States**, because Apple and Google are domestic, the government can require a unique-output operation from both platforms and certify one key per person in the phone's secure hardware.

</div>

## 1. What a trust anchor needs

1. **One per person.** Issued after an identity check, at most one valid credential per person. Commercial certificates that a person can buy several of do not qualify.
2. **Key in hardware.** The holder key lives in a chip (a card, or the phone's secure hardware: its secure element or enclave) and cannot be exported. Remote signing on a central server does not qualify.
3. **One fixed pseudonym per service.** A **unique output** — a fixed key and input give exactly one valid output (an RSA PKCS#1 v1.5 signature, or a VRF output); a **chip-computed scoped pseudonym** (Germany's Restricted Identification); or a per-service pseudonym derived from **one certified secret per person**. ECDSA, EdDSA and RSA-PSS signatures alone do not qualify: the signer can produce many valid signatures for the same message.
4. **Verifiable offline.** Public CA keys suffice; nobody queries the government at use time. Publishing revocation data lets verifiers drop revoked keys sooner.

Each jurisdiction falls into one of three groups:

- **A — Usable today.** The credential meets all four requirements.
- **B — Extend.** A hardware credential exists or is being built, but it lacks requirement 3 (and often a one-key-per-person rule). Add a fixed-pseudonym operation to the next generation.
- **C — Build.** Nothing to extend. After an in-person identity check, certify one key per person on a card or in the phone's secure hardware, with a unique-output operation or a chip-computed scoped pseudonym.

## 2. Jurisdictions at a glance

<table class="k idx">
<caption>Table 1. Government credentials as APC trust anchors (December 2026)</caption>
<thead><tr><th>Jurisdiction</th><th>Credential</th><th>Holder-key operation</th><th>Verdict</th></tr></thead>
<tbody>
<tr><td>Australia</td><td>State mobile driver's licenses (Queensland, NSW)</td><td>Not published</td><td>B — Extend</td></tr>
<tr><td>Austria</td><td>ID Austria (6.3 million), eAusweise</td><td>Central signing; phone keys ES256 (PS256 fallback)</td><td>B — Extend</td></tr>
<tr><td>Belgium</td><td>eID card</td><td>Applet 1.8 (current): ECDSA P-384. Applet 1.7: RSA PKCS#1 v1.5</td><td>B — Extend (old RSA cards: A)</td></tr>
<tr><td>Brazil</td><td>CIN (QR-verified document)</td><td>—</td><td>C — Build</td></tr>
<tr><td>Canada</td><td>GC Wallet (beta)</td><td>Not published</td><td>B — Extend</td></tr>
<tr><td>China</td><td>Public-security network eID on chip cards</td><td>SM2 (elliptic curve)</td><td>B — Extend</td></tr>
<tr><td>Czech Republic</td><td>eObčanka identification certificate</td><td>Closed national system; operation not published</td><td>B — Extend</td></tr>
<tr><td>Denmark</td><td>MitID; AltID wallet with device-bound keys</td><td>mDoc device keys</td><td>B — Extend</td></tr>
<tr><td>Estonia</td><td>ID card (2018 and 2025 generations)</td><td>ECDSA P-384</td><td>B — Extend</td></tr>
<tr><td>European Union</td><td>EUDI Wallet (Regulation 2024/1183)</td><td>WebAuthn pseudonyms; no guarantee of one pseudonym per relying party</td><td>B — Extend</td></tr>
<tr><td>Finland</td><td>ID card, Citizen Certificate signature key</td><td>RSA-3072, PKCS#1 v1.5</td><td>A — Usable today</td></tr>
<tr><td>France</td><td>CNIe with France Identité (over 5 million users)</td><td>No public holder-key operation</td><td>B — Extend</td></tr>
<tr><td>Germany</td><td>eID card (Personalausweis, about 70 million eID-capable documents)</td><td>Chip-computed sector pseudonym (Restricted Identification)</td><td>A — Usable today</td></tr>
<tr><td>India</td><td>Aadhaar mDoc in the Aadhaar App</td><td>P-256 wallet keys; holder profile not published</td><td>B — Extend</td></tr>
<tr><td>Ireland</td><td>Government Digital Wallet (pilot)</td><td>Not published</td><td>B — Extend</td></tr>
<tr><td>Israel</td><td>Biometric smart ID card, authentication key</td><td>RSA; padding not published</td><td>B — Extend (A if PKCS#1 v1.5)</td></tr>
<tr><td>Italy</td><td>CIE 3.0, authentication key</td><td>RSA-2048, PKCS#1 v1.5</td><td>A — Usable today</td></tr>
<tr><td>Japan</td><td>My Number Card, user-authentication key (over 100 million cards)</td><td>RSA-2048, PKCS#1 v1.5</td><td>A — Usable today</td></tr>
<tr><td>Netherlands</td><td>ID card and driver's license eID (DigiD High)</td><td>Polymorphic identity; holder operation not published</td><td>B — Extend</td></tr>
<tr><td>New Zealand</td><td>RealMe (online service)</td><td>—</td><td>C — Build</td></tr>
<tr><td>Norway</td><td>MinID (state online login only; high-assurance eIDs are private)</td><td>—</td><td>C — Build</td></tr>
<tr><td>Poland</td><td>e-dowód (over 11 million holders); one valid card per citizen</td><td>ECDSA P-384, key generated by the issuer</td><td>B — Extend</td></tr>
<tr><td>Portugal</td><td>Cartão de Cidadão</td><td>2024 generation: ECDSA. Earlier cards: RSA PKCS#1 v1.5</td><td>B — Extend (old RSA cards: A)</td></tr>
<tr><td>Singapore</td><td>Singpass app authentication key (5.5 million accounts)</td><td>Not published</td><td>B — Extend</td></tr>
<tr><td>South Korea</td><td>Mobile resident registration card (2025, first issued in person)</td><td>Not published</td><td>B — Extend</td></tr>
<tr><td>Spain</td><td>DNIe 3.0, authentication key</td><td>RSA-2048, PKCS#1 v1.5</td><td>A — Usable today</td></tr>
<tr><td>Sweden</td><td>SverigeID (launched December 2026)</td><td>Not published; relying parties use online OpenID Connect</td><td>B — Extend</td></tr>
<tr><td>Switzerland</td><td>e-ID in swiyu (planned)</td><td>Batches of ECDSA P-256 keys</td><td>B — Extend</td></tr>
<tr><td>Taiwan</td><td>MOICA Citizen Digital Certificate card</td><td>RSA, PKCS#1 v1.5</td><td>A — Usable today</td></tr>
<tr><td>United Kingdom</td><td>GOV.UK Wallet mobile driver's license (planned for 2027)</td><td>EdDSA device signatures</td><td>B — Extend</td></tr>
<tr><td>United States</td><td>State mobile driver's licenses in Apple and Google wallets</td><td>ECDSA device keys, one per device (iPhone and Watch get separate keys)</td><td>B — Extend</td></tr>
</tbody></table>

*Scope.* Jurisdictions were selected from the affiliations of participants in relevant IETF working groups and RFC authors, plus the EU framework. Group A means the credential's holder operation and issuance meet all four requirements; only Japan has been integrated and tested with APC. Coverage figures are as published by each government and count documents or accounts, not active keys.

## 3. Recommendations

### A — Usable today

- **Japan.** Your My Number Card can anchor APC today. Keep a unique-output operation in the next card (planned for FY2029, moving to ECDSA P-384), generate keys on the chip, and publish revocation data that any verifier can use offline.
- **Germany.** Your eID card can anchor APC today through Restricted Identification. Authorize APC services to use it, and keep a person-bound scoped pseudonym in your EUDI wallet rather than a key in a remote HSM.
- **Italy.** Your CIE 3.0 can anchor APC today. Carry its RSA PKCS#1 v1.5 operation, or a chip-computed scoped pseudonym, into IT-Wallet.
- **Spain.** Your DNIe 3.0 can anchor APC today. Keep its RSA PKCS#1 v1.5 operation in later cards and in MiDNI.
- **Finland.** Your ID card's RSA signature key can anchor APC today. Keep a unique-output operation in your EUDI wallet.
- **Taiwan.** Your MOICA card can anchor APC today. Publish the exact holder-signature profile, and give the mobile credential the same property.

### B — Extend: add one operation

Every credential below lacks the same thing: **a fixed-pseudonym operation** bound to one person across devices — a unique output (an RSA PKCS#1 v1.5 signature or a VRF output), a chip-computed scoped pseudonym, or a pseudonym derived from one certified secret per person. EU member states inherit it if the EU adds it to the EUDI Wallet; their entries below cover their own cards and wallets.

- **European Union.** Standardize in the Architecture and Reference Framework a hardware-enforced, person-bound pseudonym: exactly one per relying party, bound to the Person Identification Data (PID) and stable across wallet reissuance and devices. This single change reaches the wallets of all 27 member states.
- **Belgium, Portugal, Estonia.** Moving to ECDSA removed the unique output your earlier RSA cards had. Restore a fixed-pseudonym operation in the next card generation.
- **Poland.** Add a fixed-pseudonym operation to e-dowód, and generate holder keys on the chip rather than at the issuer.
- **Czech Republic.** Open the eObčanka identification credential with a fixed-pseudonym operation and a public certificate chain.
- **France, Netherlands, Sweden, Denmark.** Bind one certified hardware key or secret per person to France Identité, the Dutch eID (and NL Wallet), SverigeID and AltID; add a fixed-pseudonym operation; and publish each verification profile.
- **Austria, Switzerland.** Certify one non-exportable secret per person across all wallet keys and devices (ID Austria and eAusweise; swiyu), and derive the fixed per-service pseudonym from it.
- **United States.** Certify one active key per person in the phone's secure hardware, across devices. Apple and Google are domestic; the federal government or the states can require a unique-output operation from both platforms.
- **United Kingdom, Canada, Ireland, Australia.** Before GOV.UK Wallet, GC Wallet, Ireland's Government Digital Wallet and the state mobile driver's licenses reach scale, require one active hardware key per person and a fixed-pseudonym operation.
- **China, India.** Add a fixed-pseudonym operation to China's SM2 chip-card eID and India's Aadhaar mDoc. China can also provide it in the phone's secure hardware through domestic makers such as Huawei.
- **South Korea, Singapore.** Publish the holder-key profile of the mobile resident registration card and of Singpass, and add a fixed-pseudonym operation. South Korea can also provide it in the phone's secure hardware through Samsung.
- **Israel.** Publish the biometric ID card's RSA padding scheme. If it is PKCS#1 v1.5, the card is usable today.

### C — Build

- **Norway, New Zealand, Brazil.** After an in-person identity check, certify one key per person on a card or in the phone's secure hardware, with a unique-output operation or a chip-computed scoped pseudonym.

## Sources

- **Australia**: [Queensland mDL PKI](https://dlpki.qld.gov.au/).
- **Austria**: [ID Austria security concepts](https://www.id-austria.gv.at/de/developer/technische-konzepte/sicherheitskonzepte); [eAusweise](https://www.id-austria.gv.at/en/verwenden/eausweise).
- **Belgium**: [Applet 1.8 reference manual](https://github.com/Fedict/eid-mw/blob/master/doc/sdk/documentation/Applet%201.8%20eID%20Cards/Public_Belpic_Applet_v1%208_Ref_Manual_v1%20.pdf).
- **Brazil**: [CIN QR verification](https://www.gov.br/pt-br/servicos/verificar-validade-de-qr-code-da-carteira-de-identidade-nacional).
- **Canada**: [ESDC note on GC Wallet](https://search.open.canada.ca/qpnotes/record/esdc-edsc%2CPA-SD_013_20260106).
- **China**: [CAC on citizen network eID](https://www.cac.gov.cn/2015-04/30/c_1115143717.htm).
- **Czech Republic**: [Ministry of the Interior](https://mv.gov.cz/clanek/podminky-pouziti-obcanskeho-prukazu-se-strojove-citelnymi-udaji-a-s-kontaktnim-elektronickym-cipem-pro-ucely-elektronicke-identifikace-a-doporucena-bezpecnostni-opatreni.aspx).
- **Denmark**: [AltID](https://digst.dk/media/ladbnf2s/om-altid.pdf).
- **Estonia**: [ESTEID2018 certificate profile](https://www.skidsolutions.eu/upload/files/SK-CPR-ESTEID2018-EN-v1_3_20220217.pdf); [ID card documentation](https://www.id.ee/en/article/id-card-documentation-2/).
- **European Union**: [Regulation (EU) 2024/1183](https://eur-lex.europa.eu/eli/reg/2024/1183/oj/eng); [ARF discussion topic E: pseudonyms](https://github.com/eu-digital-identity-wallet/eudi-doc-architecture-and-reference-framework/blob/main/docs/discussion-topics/e-pseudonyms-including-user-authentication-mechanism.md).
- **Finland**: [FINEID S4-1 v4.2](https://dvv.fi/documents/16079645/17324992/S4-1v42.pdf/fa2ea46c-4161-9b93-628e-5328a9cd043f/S4-1v42.pdf); [Police, ID card](https://poliisi.fi/en/how-to-use-the-identity-card).
- **France**: [France Identité](https://france-identite.gouv.fr/actualite/5M-utilisateurs-FI.html).
- **Germany**: [BSI, online ID function](https://www.bsi.bund.de/EN/Themen/Oeffentliche-Verwaltung/Elektronische-Identitaeten/Online-Ausweisfunktion/online-ausweisfunktion_node.html); [BSI TR-03110](https://www.bsi.bund.de/EN/Themen/Unternehmen-und-Organisationen/Standards-und-Zertifizierung/Technische-Richtlinien/TR-nach-Thema-sortiert/tr03110/tr-03110.html).
- **India**: [Aadhaar mDoc specification](https://docs.uidai.gov.in/readme/verifiable-credential-specifications/iso-18013-5-aadhaar-mdoc-specs).
- **Ireland**: [Government Digital Wallet](https://www.gov.ie/en/department-of-public-expenditure-infrastructure-public-service-reform-and-digitalisation/government-digital-wallet-interoperability/).
- **Israel**: [authentication certificate policy](https://www.igcas.gov.il/cp/CP_Auth_260613.pdf).
- **Italy**: [CIE CPS](https://www.cartaidentita.interno.gov.it/policy/cittadini_cps.pdf); [official CIE middleware](https://github.com/italia/cie-middleware).
- **Japan**: [JPKI user-authentication CPS](https://www.jpki.go.jp/ca/pdf/auth_cps.pdf); [Digital Agency, 5 Dec 2025](https://www.digital.go.jp/speech/minister-251205-01).
- **Netherlands**: [DigiD identity document login](https://www.digid.nl/en/login-methods/identity-document).
- **New Zealand**: [RealMe verified identity](https://www.digitalidentity.dia.govt.nz/services/realme-verified).
- **Norway**: [Digdir, how to get an eID](https://www.digdir.no/digital-identitet/hvordan-far-du-en-eid/4701).
- **Poland**: [certification policy](https://www.gov.pl/attachment/16c6dd3f-3024-4f2b-96db-c8d5e8b5679c); [one valid ID card](https://www.gov.pl/web/ia/dokument-potwierdzajacy-tozsamosc-i-obywatelstwo3).
- **Portugal**: [official middleware SDK](https://github.com/amagovpt/autenticacao.gov/blob/master/pteid-mw-pt/_src/eidmw/eidlib/eidlib.h).
- **Singapore**: [Singpass developer documentation](https://developer.singpass.gov.sg/products/singpass-login).
- **South Korea**: [Ministry of the Interior and Safety, 21 Apr 2025](https://www.mois.go.kr/frt/bbs/type001/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000009&nttId=117219).
- **Spain**: [DNIe developer command manual](https://www.dnielectronico.es/PDFs/Manual_de_Comandos_para_Desarrolladores_102.pdf); [DNIe certification policy](https://www.dnielectronico.es/PDFs/Politicas_de_certificacion_v3.4.pdf).
- **Sweden**: [SverigeID](https://polisen.se/sverigeid); [Sweden Connect](https://www.swedenconnect.se/anslut-till-sweden-connect/erbjud-inloggning-med-sverigeid).
- **Switzerland**: [e-ID key management](https://github.com/swiyu-admin-ch/community/blob/main/tech-concepts/e-id-key-management-batch-issuance-and-renewal.md).
- **Taiwan**: [MOICA CPS](http://moica.nat.gov.tw/download/File/MOICA-114.pdf); [zkID circuit specification (PKCS#1 v1.5 card signatures)](https://github.com/ethereum/zkID/blob/81b26d0c899ceb5e2435714c1b6804e2bc5e0c50/wallet-unit-poc/circom/SPEC.md).
- **United Kingdom**: [GOV.UK Wallet in-person verification](https://docs.wallet.service.gov.uk/verify-credentials/verification-flows/in-person/).
- **United States**: [California mDL pilot report 2026](https://www.dmv.ca.gov/portal/file/mdl-pilot-program-2026-pdf/); [Apple Platform Security](https://support.apple.com/guide/security-pdf/secb569bf393/web).
