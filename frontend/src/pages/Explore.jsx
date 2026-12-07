import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { apiUrl } from "../config/api";
import { useJsonResource } from "../hooks/useJsonResource";
import "../styles/explore.css";

const DATA_SCIENCE_LAB_URL = import.meta.env.VITE_DSLAB_URL || "https://ds-lab.saeon.ac.za/";

const primaryPaths = [
    {
        icon: "pin",
        action: "Explore municipal profiles",
        title: "Municipal Profiles",
        detail: "Search or click a municipality to view risk scores, drivers, finance and governance indicators, source values and gaps.",
        to: "/municipal-risk-profiler",
    },
    {
        icon: "layers",
        action: "Search the catalogue",
        title: "SAEON catalogue search",
        detail: "Search mirrored SAEON records, providers, collections and essential-variable metadata.",
        to: "/search?ev=ecv",
    },
    {
        icon: "bars",
        action: "Explore the lab",
        title: "Data Science Lab",
        detail: "Tutorials, prototype apps, learning pathways and practical SARVA data-science workflows.",
        href: DATA_SCIENCE_LAB_URL,
    },
];

const atlasCategoryIcons = {
    "Climate": "cloud",
    "Agriculture": "sprout",
    "Environment": "sprout",
    "Air quality": "wind",
    "Bioenergy": "bolt",
    "Disasters": "shield",
    "Health": "people",
    "Observations": "binoculars",
    "SAEON services": "layers",
    "About SAEON": "book",
};

const atlasTools = [
    {
        group: "Climate",
        filters: ["Climate"],
        title: "National Climate Change Information System",
        detail: "National climate change information and reporting portal.",
        href: "https://nccis.saeon.ac.za/",
    },
    {
        group: "Climate",
        filters: ["Climate"],
        title: "Free State Climate Information System",
        detail: "Climate information portal for the Free State.",
        href: "https://fsccis.saeon.ac.za/",
    },
    {
        group: "Agriculture",
        filters: ["Environment"],
        title: "2017 Agriculture Census",
        detail: "Commercial agriculture census map with production, finance, land-use and operator context.",
        href: "https://sarvamaps.saeon.ac.za/agri-census/",
    },
    {
        group: "Climate",
        filters: ["Climate"],
        title: "Climate Risk Tool",
        detail: "Interactive climate risk decision-support mapping from the SARVA atlas collection.",
        href: "https://sarvamaps.saeon.ac.za/climate-tool/",
    },
    {
        group: "Environment",
        filters: ["Environment", "Biodiversity"],
        title: "Environmental Vulnerability",
        detail: "Spatial environmental vulnerability layers for screening ecological and landscape risk.",
        href: "https://sarvamaps.saeon.ac.za/sanbi/",
    },
    {
        group: "Air quality",
        filters: ["Environment", "Health"],
        title: "Air Quality (PM2.5) Predictions",
        detail: "Daily PM2.5 prediction maps for African cities and regions.",
        href: "https://sarvamaps.saeon.ac.za/air-quality/",
    },
    {
        group: "Bioenergy",
        filters: ["Environment"],
        title: "BioEnergy Technology Decision Support Tool",
        detail: "Regional decision-support dashboard for feasible bioenergy options and contextual layers.",
        href: "https://nrf-saeon.maps.arcgis.com/apps/dashboards/55aab230007f4712b62100988d182d2c",
    },
    {
        group: "Bioenergy",
        filters: ["Environment"],
        title: "BioEnergy Atlas",
        detail: "Explore South African bioenergy information and spatial resources.",
        href: "https://bea.saeon.ac.za/",
    },
    {
        group: "Disasters",
        filters: ["Disasters"],
        title: "Global Disasters Risk Dashboard",
        detail: "Disaster risk dashboard from the SARVA atlas collection.",
        href: "https://sarvamaps.saeon.ac.za/global-disasters/map",
    },
    {
        group: "Health",
        filters: ["Health"],
        title: "HST District Health Barometer",
        detail: "District health indicator dashboard for public-health context.",
        href: "https://dhb.hst.org.za/reproductive-maternal-child-health",
    },
    {
        group: "Observations",
        filters: ["Observations"],
        title: "SAEON Observations Monitor",
        detail: "Explore SAEON observation sites and monitoring information.",
        href: "https://observationsmonitor.saeon.ac.za/home",
    },
    {
        group: "Observations",
        filters: ["Observations"],
        title: "SAEON Observations Database",
        detail: "Access the SAEON observations database.",
        href: "https://observations.saeon.ac.za/",
    },
    {
        group: "SAEON services",
        title: "SAEON uLwazi",
        detail: "Visit the SAEON uLwazi website for information about its work and services.",
        href: "https://ulwazi.saeon.ac.za/",
    },
    {
        group: "About SAEON",
        title: "SAEON website",
        detail: "Learn about SAEON, its observation network, research and activities.",
        href: "https://www.saeon.ac.za/",
    },
];

const questionGroups = [
    {
        title: "Municipal profiles",
        questions: [
            { question: "What source data are available for a municipality?", to: "/municipal-risk-profiler?metric=indicator:population_total" },
            { question: "How do municipal finances compare?", to: "/municipal-risk-profiler?metric=indicator:finance_operating_margin_pressure" },
            { question: "Where can I compare audit-related expenditure?", to: "/municipal-risk-profiler?metric=indicator:governance_uifw_to_revenue" },
            { question: "Where can I compare recorded crime?", to: "/municipal-risk-profiler?metric=indicator:crime_murder" },
            { question: "How does access to basic services compare?", to: "/municipal-risk-profiler?metric=indicator:pct_piped_water_dwelling" },
            { question: "What is the population and household context?", to: "/municipal-risk-profiler?metric=indicator:population_total" },
        ],
    },
    {
        title: "Data and observations",
        questions: [
            { question: "What datasets and services are available?", to: "/search" },
            { question: "Where can I find observation data?", to: "/search?singleSitesOnly=true" },
            { question: "Where can I find essential climate variables?", to: "/search?ev=ecv" },
            { question: "Where can I find essential biodiversity variables?", to: "/search?ev=ebv" },
        ],
    },
    {
        title: "Resources and guidance",
        questions: [
            { question: "What reports and tools support this work?", to: "/resources" },
            { question: "Where can I find tutorials and practical methods?", href: DATA_SCIENCE_LAB_URL },
            { question: "What policies and legislation are relevant?", to: "/national-policy-and-legislation" },
            { question: "What does this term mean?", to: "/glossary" },
        ],
    },
];

const iconPaths = {
    search: "M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z",
    pin: "M20 9c0 6-8 13-8 13S4 15 4 9a8 8 0 1 1 16 0Z M15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
    layers: "m12 2 10 5-10 5L2 7l10-5Zm-10 10 10 5 10-5M2 17l10 5 10-5",
    bars: "M3 21v-5h3v5H3Zm7 0V10h3v11h-3Zm7 0V3h3v18h-3Z",
    cloud: "M6 19a5 5 0 0 1-1-10 7 7 0 0 1 13 1 4.5 4.5 0 0 1 0 9H6Z",
    sprout: "M12 22v-9m0 4C4 17 2 11 2 5c7 0 10 5 10 11Zm0-3c0-7 4-10 10-11 0 7-4 11-10 11Z",
    wind: "M2 8h11a3 3 0 1 0-3-3M2 12h17a3 3 0 1 0-3-3M2 16h10a3 3 0 1 1-3 3",
    bolt: "m14 2-9 12h6l-1 8 9-12h-6l1-8Z",
    binoculars: "M3 14l3-8h3l2 5m2 0 2-5h3l3 8M11 15a5 5 0 1 1-10 0 5 5 0 0 1 10 0Zm12 0a5 5 0 1 1-10 0 5 5 0 0 1 10 0Zm-12 0h2",
    shield: "M12 22C6 19 4 16 4 6l8-4 8 4c0 10-2 13-8 16Z",
    people: "M16 21v-2a4 4 0 0 0-8 0v2m7-12a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM2 20v-2a3 3 0 0 1 4-3m16 5v-2a3 3 0 0 0-4-3M4 12a2 2 0 1 1 1-4m15 4a2 2 0 1 0-1-4",
    book: "M12 5C8 3 5 3 2 4v15c3-1 6-1 10 1 4-2 7-2 10-1V4c-3-1-6-1-10 1Zm0 0v15",
    arrow: "M4 12h15m-6-6 6 6-6 6",
};

function Icon({ name, className }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={iconPaths[name]} />
        </svg>
    );
}

const filters = ["All", "Climate", "Environment", "Biodiversity", "Health", "Disasters", "Observations"];

function Destination({ href, to, children, ...props }) {
    return href
        ? <a {...props} href={href} target="_blank" rel="noopener noreferrer">{children}</a>
        : <Link {...props} to={to}>{children}</Link>;
}

function ToolGrid({ tools }) {
    return (
        <div className="explore-tool-grid">
            {tools.map((tool) => (
                <Destination key={tool.title} href={tool.href} to={tool.to} className="explore-tool">
                    <span className="explore-icon"><Icon name={atlasCategoryIcons[tool.group]} /></span>
                    <span className="explore-tool-copy">
                        <span className="explore-category">{tool.group}</span>
                        <strong>{tool.title}</strong>
                        <span>{tool.detail}</span>
                    </span>
                    <Icon name="arrow" className="explore-tool-arrow" />
                </Destination>
            ))}
        </div>
    );
}

function QuestionGrid({ questions }) {
    return (
        <div className="explore-question-grid">
            {questions.map((item) => (
                <Destination key={item.question} to={item.to} href={item.href} className="explore-question">
                    <strong>{item.question}</strong>
                </Destination>
            ))}
        </div>
    );
}

export default function Explore() {
    const location = useLocation();
    const navigate = useNavigate();
    const [filter, setFilter] = useState("All");
    const { data: heroResponse } = useJsonResource("/api/site/hero", { cache: true });
    const heroPath = heroResponse?.status === "ok" ? heroResponse.data?.image_path : null;
    const visibleTools = filter === "All"
        ? atlasTools
        : atlasTools.filter((tool) => tool.filters?.includes(filter));

    useEffect(() => {
        if (!location.hash) return;
        document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, [location.hash]);

    function searchCatalogue(event) {
        event.preventDefault();
        const query = String(new FormData(event.currentTarget).get("q") ?? "").trim();
        navigate(query ? `/search?${new URLSearchParams({ q: query })}` : "/search");
    }

    return (
        <div className="sarva-explore">
            <div className="explore-banner"
                style={heroPath ? { "--explore-hero-image": `url(${JSON.stringify(apiUrl(heroPath))})` } : undefined}>
                <div className="explore-inner">
                    <section className="explore-intro" aria-labelledby="explore-title">
                        <p className="explore-kicker">Explore SARVA</p>
                        <h1 id="explore-title">Find the right place, layer, dataset or tool.</h1>
                        <p className="explore-lead">A guided entry point for moving between maps, municipal risk profiles, catalogue records, resources and learning material.</p>
                        <form className="explore-search" onSubmit={searchCatalogue} role="search" aria-label="Explore catalogue">
                            <label className="explore-search-field">
                                <Icon name="search" />
                                <input type="search" name="q" aria-label="Search for data, maps, tools or topics"
                                    placeholder="Search for data, maps, tools or topics (e.g. climate, vulnerability, municipality)..." />
                            </label>
                            <button className="explore-button explore-button--accent" type="submit"><Icon name="layers" />Search catalogue</button>
                            <Link className="explore-button" to="/municipal-risk-profiler"><Icon name="pin" />Find a municipality</Link>
                        </form>
                    </section>

                    <section className="explore-path-grid" aria-label="Explore pathways">
                        {primaryPaths.map((path) => (
                            <article className="explore-path" key={path.title}>
                                <span className="explore-icon"><Icon name={path.icon} /></span>
                                <div className="explore-path-copy">
                                    <h2>{path.title}</h2>
                                    <p>{path.detail}</p>
                                    <Destination className={`explore-button${path.icon === "pin" ? " explore-button--accent" : ""}`}
                                        to={path.to} href={path.href}>
                                        {path.action}<Icon name="arrow" />
                                    </Destination>
                                </div>
                            </article>
                        ))}
                    </section>
                </div>
            </div>

            <div className="explore-inner explore-content">
                <section className="explore-atlases" id="atlas-tools" aria-labelledby="explore-atlases-title">
                    <div className="explore-section-head">
                        <h2 id="explore-atlases-title">Interactive atlases, tools and links</h2>
                        <div className="explore-filters" role="group" aria-label="Filter atlases and tools">
                            {filters.map((name) => (
                                <button key={name} type="button" aria-pressed={filter === name}
                                    onClick={() => setFilter(name)}>{name}</button>
                            ))}
                        </div>
                    </div>
                    <ToolGrid tools={visibleTools} />
                </section>

                <section className="explore-questions" id="themes" aria-labelledby="explore-questions-title">
                    <div className="explore-section-head">
                        <h2 id="explore-questions-title">Explore by Question</h2>
                    </div>
                    <div className="explore-question-groups">
                        {questionGroups.map(({ title, questions }) => (
                            <div className="explore-question-group" key={title}>
                                <h3>{title}</h3>
                                <QuestionGrid questions={questions} />
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}

