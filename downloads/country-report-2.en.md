---
title: APC trust anchors by country — Part 2: the remaining UN member states
---

# APC trust anchors by country — Part 2

<p class="subtitle">The remaining 164 UN member states: which government credentials can anchor Anonymous Personhood Credentials, and what each government should do</p>

<p class="author">Kai Aoki</p>
<p class="meta">December 2026 | Companion to "APC trust anchors by country" (Part 1, 31 jurisdictions) and to the preprint "Anonymity Can Be Added Later; Uniqueness Cannot" | Surveyed from primary sources</p>

<div class="abstract">

**Summary.** Part 1 covered 31 jurisdictions. This part covers the other 164 UN member states. **Six more countries have issued a usable credential:** Georgia, Moldova, Peru, Serbia, Slovakia and Uruguay issue national ID cards with on-chip RSA holder keys that sign with PKCS#1 v1.5. **Thirty-one more are one step away.** Ten issue cards with RSA keys and need to publish or enable PKCS#1 v1.5 and one key per person. Six use ECDSA or GOST and need a fixed-pseudonym operation. Fifteen offer or plan card-based signing or authentication whose operation is not yet published. **The other 127 have no usable credential today.** Fifty of them already issue a chip ID card: adding one holder key with a fixed-pseudonym operation to that card is the shortest path. Fifty-one are planning or building a national digital ID and can build the key in from the start. The remaining 26 can start with a card or phone key.

</div>

## 1. Groups

The four requirements are the same as in Part 1: one credential per person, a holder key in hardware, a **fixed-pseudonym operation** (a unique output such as an RSA PKCS#1 v1.5 signature or a VRF output, a chip-computed scoped pseudonym, or a per-service pseudonym derived from one certified secret per person), and offline verification with public CA keys.

- **A — Usable today.** The national ID card meets all four requirements.
- **B — Extend.** A card or mobile credential with a holder key exists or is rolling out, but lacks a confirmed fixed-pseudonym operation.
- **C — Build.** No qualifying government credential was found. Add a holder key to the chip card you issue, build it into the ID you are designing, or issue a new card or phone credential.

The twelve EU member states in this part (Bulgaria, Croatia, Cyprus, Greece, Hungary, Latvia, Lithuania, Luxembourg, Malta, Romania, Slovakia, Slovenia) also gain an anchor if the EU adds a fixed-pseudonym operation to the EUDI Wallet (Part 1); their entries below cover their own national credentials.

## 2. Groups A and B

Countries are listed alphabetically: usable or extendable credentials in Table 1, all others in Table 2.

<table class="k idx">
<caption>Table 1. Countries with a usable or extendable credential (December 2026)</caption>
<thead><tr><th>Country</th><th>Credential and holder-key operation</th><th>Verdict</th></tr></thead>
<tbody>
<tr><td>Albania</td><td>National ID card with chip signing after activation</td><td>B3 — Publish holder-key profile</td></tr>
<tr><td>Argentina</td><td>2026 electronic DNI; signing certificate planned for a later version</td><td>B3 — Publish holder-key profile</td></tr>
<tr><td>Armenia</td><td>ID card with signing and identification certificates; Mobile ID</td><td>B3 — Publish holder-key profile</td></tr>
<tr><td>Azerbaijan</td><td>ID card (2018) with authentication and signing certificates</td><td>B3 — Publish holder-key profile</td></tr>
<tr><td>Belarus</td><td>ID card with eID/eSign applets (ПК КТА 1.0)</td><td>B3 — Publish holder-key profile</td></tr>
<tr><td>Benin</td><td>CNIB with a non-exportable RSA ≥2048 government-PKI key</td><td>B1 — Publish RSA padding</td></tr>
<tr><td>Bosnia and Herzegovina</td><td>IDDEEA ID card (3.06 million) with an on-card GIDS signing application</td><td>B1 — Publish RSA padding</td></tr>
<tr><td>Cabo Verde</td><td>CNI with RSA-2048 signing; one ID per citizen</td><td>B1 — Publish RSA padding</td></tr>
<tr><td>Chile</td><td>2024 electronic cédula with an on-chip signing application</td><td>B3 — Publish holder-key profile</td></tr>
<tr><td>Croatia</td><td>eOI card: RSA-2048 until 2025, ECDSA P-384 since</td><td>B2 — Add fixed pseudonym (2015–2025 RSA cards: A if PKCS#1 v1.5)</td></tr>
<tr><td>Dominican Republic</td><td>2026 cédula (5 million renewed) with a cryptographic chip and PKI</td><td>B3 — Publish holder-key profile</td></tr>
<tr><td>Georgia</td><td>Electronic ID card: on-chip, non-exportable RSA ≥2048 signing with sha256withRSA</td><td>A — Usable today</td></tr>
<tr><td>Hungary</td><td>eSzemélyi chip card with online service-specific codes</td><td>B3 — Publish holder-key profile</td></tr>
<tr><td>Iceland</td><td>Auðkenni card and SIM, RSA-2048; app keys may coexist</td><td>B1 — Publish RSA padding</td></tr>
<tr><td>Iran</td><td>National Smart Card with signing keys</td><td>B3 — Publish holder-key profile</td></tr>
<tr><td>Kazakhstan</td><td>ID card with NCA signature keys (GOST R 34.10-2015, some RSA)</td><td>B2 — Add fixed pseudonym</td></tr>
<tr><td>Kuwait</td><td>PACI Civil ID card with an issuer-generated, non-exportable RSA key</td><td>B1 — Publish RSA padding</td></tr>
<tr><td>Kyrgyzstan</td><td>2017 eID card with electronic signature (GOST or RSA)</td><td>B3 — Publish holder-key profile</td></tr>
<tr><td>Latvia</td><td>eID card: legacy RSA PKCS#1 v1.5; newer cards may be ECC</td><td>B1 — Publish RSA padding (legacy RSA cards: A)</td></tr>
<tr><td>Lithuania</td><td>ID card with ECDSA P-384 holder keys</td><td>B2 — Add fixed pseudonym</td></tr>
<tr><td>Luxembourg</td><td>eID card with chip keys (RSA-2048 or equivalent)</td><td>B1 — Publish RSA padding</td></tr>
<tr><td>Malta</td><td>eID card, on-card RSA-2048 keys (103,237 issued in 2025)</td><td>B1 — Publish RSA padding</td></tr>
<tr><td>Moldova</td><td>2025 ID card, RSA-4096; DigestInfo signed by the chip</td><td>A — Usable today</td></tr>
<tr><td>Monaco</td><td>ID card with MConnect certificates, ECDSA P-256</td><td>B2 — Add fixed pseudonym</td></tr>
<tr><td>Mongolia</td><td>ID card with a chip signature (since 2022)</td><td>B3 — Publish holder-key profile</td></tr>
<tr><td>Montenegro</td><td>eLK card, RSA-2048 holder keys; one card per citizen by law</td><td>B1 — Publish RSA padding</td></tr>
<tr><td>Oman</td><td>ROP eID card and SIM with RSA-2048 holder keys</td><td>B1 — Publish RSA padding</td></tr>
<tr><td>Peru</td><td>DNIe 3.0 (2 million in 2026), RSA-2048 PKCS#1 v1.5</td><td>A — Usable today</td></tr>
<tr><td>Romania</td><td>CEI card (2.9 million) with ECDSA P-384 holder keys</td><td>B2 — Add fixed pseudonym</td></tr>
<tr><td>Saint Kitts and Nevis</td><td>Planned chip e-ID card with signing keys</td><td>B3 — Publish holder-key profile</td></tr>
<tr><td>Serbia</td><td>Chip ID card; RSA PKCS#1 v1.5 in middleware; public CRLs</td><td>A — Usable today</td></tr>
<tr><td>Slovakia</td><td>eID card: on-chip RSA-3072; PKCS#1 v1.5 required for COSMO 9.2 cards (2022–2024)</td><td>A — Usable today</td></tr>
<tr><td>Slovenia</td><td>eID card (2022) with ECDSA P-384 holder keys</td><td>B2 — Add fixed pseudonym</td></tr>
<tr><td>Türkiye</td><td>T.C. Kimlik Kartı (92% converted); chip platform supports RSA and ECDSA</td><td>B3 — Publish holder-key profile</td></tr>
<tr><td>Ukraine</td><td>ID card with an optional on-chip, non-exportable QES key</td><td>B3 — Publish holder-key profile</td></tr>
<tr><td>United Arab Emirates</td><td>Emirates ID card with PIN-gated signing; UAE PASS</td><td>B3 — Publish holder-key profile</td></tr>
<tr><td>Uruguay</td><td>Electronic cédula, RSA-2048 PKCS#1 v1.5 (official APDU guide)</td><td>A — Usable today</td></tr>
</tbody></table>

### A — Usable today

- **Georgia.** Your electronic ID card can anchor APC today: its RSA key is generated on the chip and signs with PKCS#1 v1.5. Keep that operation in the new card generation.
- **Moldova.** Your 2025 ID card can anchor APC today. Publish its PKCS#1 v1.5 operation in the card profile.
- **Peru.** Your DNIe can anchor APC today. Keep its PKCS#1 v1.5 operation and bind APC to the signing key.
- **Serbia.** Your chip ID card can anchor APC today. Publish the card's PKCS#1 v1.5 profile and its one-valid-card rule.
- **Slovakia.** Your COSMO 9.2 eID cards (2022–2024) can anchor APC today: PKCS#1 v1.5 is required for them. Publish the same operation for the current CardOS cards.
- **Uruguay.** Your electronic cédula can anchor APC today. Revoke the old card's certificate whenever you issue a replacement.

### B — Extend: add one operation

- **B1 — Benin, Bosnia and Herzegovina, Cabo Verde, Iceland, Kuwait, Latvia, Luxembourg, Malta, Montenegro and Oman.** Your cards hold RSA keys. Publish each card's holder-key mechanism and enforce one eligible key per person; if the key signs with PKCS#1 v1.5, your card is usable today. If not, enable it.
- **B2 — Croatia, Kazakhstan, Lithuania, Monaco, Romania and Slovenia.** Your cards use ECDSA (GOST in Kazakhstan), which gives many valid signatures for one message. Add a fixed-pseudonym operation to the card.
- **B3 — Albania, Argentina, Armenia, Azerbaijan, Belarus, Chile, Dominican Republic, Hungary, Iran, Kyrgyzstan, Mongolia, Saint Kitts and Nevis, Türkiye, Ukraine and United Arab Emirates.** You offer or plan card-based signing or authentication, but the holder-key operation is not published. Publish the holder-key profile, keep one valid key per person, and provide a fixed-pseudonym operation.

## 3. Group C

<table class="k idx" style="width:100%"><colgroup><col style="width:24%"><col><col style="width:22%"></colgroup>
<caption>Table 2. Countries with no usable credential today (alphabetical)</caption>
<thead><tr><th>Country</th><th>Credential today</th><th>Next step</th></tr></thead>
<tbody>
<tr><td>Afghanistan</td><td>e-Tazkira</td><td>Add key to chip card</td></tr>
<tr><td>Algeria</td><td>Biometric national ID card</td><td>Add key to chip card</td></tr>
<tr><td>Andorra</td><td>Digital identity certificates (software/cloud); Cartera Digital wallet</td><td>Build key into new ID</td></tr>
<tr><td>Angola</td><td>National ID card; no holder key</td><td>Start card or phone key</td></tr>
<tr><td>Antigua and Barbuda</td><td>Digital identity under planning</td><td>Build key into new ID</td></tr>
<tr><td>Bahamas</td><td>Unified national ID in research</td><td>Build key into new ID</td></tr>
<tr><td>Bahrain</td><td>iGA ID smart card; eKey online login</td><td>Add key to chip card</td></tr>
<tr><td>Bangladesh</td><td>Smart NID (one per citizen)</td><td>Add key to chip card</td></tr>
<tr><td>Barbados</td><td>Trident ID card with an ICAO chip</td><td>Add key to chip card</td></tr>
<tr><td>Belize</td><td>National ID Bill in consultation</td><td>Build key into new ID</td></tr>
<tr><td>Bhutan</td><td>NDI national wallet with signing</td><td>Build key into new ID</td></tr>
<tr><td>Bolivia</td><td>Cédula with optional firma digital; SEGIP Digital app</td><td>Add key to chip card</td></tr>
<tr><td>Botswana</td><td>Omang card; e-ID pilot planned</td><td>Build key into new ID</td></tr>
<tr><td>Brunei Darussalam</td><td>BruneiID (2026)</td><td>Build key into new ID</td></tr>
<tr><td>Bulgaria</td><td>2024 ID card; eID certificates on the card from 2026</td><td>Add key to chip card</td></tr>
<tr><td>Burkina Faso</td><td>Biometric CNIB and CIB-AES</td><td>Add key to chip card</td></tr>
<tr><td>Burundi</td><td>Biometric card in testing</td><td>Build key into new ID</td></tr>
<tr><td>Cambodia</td><td>CamDigiKey mobile account</td><td>Start card or phone key</td></tr>
<tr><td>Cameroon</td><td>2025 biometric ID card with a VDS QR code</td><td>Add key to chip card</td></tr>
<tr><td>Central African Republic</td><td>National ID; no holder key</td><td>Start card or phone key</td></tr>
<tr><td>Chad</td><td>Biometric ID card and NNI</td><td>Add key to chip card</td></tr>
<tr><td>Colombia</td><td>Cédula digital (card and app); OIDC authentication</td><td>Add key to chip card</td></tr>
<tr><td>Comoros</td><td>Biometric ID with an electronic module</td><td>Add key to chip card</td></tr>
<tr><td>Congo</td><td>Biometric NIU cards</td><td>Add key to chip card</td></tr>
<tr><td>Costa Rica</td><td>TSE cédula; Identidad Digital app</td><td>Start card or phone key</td></tr>
<tr><td>Cuba</td><td>Carné de Identidad; online identity service</td><td>Start card or phone key</td></tr>
<tr><td>Cyprus</td><td>IDMe.cy app; keys generated and held in the provider's HSM</td><td>Build key into new ID</td></tr>
<tr><td>Côte d'Ivoire</td><td>Biometric CNI and NNI</td><td>Add key to chip card</td></tr>
<tr><td>Democratic People's Republic of Korea</td><td>No documented holder key</td><td>Start card or phone key</td></tr>
<tr><td>Democratic Republic of the Congo</td><td>2022 national ID; RDCpass phone identifier</td><td>Build key into new ID</td></tr>
<tr><td>Djibouti</td><td>National ID; 2026 Mobile ID, signatures planned</td><td>Build key into new ID</td></tr>
<tr><td>Dominica</td><td>OECS multi-purpose ID in development</td><td>Build key into new ID</td></tr>
<tr><td>Ecuador</td><td>Electronic cédula; signature integration announced, not confirmed</td><td>Add key to chip card</td></tr>
<tr><td>Egypt</td><td>National ID; smart-ID pilot; phone ID</td><td>Build key into new ID</td></tr>
<tr><td>El Salvador</td><td>Polycarbonate DUI; digital DUI proposed</td><td>Build key into new ID</td></tr>
<tr><td>Equatorial Guinea</td><td>National ID; no holder key</td><td>Start card or phone key</td></tr>
<tr><td>Eritrea</td><td>National ID with fingerprints</td><td>Start card or phone key</td></tr>
<tr><td>Eswatini</td><td>Digital ID and PKI on the roadmap</td><td>Build key into new ID</td></tr>
<tr><td>Ethiopia</td><td>Fayda ID with QR; FaydaPass wallet in development</td><td>Build key into new ID</td></tr>
<tr><td>Fiji</td><td>National ID in development</td><td>Build key into new ID</td></tr>
<tr><td>Gabon</td><td>Electronic national ID card (CNIE)</td><td>Add key to chip card</td></tr>
<tr><td>Gambia</td><td>National ID system and digital ID planned</td><td>Build key into new ID</td></tr>
<tr><td>Ghana</td><td>Ghana Card with a dual-interface chip</td><td>Add key to chip card</td></tr>
<tr><td>Greece</td><td>2023 biometric ID card; Gov.gr Wallet copies; Citizen Card tendered</td><td>Build key into new ID</td></tr>
<tr><td>Grenada</td><td>OECS unique-ID plan</td><td>Build key into new ID</td></tr>
<tr><td>Guatemala</td><td>DPI card; chip stores data only</td><td>Add key to chip card</td></tr>
<tr><td>Guinea</td><td>Biometric ID card</td><td>Add key to chip card</td></tr>
<tr><td>Guinea-Bissau</td><td>Electronic biometric ID card</td><td>Add key to chip card</td></tr>
<tr><td>Guyana</td><td>2023 National Digital Identity Card with a cryptographic chip</td><td>Add key to chip card</td></tr>
<tr><td>Haiti</td><td>National ID card; no holder key</td><td>Start card or phone key</td></tr>
<tr><td>Honduras</td><td>Biometric DNI; BIEN wallet with QR credentials</td><td>Start card or phone key</td></tr>
<tr><td>Indonesia</td><td>KTP-el card and IKD app</td><td>Add key to chip card</td></tr>
<tr><td>Iraq</td><td>Unified National Card (40 million)</td><td>Add key to chip card</td></tr>
<tr><td>Jamaica</td><td>NIDS National Identification Card (2024)</td><td>Add key to chip card</td></tr>
<tr><td>Jordan</td><td>Smart National ID (NXP chip); Sanad app</td><td>Add key to chip card</td></tr>
<tr><td>Kenya</td><td>Maisha Card (microprocessor); signing planned</td><td>Add key to chip card</td></tr>
<tr><td>Kiribati</td><td>Digital National ID in development</td><td>Build key into new ID</td></tr>
<tr><td>Lao People's Democratic Republic</td><td>LAeID app and card</td><td>Build key into new ID</td></tr>
<tr><td>Lebanon</td><td>Identity card; e-signature work under way</td><td>Build key into new ID</td></tr>
<tr><td>Lesotho</td><td>National ID; 2026 digital ID pilot</td><td>Build key into new ID</td></tr>
<tr><td>Liberia</td><td>NIR biometric ID card</td><td>Add key to chip card</td></tr>
<tr><td>Libya</td><td>LY-DNID digital identity in pilot</td><td>Build key into new ID</td></tr>
<tr><td>Liechtenstein</td><td>eID.li phone app bound to one device</td><td>Build key into new ID</td></tr>
<tr><td>Madagascar</td><td>Izaho Tokana biometric enrolment (2026)</td><td>Build key into new ID</td></tr>
<tr><td>Malawi</td><td>NRB National ID; Nzika Wallet (2026)</td><td>Build key into new ID</td></tr>
<tr><td>Malaysia</td><td>MyKad (optional commercial PKI); MyDigital ID app</td><td>Add key to chip card</td></tr>
<tr><td>Maldives</td><td>National ID; eFaas app</td><td>Start card or phone key</td></tr>
<tr><td>Mali</td><td>AES biometric ID smart card</td><td>Add key to chip card</td></tr>
<tr><td>Marshall Islands</td><td>2025 identity act; ID cards</td><td>Build key into new ID</td></tr>
<tr><td>Mauritania</td><td>Biometric ID; Houwiyeti QR app</td><td>Add key to chip card</td></tr>
<tr><td>Mauritius</td><td>National ID card; 2024 Mobile ID (issuer-signed)</td><td>Add key to chip card</td></tr>
<tr><td>Mexico</td><td>INE voter card (QR); CURP digital identity planned</td><td>Build key into new ID</td></tr>
<tr><td>Micronesia (Federated States of)</td><td>Passport and voter ID</td><td>Start card or phone key</td></tr>
<tr><td>Morocco</td><td>CNIE2 (15 million) with an encrypted chip</td><td>Add key to chip card</td></tr>
<tr><td>Mozambique</td><td>Electronic identity pilot</td><td>Build key into new ID</td></tr>
<tr><td>Myanmar</td><td>e-ID UID; biometric smart cards</td><td>Add key to chip card</td></tr>
<tr><td>Namibia</td><td>National ID card</td><td>Start card or phone key</td></tr>
<tr><td>Nauru</td><td>Digital ID planned (2025–2030 strategy)</td><td>Build key into new ID</td></tr>
<tr><td>Nepal</td><td>National Identity Card / eNID</td><td>Add key to chip card</td></tr>
<tr><td>Nicaragua</td><td>2026 cédula format; no chip key</td><td>Start card or phone key</td></tr>
<tr><td>Niger</td><td>AES electronic ID smart card (2026)</td><td>Add key to chip card</td></tr>
<tr><td>Nigeria</td><td>NIN Mobile ID and National e-ID card</td><td>Add key to chip card</td></tr>
<tr><td>North Macedonia</td><td>National eID account; optional client certificate</td><td>Start card or phone key</td></tr>
<tr><td>Pakistan</td><td>NADRA Smart NIC; digital ID vault in development</td><td>Add key to chip card</td></tr>
<tr><td>Palau</td><td>Digital Residency card (RNS.ID)</td><td>Start card or phone key</td></tr>
<tr><td>Panama</td><td>2023 polycarbonate ID card; digital wallet</td><td>Start card or phone key</td></tr>
<tr><td>Papua New Guinea</td><td>SevisPass wallet planned</td><td>Build key into new ID</td></tr>
<tr><td>Paraguay</td><td>Identidad Electrónica online account</td><td>Start card or phone key</td></tr>
<tr><td>Philippines</td><td>PhilSys card (issuer-signed QR); eGovPH</td><td>Build key into new ID</td></tr>
<tr><td>Qatar</td><td>Qatar ID smart card; QDI app</td><td>Add key to chip card</td></tr>
<tr><td>Russian Federation</td><td>Gosuslugi account; server-generated Digital ID QR</td><td>Start card or phone key</td></tr>
<tr><td>Rwanda</td><td>National ID; e-ID without a hardware key</td><td>Build key into new ID</td></tr>
<tr><td>Saint Lucia</td><td>digiGov account token</td><td>Start card or phone key</td></tr>
<tr><td>Saint Vincent and the Grenadines</td><td>National ID card; multipurpose card planned</td><td>Build key into new ID</td></tr>
<tr><td>Samoa</td><td>National Digital ID from 2027</td><td>Build key into new ID</td></tr>
<tr><td>San Marino</td><td>Microchip ID card without a documented holder key</td><td>Add key to chip card</td></tr>
<tr><td>Sao Tome and Principe</td><td>Bilhete de Identidade; MOSIP digital ID in progress</td><td>Build key into new ID</td></tr>
<tr><td>Saudi Arabia</td><td>Third-generation National ID with a contactless chip</td><td>Add key to chip card</td></tr>
<tr><td>Senegal</td><td>Biometric ECOWAS ID card with chip</td><td>Add key to chip card</td></tr>
<tr><td>Seychelles</td><td>National ID card; SeyID app with document signing</td><td>Build key into new ID</td></tr>
<tr><td>Sierra Leone</td><td>Chip-based multipurpose e-ID card</td><td>Add key to chip card</td></tr>
<tr><td>Solomon Islands</td><td>Passport and voter ID</td><td>Start card or phone key</td></tr>
<tr><td>Somalia</td><td>NIRA cards and mobile IDs (issuer-signed)</td><td>Build key into new ID</td></tr>
<tr><td>South Africa</td><td>Smart ID card (since 2013) with a data chip</td><td>Add key to chip card</td></tr>
<tr><td>South Sudan</td><td>National ID; no holder key</td><td>Start card or phone key</td></tr>
<tr><td>Sri Lanka</td><td>Smart NIC (since 2017); e-NIC planned</td><td>Build key into new ID</td></tr>
<tr><td>Sudan</td><td>SUDAPASS digital identity with NFC registration</td><td>Build key into new ID</td></tr>
<tr><td>Suriname</td><td>Chip E-ID card without a verified holder key</td><td>Add key to chip card</td></tr>
<tr><td>Syrian Arab Republic</td><td>Unified digital identifier planned</td><td>Build key into new ID</td></tr>
<tr><td>Tajikistan</td><td>eKhizmat paid signature certificates</td><td>Start card or phone key</td></tr>
<tr><td>Thailand</td><td>DOPA smart ID card; ThaID app</td><td>Add key to chip card</td></tr>
<tr><td>Timor-Leste</td><td>Bilhete de Identidade</td><td>Start card or phone key</td></tr>
<tr><td>Togo</td><td>e-ID Togo NIU with QR</td><td>Build key into new ID</td></tr>
<tr><td>Tonga</td><td>TongaPass digital ID enrolling</td><td>Build key into new ID</td></tr>
<tr><td>Trinidad and Tobago</td><td>Government e-ID in development; VerifyTT</td><td>Build key into new ID</td></tr>
<tr><td>Tunisia</td><td>Mobile ID with remote ECDSA signing</td><td>Build key into new ID</td></tr>
<tr><td>Turkmenistan</td><td>E-government identifiers; card planned</td><td>Build key into new ID</td></tr>
<tr><td>Tuvalu</td><td>Civil registration only</td><td>Start card or phone key</td></tr>
<tr><td>Uganda</td><td>NIRA National ID card</td><td>Add key to chip card</td></tr>
<tr><td>United Republic of Tanzania</td><td>NIDA National ID card</td><td>Add key to chip card</td></tr>
<tr><td>Uzbekistan</td><td>ID card; signature certificates in the chip from 2026</td><td>Add key to chip card</td></tr>
<tr><td>Vanuatu</td><td>National ID card (QR); VanuatuID app in development</td><td>Build key into new ID</td></tr>
<tr><td>Venezuela</td><td>SAIME ID card; chip card announced</td><td>Build key into new ID</td></tr>
<tr><td>Viet Nam</td><td>Chip citizen ID card; VNeID with remote signing</td><td>Add key to chip card</td></tr>
<tr><td>Yemen</td><td>Smart-chip ID card (2024)</td><td>Add key to chip card</td></tr>
<tr><td>Zambia</td><td>INRIS biometric card forthcoming</td><td>Build key into new ID</td></tr>
<tr><td>Zimbabwe</td><td>National ID; ZimConnect portal login</td><td>Start card or phone key</td></tr>
</tbody></table>

### Recommendations

Every path leads to the same anchor: one non-exportable holder key per person in hardware, issued after an in-person identity check, with a fixed-pseudonym operation and a public certificate chain.

- **Add key to chip card.** Generate the key on the chip card you already issue.
- **Build key into new ID.** Build it into the card or the phone's secure hardware from the start. A QR code signed by the issuer, a central account, or a key held on a server does not qualify.
- **Start card or phone key.** Certify one key per person on a new chip card or in the phone's secure hardware.

## 4. Scope and sources

Each country was surveyed from government sites, certificate policies, card specifications and official middleware. The facts that decide each Group A and B verdict were checked a second time. Group A means the card's holder operation and issuance meet the four requirements; only Japan has been integrated and tested with APC. Group C means no qualifying credential was found in public sources.

Sources for Groups A and B:

- **Albania**: [azht.gov.al](https://azht.gov.al/index.php/informacion-mbi-nenshkrimin-elektronik-per-qytetarn/)
- **Argentina**: [www.argentina.gob.ar](https://www.argentina.gob.ar/interior/dni/nuevo-dni-electronico)
- **Armenia**: [ekeng.am](https://ekeng.am/en/pin_code_activation)
- **Azerbaijan**: [mincom.gov.az](https://mincom.gov.az/en/media-en/news/new-generation-id-cards-will-have-e-signature-certificates370)
- **Belarus**: [cryptotech.by](https://cryptotech.by/about/news/tekhnicheskaya_dokumentatsiya/)
- **Benin**: [www.anip.bj](https://www.anip.bj/service/carte-identite-biometrique)
- **Bosnia and Herzegovina**: [www.iddeea.gov.ba](https://www.iddeea.gov.ba/en/digital-representation/)
- **Cabo Verde**: [pki.cni.gov.cv](https://pki.cni.gov.cv/pub/pol/dpc_eceid.html.pdf)
- **Chile**: [www.diariooficial.interior.gob.cl](https://www.diariooficial.interior.gob.cl/publicaciones/2024/12/07/44018/01/2580493.pdf)
- **Croatia**: [www.eid.hr](https://www.eid.hr/datastore/file/49/EN-HRIDCA-Certification-Practice-Statement-2.4.pdf)
- **Dominican Republic**: [nuevacedula.jce.gob.do](https://nuevacedula.jce.gob.do/preguntas-frecuentes)
- **Georgia**: [id.ge](https://id.ge/en/download/); [id.ge](https://id.ge/kb/pages/viewpage.action?pageId=16974078)
- **Hungary**: [eszemelyi.hu](https://eszemelyi.hu/en/the-eid-card/)
- **Iceland**: [repo.audkenni.is](https://repo.audkenni.is/en/CertificateProfiles/AK-CPR-V.1.8.pdf)
- **Iran**: [matiran.ir](https://matiran.ir/national-id-card/)
- **Kazakhstan**: [pki.gov.kz](https://pki.gov.kz/docs/nl_ru/smartcards/)
- **Kuwait**: [services.paci.gov.kw](https://services.paci.gov.kw/upload/12b8b69b-977d-4efa-95cc-a43c5f792d2e.pdf)
- **Kyrgyzstan**: [digital.gov.kg](https://digital.gov.kg/digital-recources/elektronnaya-podpis/)
- **Latvia**: [github.com/eID-LV/Middleware](https://github.com/eID-LV/Middleware/blob/master/OTLvCSPCore/pkcs11-services.cpp)
- **Lithuania**: [www.nsc.vrm.lt](https://www.nsc.vrm.lt/docs/MD_CPS_v1.1_EN.pdf)
- **Luxembourg**: [ctie.gouvernement.lu](https://ctie.gouvernement.lu/en/actualites/dossiers/eID/eID.html)
- **Malta**: [repository.qca.gov.mt](https://repository.qca.gov.mt/)
- **Moldova**: [semnatura.md](https://semnatura.md/instalare/Dist/CPS_CPP_13.06.2025_eng.pdf); [esemnbun.md](https://esemnbun.md/docs/developers/card-protocol/)
- **Monaco**: [mconnect.gouv.mc](https://mconnect.gouv.mc/en/manage/electronic-certificates)
- **Mongolia**: [burtgel.gov.mn](https://burtgel.gov.mn/post/61211)
- **Montenegro**: [www.gov.me](https://www.gov.me/clanak/o-elektronskoj-licnoj-karti)
- **Oman**: [prod.mtcit.gov.om](https://prod.mtcit.gov.om/itaportal/Data/SiteImgGallery/202091113936469/1004_GDOC_CP_eID_Citizen_and_Resident_v_0.7.pdf)
- **Peru**: [pki.reniec.gob.pe](https://pki.reniec.gob.pe/docs/docsrepo/20260604_CPS_ECEP-RENIEC_ROOT3YROOT5_V5.1.pdf); [github.com/codestation/peru-dnie-pkcs11](https://github.com/codestation/peru-dnie-pkcs11/blob/b3cdc5e23fcf098c00a376cf6f958886d29a9893/src/api/mechanism.rs)
- **Romania**: [carteadeidentitate.gov.ro](https://carteadeidentitate.gov.ro/)
- **Saint Kitts and Nevis**: [technology.gov.kn](https://technology.gov.kn/portfolio/e-id-project/)
- **Serbia**: [crl.mup.gov.rs](https://crl.mup.gov.rs/eng.html); [github.com/ubavic/srb-id-pkcs11](https://github.com/ubavic/srb-id-pkcs11)
- **Slovakia**: [eidas.minv.sk](https://eidas.minv.sk/download/files/windows/Prirucka_Certifikaty.pdf); [nove.slovensko.sk](https://nove.slovensko.sk/aplikacie-kvalifikovany-elektronicky-podpis/informacie-pre-integratorov-aplikacii-pre-kep)
- **Slovenia**: [www.si-trust.gov.si](https://www.si-trust.gov.si/sl/podpora-uporabnikom/pogosta-vprasanja/elektronska-osebna-izkaznica)
- **Türkiye**: [www.nvi.gov.tr](https://www.nvi.gov.tr/corum/turkiye-cumhuriyeti-kimlik-karti-ile-hayat-daha-kolay)
- **Ukraine**: [dmsu.gov.ua](https://dmsu.gov.ua/faq/kvalifikovanij-elektronnij-pidpis-kep.html)
- **United Arab Emirates**: [icp.gov.ae](https://icp.gov.ae/en/sdk-toolkit/toolkit/)
- **Uruguay**: [www.gub.uy](https://www.gub.uy/agencia-gobierno-electronico-sociedad-informacion-conocimiento/comunicacion/publicaciones/documentacion-tecnica-id-uruguay/documentacion-tecnica-id-uruguay-9)
