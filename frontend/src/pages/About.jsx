import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { apiUrl } from "../config/api";
import { useJsonResource } from "../hooks/useJsonResource";
import "../styles/about.css";
import dataIcon from "../assets/icons/portal/data.svg";
import decisionIcon from "../assets/icons/portal/risk.svg";
import collaborationIcon from "../assets/icons/statistics/providers.svg";
import inceptionIcon from "../assets/icons/statistics/sites.svg";
import firstAtlasCover from "../assets/sarva-first-atlas-cover.png";
import secondAtlasCover from "../assets/sarva-second-atlas-cover.png";
import catalogue2015 from "../assets/sarva-2015-catalogue.png";
import portal2020 from "../assets/sarva-2020-portal.png";
import expansion2022 from "../assets/sarva-2022-23-expansion.png";
import capacity2023 from "../assets/sarva-2023-24-capacity.png";
import climateRisk2024 from "../assets/sarva-2024-25-climate-risk.png";
import toolsIcon from "../assets/icons/portal/tools.svg";
import phaseFourVision from "../assets/sarva-2026-phase-four.png";

const history = [
    { date: "2008", title: "Inception", description: "SARVA began under the Global Change Grand Challenge.", icon: inceptionIcon },
    { date: "2010–2012", title: "First atlas", description: "The first printed atlas appeared under the theme Mapping the Way to a Resilient Future.", image: firstAtlasCover, imageAlt: "Cover of the first South African Risk and Vulnerability Atlas" },
    { date: "2015", title: "SAEON stewardship", description: "SAEON took the lead in developing the platform.", image: catalogue2015, imageAlt: "Screenshot of the 2015 SARVA catalogue" },
    { date: "2017–2018", title: "Second edition", description: "Launched in February 2018, the second edition expanded coverage of climate risk and evidence across sectors.", image: secondAtlasCover, imageAlt: "Cover of the second South African Risk and Vulnerability Atlas" },
    { date: "2020", title: "SARVA III", description: "The open-science portal brought together maps, dashboards and municipal risk profiles.", image: portal2020, imageAlt: "Screenshot of the SARVA III portal home page" },
    { date: "2022/23", title: "Implementation expansion", description: "The Strategic Science Missions helped expand the available data and tools.", image: expansion2022, imageAlt: "Map of South Africa with a magnifying glass highlighting data points" },
    { date: "2023/24", title: "Capacity and open source", description: "Work focused on technical skills, data integration and open-source workflows.", image: capacity2023, imageAlt: "Illustration of a group discussing weather information" },
    { date: "2024/25", title: "Climate risk intelligence", description: "The Climate Risk Report and collaboration across institutions were a focus.", image: climateRisk2024, imageAlt: "Climate Risk Report and factsheet covers" },
    { date: "2025/26", title: "Platform modernisation", description: "Updates included an improved interface and analytical tools.", icon: toolsIcon },
    { date: "2026+", title: "Phase 4 vision", description: "Modular by design, SARVA connects partner data and services through integrated APIs for smarter risk analysis.", image: phaseFourVision, imageAlt: "A layered platform connecting people, environmental data and analytics", future: true },
];

const pillars = [
    {
        title: "Findable data",
        icon: dataIcon,
        body: "Search SAEON catalogue records, SARVA resources, observation feeds and supporting environmental products from a single place.",
    },
    {
        title: "Decision support",
        icon: decisionIcon,
        body: "Use maps, dashboards, indicators and briefings that connect hazards with exposure, vulnerability and response context.",
    },
    {
        title: "Open collaboration",
        icon: collaborationIcon,
        body: "SARVA depends on shared data, open standards and partner knowledge across research, government and civil society.",
    },
];

const definitions = [
    {
        term: "Hazard",
        body: "A potentially damaging event, trend or physical condition such as drought, flood, heat, fire weather, biodiversity loss or disease outbreak.",
    },
    {
        term: "Exposure",
        body: "People, ecosystems, infrastructure, livelihoods, services and assets located where they may be affected.",
    },
    {
        term: "Vulnerability",
        body: "The sensitivity of exposed systems and their capacity to anticipate, cope, adapt and recover.",
    },
    {
        term: "Risk",
        body: "The likelihood of adverse impacts emerging from the interaction of hazards, exposure and vulnerability.",
    },
];

const frameworkLinks = [
    {
        group: "Risk frameworks",
        icon: decisionIcon,
        links: [
            {
                title: "Sendai Framework for Disaster Risk Reduction",
                href: "https://www.undrr.org/publication/sendai-framework-disaster-risk-reduction-2015-2030",
                detail: "UNDRR framework for understanding disaster risk, strengthening governance, investing in resilience and improving preparedness.",
            },
            {
                title: "IPCC AR6: Impacts, Adaptation and Vulnerability",
                href: "https://www.ipcc.ch/report/ar6/wg2/",
                detail: "Climate risk, vulnerability, adaptation limits and decision-making context, including the Africa chapter.",
            },
        ],
    },
    {
        group: "Data principles",
        icon: dataIcon,
        links: [
            {
                title: "FAIR Principles",
                href: "https://www.go-fair.org/fair-principles/",
                detail: "Findable, accessible, interoperable and reusable data principles used across research data systems.",
            },
            {
                title: "CARE Principles for Indigenous Data Governance",
                href: "https://www.gida-global.org/care",
                detail: "Collective benefit, authority to control, responsibility and ethics for people- and community-centred data governance.",
            },
            {
                title: "Open Data Charter Principles",
                href: "https://opendatacharter.org/principles/",
                detail: "Open by default, timely, accessible, comparable, governance-focused and innovation-enabling public data.",
            },
        ],
    },
    {
        group: "Essential variables",
        icon: inceptionIcon,
        links: [
            {
                title: "Essential Climate Variables",
                href: "https://gcos.wmo.int/site/global-climate-observing-system-gcos/essential-climate-variables",
                detail: "GCOS climate-observation variables across atmosphere, ocean and terrestrial domains.",
            },
            {
                title: "Essential Biodiversity Variables",
                href: "https://geobon.org/ebvs/what-are-ebvs/",
                detail: "GEO BON biological measurements for tracking biodiversity change across time, space and biological levels.",
            },
            {
                title: "Essential Ocean Variables",
                href: "https://goosocean.org/what-we-do/framework/essential-ocean-variables/",
                detail: "GOOS ocean observing variables for physics, biogeochemistry, biology and ecosystems.",
            },
        ],
    },
];

export default function About() {
    const { data: heroResponse } = useJsonResource("/api/site/hero", { cache: true });
    const heroImagePath = heroResponse?.status === "ok" ? heroResponse.data?.image_path : null;
    const [activeMilestone, setActiveMilestone] = useState(0);
    const timelineRef = useRef(null);
    const timelineDragStart = useRef(null);
    const selectedMilestone = history[activeMilestone];

    useEffect(() => {
        const timeline = timelineRef.current;
        const card = timeline.children[activeMilestone];
        const viewport = timeline.getBoundingClientRect();
        const bounds = card.getBoundingClientRect();
        const left = bounds.left - viewport.left - 4;
        const right = bounds.right - viewport.right + 4;

        if (left < 0 || right > 0) {
            timeline.scrollBy({ left: left < 0 ? left : right });
        }
    }, [activeMilestone]);

    function stepTimeline(direction) {
        setActiveMilestone((current) => Math.max(0, Math.min(history.length - 1, current + direction)));
    }

    function startTimelineDrag(event) {
        if (event.button !== 0 || !event.target.closest(".sarva-aboutPage__milestoneIcon")) return;
        timelineDragStart.current = { pointer: event.pointerId, x: event.clientX, y: event.clientY };
        event.currentTarget.setPointerCapture(event.pointerId);
    }

    function endTimelineDrag(event) {
        const start = timelineDragStart.current;
        timelineDragStart.current = null;
        if (!start || start.pointer !== event.pointerId) return;

        const distance = event.clientX - start.x;
        if (Math.abs(distance) < 40 || Math.abs(distance) <= Math.abs(event.clientY - start.y)) return;
        stepTimeline(distance < 0 ? 1 : -1);
    }

    return (
        <div className="sarva-aboutPage">
            <section className="sarva-aboutPage__hero"
                style={heroImagePath ? { "--about-hero-image": `url(${JSON.stringify(apiUrl(heroImagePath))})` } : undefined}>
                <header className="sarva-aboutPage__heroHeading">
                    <span>SARVA version 4</span>
                    <h1>South African Risk & Vulnerability Atlas</h1>
                </header>
                <div>
                    <p>
                        SARVA is an open science platform for discovering, connecting and using environmental risk and
                        vulnerability information for South Africa.
                    </p>
                    <div className="sarva-aboutPage__actions">
                        <Link to="/search">Search SAEON data</Link>
                        <Link to="/resources">Open resources</Link>
                    </div>
                </div>
                <aside aria-label="SARVA at a glance">
                    <strong>Open by design</strong>
                    <p>
                        Version 4 brings the atlas into a more integrated web platform: live map layers, smart catalogue
                        search, curated reports and stories, supporting data links, monitoring updates and admin tools
                        for keeping resources current.
                    </p>
                </aside>
            </section>

            <section className="sarva-aboutPage__history" aria-labelledby="sarva-history-title">
                <header>
                    <div>
                        <h2 id="sarva-history-title">History &amp; evolution</h2>
                        <p>From printed atlas to modular, API-driven system</p>
                    </div>
                    <div className="sarva-aboutPage__timelineControls">
                        <button type="button" aria-controls="sarva-history-timeline" disabled={activeMilestone === 0} onClick={() => stepTimeline(-1)}>← Previous</button>
                        <button type="button" aria-controls="sarva-history-timeline" disabled={activeMilestone === history.length - 1} onClick={() => stepTimeline(1)}>Next →</button>
                    </div>
                </header>
                <p className="sarva-aboutPage__timelineStatus" aria-live="polite">
                    {activeMilestone + 1} of {history.length} · {selectedMilestone.date} · {selectedMilestone.title}
                </p>
                <ol className="sarva-aboutPage__timeline" id="sarva-history-timeline" ref={timelineRef} role="list"
                    aria-label="SARVA milestones, 2008 to 2026 and beyond" onPointerDown={startTimelineDrag}
                    onPointerUp={endTimelineDrag} onPointerCancel={() => { timelineDragStart.current = null; }}>
                    {history.map((milestone, index) => (
                        <li key={milestone.date} className={milestone.future ? "sarva-aboutPage__milestone--future" : undefined}
                            aria-current={index === activeMilestone ? "step" : undefined}>
                            <button type="button" className="sarva-aboutPage__milestoneDate"
                                aria-label={milestone.date + " " + milestone.title} onClick={() => setActiveMilestone(index)}>
                                {milestone.date}
                            </button>
                            <div className={milestone.image ? "sarva-aboutPage__milestoneIcon sarva-aboutPage__milestoneIcon--archive" : "sarva-aboutPage__milestoneIcon"}>
                                <img src={milestone.image || milestone.icon} alt={milestone.imageAlt || ""} draggable={false} />
                            </div>
                            <h3>{milestone.title}</h3>
                            <p>{milestone.description}</p>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="sarva-aboutPage__section">
                <div className="sarva-aboutPage__copy">
                    <span className="sarva-aboutPage__eyebrow">Purpose</span>
                    <h2>Built for risk-aware decisions</h2>
                    <p>
                        The South African Risk and Vulnerability Atlas provides access to decision-ready data,
                        dashboards, maps, indicators, reports and source links covering natural and human-driven hazards.
                        It helps municipalities, researchers, government departments, practitioners and communities
                        understand changing risk and vulnerability conditions.
                    </p>
                    <p>
                        SARVA combines spatial and non-spatial information from many organisations, including data on
                        climate, land cover, biodiversity, settlement patterns, infrastructure, health, poverty,
                        drought, water stress and disaster resilience. The atlas is a living product: records, links and
                        supporting data are updated as new information becomes available.
                    </p>
                </div>
            </section>

            <section className="sarva-aboutPage__pillars" aria-label="SARVA version 4 priorities">
                {pillars.map((pillar) => (
                    <article key={pillar.title}>
                        <h2><img src={pillar.icon} alt="" />{pillar.title}</h2>
                        <p>{pillar.body}</p>
                    </article>
                ))}
            </section>

            <section className="sarva-aboutPage__section">
                <div className="sarva-aboutPage__copy">
                    <span className="sarva-aboutPage__eyebrow">Open access</span>
                    <h2>FAIR data, maintained infrastructure</h2>
                    <p>
                        SARVA is implemented by the South African Environmental Observation Network, with data systems
                        and products supported through SAEON's uLwazi capability. The platform supports the publication,
                        discovery, dissemination and visualisation of global-change data using open access and FAIR data
                        principles: findable, accessible, interoperable and reusable.
                    </p>
                    <p>
                        The platform relies on collaboration and data sharing from institutions and organisations across
                        South Africa. Version 4 strengthens that model with clearer catalogue routes, resource link
                        checks, supporting data cards and routes for submitting or curating data.
                    </p>
                </div>
            </section>

            <section className="sarva-aboutPage__frameworks">
                <div>
                    <span>Frameworks and principles</span>
                    <h2>Reference points behind the atlas</h2>
                    <p>
                        SARVA v4 is organised around risk, open data and environmental observation frameworks that help
                        make catalogue records, live layers and resource links more comparable and easier to reuse.
                    </p>
                </div>
                <div className="sarva-aboutPage__frameworkGrid">
                    {frameworkLinks.map((group) => (
                        <article key={group.group}>
                            <h3><img src={group.icon} alt="" />{group.group}</h3>
                            <div>
                                {group.links.map((item) => (
                                    <a href={item.href} key={item.title} target="_blank" rel="noopener noreferrer">
                                        <strong>{item.title}</strong>
                                        <small>{item.detail}</small>
                                        <span className="sarva-aboutPage__frameworkArrow" aria-hidden="true">↗</span>
                                    </a>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="sarva-aboutPage__risk">
                <div>
                    <span>Understanding risk and vulnerability</span>
                    <h2>How hazard, exposure and vulnerability shape risk</h2>
                    <p>
                        SARVA treats risk as a relationship between hazards, exposure and vulnerability. This makes the
                        atlas useful for adaptation planning, disaster risk reduction, environmental management and
                        public-interest decision support.
                    </p>
                </div>
                <div className="sarva-aboutPage__definitions">
                    {definitions.map((item) => (
                        <article key={item.term}>
                            <strong>{item.term}</strong>
                            <p>{item.body}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="sarva-aboutPage__section">
                <div className="sarva-aboutPage__copy">
                    <span className="sarva-aboutPage__eyebrow">Team</span>
                    <h2>Implemented by SAEON</h2>
                    <p>
                        SAEON leads and implements SARVA with expertise in environmental observation, climate and global
                        change data, geospatial analysis, data curation, decision-support tools, systems development and
                        stakeholder engagement.
                    </p>
                </div>
                <div className="sarva-aboutPage__citation">
                    <h3>How to cite SARVA</h3>
                    <p>Keebine, G., Pienaar, M., Mfopa, C., Jiyane, S., and Chilaone, L. 2026.
                        <cite> South African Risk and Vulnerability Atlas.</cite> Version 4. Pretoria: SAEON.</p>
                    <p><strong>Version 3 contributors (2020)</strong> Davis-Reddy, C.L., Hilgart, A., Hlanane, K.,
                        Pienaar, M., Wilson, H., and Chiloane, L. Available at <Link to="/">sarva.saeon.ac.za</Link>.</p>
                </div>
            </section>
        </div>
    );
}
