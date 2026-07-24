export default function About() {
  return (
    <main className="max-w-container-max mx-auto px-gutter py-3xl">
    {/* Hero Section: Mission */}
    <section className="mb-3xl text-center max-w-3xl mx-auto">
    <span className="text-primary font-label-md text-label-md tracking-widest uppercase mb-sm block">Our Mission</span>
    <h1 className="text-display-lg font-display-lg mb-lg text-on-surface">Empowering communities through radical transparency.</h1>
    <p className="text-body-lg font-body-lg text-on-surface-variant leading-relaxed">
                    CivicPulse exists to bridge the gap between citizens and local government. We believe that every resident deserves a direct, frictionless way to improve their neighborhood, and every official deserves the data to make it happen.
                </p>
    </section>
    {/* Why CivicPulse Exists: Bento Grid */}
    <section className="grid grid-cols-1 md:grid-cols-3 gap-lg mb-3xl">
    <div className="md:col-span-2 bg-surface-container border border-outline-variant p-2xl rounded-xl flex flex-col justify-end min-h-[320px] relative overflow-hidden group">
    <div className="absolute inset-0 z-0 opacity-10 group-hover:opacity-20 transition-opacity">
    <img className="w-full h-full object-cover" data-alt="A macro photograph of an urban architectural detail with clean lines and geometric shadows. The lighting is crisp and bright, following a professional architectural photography style. The colors are neutral whites and soft blues, creating a sense of organized civic space and dependability." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDr84LyGkuqM-IQlPwCWfpX07d7di7nbUtiw7fw6FEts1Dx0CoOKECgBVhiRXzFWiWv4Nfj0-LwYR4__W5hLyr7znf4JOJMjd6gwl3wr5wYi6RNFzXiMydxiiIU4upLALdvE4Z6Dow1iS47wVZjMML9viIH8xsobpNQMPS5ia5M2Hp3a2kbhjlJdLMF_49_MXRSXQA6v4CHydJh9xJ4s2RQsuGqvXoZ3djLONd4NcPqYqFtHtGVtaqi"/>
    </div>
    <div className="relative z-10">
    <h2 className="text-headline-lg font-headline-lg mb-md">Bridging the Communication Gap</h2>
    <p className="text-body-md font-body-md text-on-surface-variant">Traditional reporting methods are slow, opaque, and frustrating. We replace paper trails with real-time digital accountability.</p>
    </div>
    </div>
    <div className="bg-primary-container text-on-primary-container p-2xl rounded-xl flex flex-col justify-center items-center text-center">
    <span className="material-symbols-outlined text-4xl mb-md" style={{fontVariationSettings: "'opsz' 48"}}>query_stats</span>
    <h3 className="text-headline-md font-headline-md mb-sm">Data-Driven Decisons</h3>
    <p className="text-body-md font-body-md opacity-90">Turning individual complaints into aggregate data points for long-term city planning.</p>
    </div>
    <div className="bg-secondary-container text-on-secondary-container p-2xl rounded-xl flex flex-col justify-center items-center text-center">
    <span className="material-symbols-outlined text-4xl mb-md" style={{fontVariationSettings: "'opsz' 48"}}>groups</span>
    <h3 className="text-headline-md font-headline-md mb-sm">Community Led</h3>
    <p className="text-body-md font-body-md opacity-90">Owned by no one, used by everyone. A neutral platform for public good.</p>
    </div>
    <div className="md:col-span-2 bg-surface-container-highest p-2xl rounded-xl flex flex-col justify-center">
    <div className="flex items-start gap-lg">
    <div className="bg-white p-md rounded-full shadow-sm">
    <span className="material-symbols-outlined text-primary">verified</span>
    </div>
    <div>
    <h3 className="text-headline-md font-headline-md mb-sm">Radical Accountability</h3>
    <p className="text-body-md font-body-md text-on-surface-variant">Every report is public. Every status update is timestamped. We hold the system accountable through visibility.</p>
    </div>
    </div>
    </div>
    </section>
    {/* How It Works: Timeline */}
    <section className="mb-3xl scroll-mt-header" id="workflow">
    <h2 className="text-headline-lg font-headline-lg text-center mb-2xl">The Resolution Workflow</h2>
    <div className="relative">
    {/* Vertical Line for mobile */}
    <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-outline-variant transform -translate-x-1/2"></div>
    <div className="space-y-xl relative">
    {/* Step 1 */}
    <div className="flex flex-col md:flex-row items-center gap-lg">
    <div className="md:w-1/2 md:text-right">
    <h4 className="text-title-lg font-title-lg text-primary">1. Identify &amp; Report</h4>
    <p className="text-body-md font-body-md text-on-surface-variant">Spot a pothole, broken streetlight, or graffiti. Snap a photo and pin the location via the CivicPulse app.</p>
    </div>
    <div className="z-10 bg-primary w-10 h-10 rounded-full flex items-center justify-center text-white ring-8 ring-surface shrink-0">
    <span className="material-symbols-outlined text-sm">photo_camera</span>
    </div>
    <div className="md:w-1/2"></div>
    </div>
    {/* Step 2 */}
    <div className="flex flex-col md:flex-row items-center gap-lg">
    <div className="md:w-1/2"></div>
    <div className="z-10 bg-primary w-10 h-10 rounded-full flex items-center justify-center text-white ring-8 ring-surface shrink-0">
    <span className="material-symbols-outlined text-sm">send</span>
    </div>
    <div className="md:w-1/2">
    <h4 className="text-title-lg font-title-lg text-primary">2. Triage &amp; Assign</h4>
    <p className="text-body-md font-body-md text-on-surface-variant">Our AI routes the report to the correct city department within minutes. No manual redirection needed.</p>
    </div>
    </div>
    {/* Step 3 */}
    <div className="flex flex-col md:flex-row items-center gap-lg">
    <div className="md:w-1/2 md:text-right">
    <h4 className="text-title-lg font-title-lg text-primary">3. Real-time Progress</h4>
    <p className="text-body-md font-body-md text-on-surface-variant">Receive notifications as the status changes from 'Pending' to 'In Progress'. View comments from the maintenance crew.</p>
    </div>
    <div className="z-10 bg-primary w-10 h-10 rounded-full flex items-center justify-center text-white ring-8 ring-surface shrink-0">
    <span className="material-symbols-outlined text-sm">update</span>
    </div>
    <div className="md:w-1/2"></div>
    </div>
    {/* Step 4 */}
    <div className="flex flex-col md:flex-row items-center gap-lg">
    <div className="md:w-1/2"></div>
    <div className="z-10 bg-secondary w-10 h-10 rounded-full flex items-center justify-center text-white ring-8 ring-surface shrink-0">
    <span className="material-symbols-outlined text-sm">task_alt</span>
    </div>
    <div className="md:w-1/2">
    <h4 className="text-title-lg font-title-lg text-secondary">4. Verified Resolution</h4>
    <p className="text-body-md font-body-md text-on-surface-variant">Issue resolved. We ask for your feedback to ensure the fix meets community standards.</p>
    </div>
    </div>
    </div>
    </div>
    </section>
    {/* Privacy & FAQ: Two Column */}
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-3xl mb-3xl">
    {/* FAQ */}
    <div className="bg-white border border-outline-variant p-2xl rounded-xl h-fit">
    <h3 className="text-headline-md font-headline-md mb-xl">Frequently Asked Questions</h3>
    <div className="space-y-lg">
    <details className="group border-b border-outline-variant pb-md" open="">
    <summary className="list-none flex justify-between items-center cursor-pointer font-title-lg text-on-surface">
                                Is my personal information public?
                                <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
    </summary>
    <p className="mt-md text-body-md text-on-surface-variant leading-relaxed">
                                No. While the issue report and photos are public, your name and contact details are only shared with the city officials responsible for the repair.
                            </p>
    </details>
    <details className="group border-b border-outline-variant pb-md">
    <summary className="list-none flex justify-between items-center cursor-pointer font-title-lg text-on-surface">
                                How fast do issues get fixed?
                                <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
    </summary>
    <p className="mt-md text-body-md text-on-surface-variant leading-relaxed">
                                Response times vary by department and severity. Emergency safety issues are usually prioritized within 24-48 hours.
                            </p>
    </details>
    <details className="group border-b border-outline-variant pb-md">
    <summary className="list-none flex justify-between items-center cursor-pointer font-title-lg text-on-surface">
                                Who can use CivicPulse?
                                <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
    </summary>
    <p className="mt-md text-body-md text-on-surface-variant leading-relaxed">
                                Any resident, commuter, or visitor within the participating municipal boundaries. It is free for all citizens.
                            </p>
    </details>
    </div>
    </div>
    {/* Privacy */}
    <div className="flex flex-col gap-lg">
    <div className="bg-surface-container-low p-2xl rounded-xl border border-primary-fixed">
    <h3 className="text-headline-md font-headline-md mb-md flex items-center gap-sm">
    <span className="material-symbols-outlined text-primary">security</span>
                            Privacy First
                        </h3>
    <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed mb-md">
                            We operate on a "Privacy by Design" principle. We only collect the minimum data required to verify a report. We never sell your location data to third parties.
                        </p>
    <ul className="space-y-sm">
    <li className="flex items-center gap-xs text-caption font-caption text-on-surface-variant">
    <span className="material-symbols-outlined text-xs text-primary">check_circle</span>
                                End-to-end encryption for user profiles
                            </li>
    <li className="flex items-center gap-xs text-caption font-caption text-on-surface-variant">
    <span className="material-symbols-outlined text-xs text-primary">check_circle</span>
                                Automatic blurring of faces and license plates
                            </li>
    <li className="flex items-center gap-xs text-caption font-caption text-on-surface-variant">
    <span className="material-symbols-outlined text-xs text-primary">check_circle</span>
                                GDPR and CCPA compliant data handling
                            </li>
    </ul>
    </div>
    <div className="bg-surface-container-highest p-2xl rounded-xl border border-outline-variant">
    <h3 className="text-headline-md font-headline-md mb-md">Transparency Report</h3>
    <p className="text-body-md font-body-md text-on-surface-variant">
                            Every year we publish a full audit of our platform performance, including response rates, uptime, and data privacy audits.
                        </p>
    <a className="mt-lg inline-flex items-center gap-sm text-primary font-label-md text-label-md hover:underline" href="#">
                            Download 2023 Report
                            <span className="material-symbols-outlined text-sm">download</span>
    </a>
    </div>
    </div>
    </section>
    {/* Team Section */}
    <section className="mb-3xl">
    <div className="text-center mb-2xl">
    <h2 className="text-headline-lg font-headline-lg">Built by Civic Engineers</h2>
    <p className="text-body-lg font-body-lg text-on-surface-variant max-w-2xl mx-auto mt-sm">
                        Our team brings together experts from urban planning, software engineering, and public policy.
                    </p>
    </div>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-lg">
    {/* Team Member 1 */}
    <div className="text-center group">
    <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-md border-4 border-surface shadow-md group-hover:border-primary transition-all">
    <img className="w-full h-full object-cover" data-alt="A professional headshot of a woman with a confident and friendly expression. She is in a bright, modern office setting with soft, natural lighting. The style is clean corporate photography with a focus on approachability and professionalism. Soft blues and grays dominate the background." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCe741bVj6xQSXeVmU8--jFCB8sNk-TWXk4AKsXwD9oBNUFWKixWykeOoZ-y4VT9bDaEsk0qa2m1ASvPucACA_OOm3tL7ZdbLgjYagmKe8CKPMsi1sFHhPLO6hOXGOS5zutM_e4EGCakYEEX3t6N4vqe9BcTtcNYRCuvLnyBcPyxlQ5BColMENauhTDkMwaQh9cNcbGRFzaYK7r6mo_wP0BiGjwnUdkYPoVo3jsJ6pVqT4phSyeielp"/>
    </div>
    <h4 className="font-title-lg text-title-lg">Sarah Chen</h4>
    <p className="text-caption font-caption text-primary">CEO &amp; Founder</p>
    </div>
    {/* Team Member 2 */}
    <div className="text-center group">
    <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-md border-4 border-surface shadow-md group-hover:border-primary transition-all">
    <img className="w-full h-full object-cover" data-alt="A professional portrait of a man in his late 30s, wearing a modern minimalist sweater. He is in a brightly lit studio environment that suggests a high-tech creative atmosphere. The lighting is balanced and crisp, reflecting a professional and dependable persona. Colors are muted and sophisticated." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEBwlMDkyC7S3qU9p0MALZrgvH_C5Tea64oErhypwRkWNY_YhnOMiW_f9mPOyaFscV5Kzlqtp2f3qLc3DgKahnXNXku9V8flZ6GPVTwWUvxTOS5AyWzbQ1bH2NwZkYWdRmCg_vgf2_beGwCMCgqh8-cQtvm3dSXe_Fu-Z_hOR45cBm8Os2K-_8egwlpvaqmIiyyC6h1MbWYTEjwkeUCWiOnGwTCCmyjukzapHm-Yo_lFiZDazZjldE"/>
    </div>
    <h4 className="font-title-lg text-title-lg">Marcus Thorne</h4>
    <p className="text-caption font-caption text-primary">CTO</p>
    </div>
    {/* Team Member 3 */}
    <div className="text-center group">
    <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-md border-4 border-surface shadow-md group-hover:border-primary transition-all">
    <img className="w-full h-full object-cover" data-alt="A professional headshot of a woman with glasses, smiling warmly. The setting is a bright, airy architectural office with blurred drafting tables in the background. The style is bright and optimistic, with a clean aesthetic emphasizing clarity and trust. High-key lighting with soft, warm tones." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhkE8ou3xD1tL5PbRU-_gMGiOejIod0z0K5B7GYFIEbflrpMEAptpu7HcGTJZRF7luh1T9FKIDf-ou69ONEUixnLlxl4R4XFo1rTB-VAaHVzVAVMbqEUQOpCKEfBwb9vGMklL3UTD12ENpz-63W3_V8P3vy2iH2WJHafv1dit5ZjQEijADU9yfe_MiEZvo19YkWvF9vcl1pC13Eb9-UdCxsnVPud2A34NBgGTeeau_zLpdm9AMBNcV"/>
    </div>
    <h4 className="font-title-lg text-title-lg">Dr. Elena Rodriguez</h4>
    <p className="text-caption font-caption text-primary">Director of Policy</p>
    </div>
    {/* Team Member 4 */}
    <div className="text-center group">
    <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-md border-4 border-surface shadow-md group-hover:border-primary transition-all">
    <img className="w-full h-full object-cover" data-alt="A sharp, professional portrait of a younger man with a friendly, eager expression. He is against a simple, light gray background with modern lighting that highlights his features cleanly. The aesthetic is efficient and corporate yet accessible, using a palette of blues and whites to signify dependability." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAD-fvToDw8G9aiuYAN2afBuD3lBqKw4YMKWDS3mZ04yZ8dA0B8ee5kt9gDVHNnmfU0gDr2Jx2_z1HxDEBZYTRsEVvPEbB005Et9nKaZygLeXAz73evp8_UwCorpndGOY5TrsUuyMWmVbcpnR1F6A6mB6ZmZS2XDTGr_GhyFpDez3mV5gKeugnJTP49FpgXI1_P0P3L-h-kqEYW0yy3AHlulxUBWOCtZyfESRbxIAeKNDZbcHxV9OCO"/>
    </div>
    <h4 className="font-title-lg text-title-lg">James Wu</h4>
    <p className="text-caption font-caption text-primary">Product Design</p>
    </div>
    </div>
    </section>
    </main>
  );
}
